window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};
Object.assign(window.TECHSPACE_COURSES, {
  "bash": {
    "id": "bash",
    "title": "Bash Scripting",
    "category": "Cybersecurity",
    "difficulty": "Beginner",
    "intro": "Bash (Bourne Again SHell) automates Linux/macOS workflows, file backups, log triage, and CI/CD build pipelines.",
    "prerequisites": [
      "Basic terminal navigation (cd, ls, cat)"
    ],
    "outcomes": [
      "Write defensive scripts with #!/usr/bin/env bash and set -euo pipefail",
      "Use variables, loops, pipes, grep, awk, and exit codes",
      "Quote variables safely to handle spaces in filenames"
    ],
    "modules": [
      {
        "title": "1. Shell Basics & Shebang",
        "summary": "Start portable scripts with #!/usr/bin/env bash.",
        "lessons": [
          {
            "title": "Shell Basics & Shebang",
            "overview": "Start portable scripts with #!/usr/bin/env bash.",
            "why": "Shell Basics & Shebang is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: #!/usr/bin/env bash finds bash cleanly across Linux and macOS.",
            "steps": [
              "Start with the core goal: Start portable scripts with #!/usr/bin/env bash.",
              "Study the standard syntax pattern (`#!/usr/bin/env bash`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Bash!`).",
              "Avoid common pitfalls (Running scripts without chmod +x script.sh), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#!/usr/bin/env bash",
            "examples": [
              {
                "title": "Shell Basics & Shebang — Simple Example",
                "lang": "Bash",
                "code": "#!/usr/bin/env bash\necho \"Hello, Bash!\"",
                "output": "Hello, Bash!",
                "lineByLine": [
                  "Line 1 (Comment): !/usr/bin/env bash",
                  "Line 2 (`echo \"Hello, Bash!\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: #!/usr/bin/env bash finds bash cleanly across Linux and macOS."
                ]
              }
            ],
            "useCases": [
              "Applying Shell Basics & Shebang in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Running scripts without chmod +x script.sh. Fix: Check syntax without running via bash -n script.sh."
            ],
            "bestPractices": [
              "Check syntax without running via bash -n script.sh."
            ],
            "recap": "Shell Basics & Shebang lets you start portable scripts with #!/usr/bin/env bash in Bash Scripting. Key rule to remember: Check syntax without running via bash -n script.sh.",
            "practice": "Make script.sh executable.",
            "solution": "chmod +x script.sh"
          }
        ],
        "practicalTask": {
          "title": "Shell Basics & Shebang Practice",
          "goal": "Experiment with Shell Basics & Shebang in Bash.",
          "steps": [
            "Read the lesson overview and trace how Shell Basics & Shebang behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#!/usr/bin/env bash\necho \"Hello, Bash!\"",
          "expected": "Hello, Bash!"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Shell Basics & Shebang), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check syntax without running via bash -n script.sh.",
              "Running scripts without chmod +x script.sh.",
              "Skip testing edge cases and assume defaults handle Shell Basics & Shebang",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check syntax without running via bash -n script.sh."
          }
        ]
      },
      {
        "title": "2. Variables, Quoting & Defaults",
        "summary": "Always quote \"$var\" to protect spaces and empty values.",
        "lessons": [
          {
            "title": "Variables, Quoting & Defaults",
            "overview": "Always quote \"$var\" to protect spaces and empty values.",
            "why": "Variables, Quoting & Defaults is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Unquoted variables split on spaces and break file paths.",
            "steps": [
              "Start with the core goal: Always quote \"$var\" to protect spaces and empty values.",
              "Study the standard syntax pattern (`name=\"Techspace Learner\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Welcome, Techspace Learner`).",
              "Avoid common pitfalls (Putting spaces around '=' in assignments (x = 1 fails in Bash!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "name=\"Techspace Learner\"",
            "examples": [
              {
                "title": "Variables, Quoting & Defaults — Simple Example",
                "lang": "Bash",
                "code": "name=\"Techspace Learner\"\necho \"Welcome, $name\"",
                "output": "Welcome, Techspace Learner",
                "lineByLine": [
                  "Line 1 (`name=\"Techspace Learner\"`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`echo \"Welcome, $name\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Unquoted variables split on spaces and break file paths."
                ]
              }
            ],
            "useCases": [
              "Applying Variables, Quoting & Defaults in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Putting spaces around '=' in assignments (x = 1 fails in Bash!). Fix: Use \"${var:-default}\" for safe defaults."
            ],
            "bestPractices": [
              "Use \"${var:-default}\" for safe defaults."
            ],
            "recap": "Variables, Quoting & Defaults lets you always quote \"$var\" to protect spaces and empty values in Bash Scripting. Key rule to remember: Use \"${var:-default}\" for safe defaults.",
            "practice": "Assign port=8080 cleanly in Bash.",
            "solution": "port=8080"
          }
        ],
        "practicalTask": {
          "title": "Variables, Quoting & Defaults Practice",
          "goal": "Experiment with Variables, Quoting & Defaults in Bash.",
          "steps": [
            "Read the lesson overview and trace how Variables, Quoting & Defaults behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "name=\"Techspace Learner\"\necho \"Welcome, $name\"",
          "expected": "Welcome, Techspace Learner"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Variables, Quoting & Defaults), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use \"${var:-default}\" for safe defaults.",
              "Putting spaces around '=' in assignments (x = 1 fails in Bash!).",
              "Skip testing edge cases and assume defaults handle Variables, Quoting & Defaults",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use \"${var:-default}\" for safe defaults."
          }
        ]
      },
      {
        "title": "3. Exit Codes & Strict Mode",
        "summary": "Fail fast with set -euo pipefail.",
        "lessons": [
          {
            "title": "Exit Codes & Strict Mode",
            "overview": "Fail fast with set -euo pipefail.",
            "why": "Exit Codes & Strict Mode is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 0 means success; non-zero (1..255) means failure.",
            "steps": [
              "Start with the core goal: Fail fast with set -euo pipefail.",
              "Study the standard syntax pattern (`#!/usr/bin/env bash`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Last exit code: 0`).",
              "Avoid common pitfalls (Ignoring failing commands in a pipeline without pipefail), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#!/usr/bin/env bash",
            "examples": [
              {
                "title": "Exit Codes & Strict Mode — Simple Example",
                "lang": "Bash",
                "code": "#!/usr/bin/env bash\nset -euo pipefail\necho \"Last exit code: $?\"",
                "output": "Last exit code: 0",
                "lineByLine": [
                  "Line 1 (Comment): !/usr/bin/env bash",
                  "Line 2 (`set -euo pipefail`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`echo \"Last exit code: $?\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: 0 means success; non-zero (1..255) means failure."
                ]
              }
            ],
            "useCases": [
              "Applying Exit Codes & Strict Mode in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Ignoring failing commands in a pipeline without pipefail. Fix: Use trap 'cleanup' EXIT for guaranteed temp file cleanup."
            ],
            "bestPractices": [
              "Use trap 'cleanup' EXIT for guaranteed temp file cleanup."
            ],
            "recap": "Exit Codes & Strict Mode lets you fail fast with set -euo pipefail in Bash Scripting. Key rule to remember: Use trap 'cleanup' EXIT for guaranteed temp file cleanup.",
            "practice": "Exit code meaning success in Unix shells?",
            "solution": "0"
          }
        ],
        "practicalTask": {
          "title": "Exit Codes & Strict Mode Practice",
          "goal": "Experiment with Exit Codes & Strict Mode in Bash.",
          "steps": [
            "Read the lesson overview and trace how Exit Codes & Strict Mode behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#!/usr/bin/env bash\nset -euo pipefail\necho \"Last exit code: $?\"",
          "expected": "Last exit code: 0"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Exit Codes & Strict Mode), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use trap 'cleanup' EXIT for guaranteed temp file cleanup.",
              "Ignoring failing commands in a pipeline without pipefail.",
              "Skip testing edge cases and assume defaults handle Exit Codes & Strict Mode",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use trap 'cleanup' EXIT for guaranteed temp file cleanup."
          }
        ]
      },
      {
        "title": "4. Conditionals & File Tests ([[ ]])",
        "summary": "Test strings, numbers, and files safely with [[ ... ]].",
        "lessons": [
          {
            "title": "Conditionals & File Tests ([[ ]])",
            "overview": "Test strings, numbers, and files safely with [[ ... ]].",
            "why": "Conditionals & File Tests ([[ ]]) is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: [[ ]] avoids word-splitting bugs that plague old [ ].",
            "steps": [
              "Start with the core goal: Test strings, numbers, and files safely with [[ ... ]].",
              "Study the standard syntax pattern (`if [[ -f \"README.md\" ]]; then echo \"Found README\"; fi`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Found README`).",
              "Avoid common pitfalls (Using == for numbers inside [[ ]] instead of -eq/-gt), then try the Practice Exercise below before moving on."
            ],
            "syntax": "if [[ -f \"README.md\" ]]; then echo \"Found README\"; fi",
            "examples": [
              {
                "title": "Conditionals & File Tests ([[ ]]) — Simple Example",
                "lang": "Bash",
                "code": "if [[ -f \"README.md\" ]]; then echo \"Found README\"; fi",
                "output": "Found README",
                "lineByLine": [
                  "Line 1 (`if [[ -f \"README.md\" ]]; then echo \"Found README\"; fi`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: [[ ]] avoids word-splitting bugs that plague old [ ]."
                ]
              }
            ],
            "useCases": [
              "Applying Conditionals & File Tests ([[ ]]) in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using == for numbers inside [[ ]] instead of -eq/-gt."
            ],
            "bestPractices": [
              "Use -eq/-lt for integers and ==/!= for strings."
            ],
            "recap": "Conditionals & File Tests ([[ ]]) lets you test strings, numbers, and files safely with [[ ... ]] in Bash Scripting. Key rule to remember: Use -eq/-lt for integers and ==/!= for strings.",
            "practice": "Check if directory 'logs' exists.",
            "solution": "[[ -d \"logs\" ]]"
          }
        ],
        "practicalTask": {
          "title": "Conditionals & File Tests ([[ ]]) Practice",
          "goal": "Experiment with Conditionals & File Tests ([[ ]]) in Bash.",
          "steps": [
            "Read the lesson overview and trace how Conditionals & File Tests ([[ ]]) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "if [[ -f \"README.md\" ]]; then echo \"Found README\"; fi",
          "expected": "Found README"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Conditionals & File Tests ([[ ]])), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use -eq/-lt for integers and ==/!= for strings.",
              "Using == for numbers inside [[ ]] instead of -eq/-gt.",
              "Skip testing edge cases and assume defaults handle Conditionals & File Tests ([[ ]])",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use -eq/-lt for integers and ==/!= for strings."
          }
        ]
      },
      {
        "title": "5. For & While Loops",
        "summary": "Iterate file globs, ranges, and lines safely.",
        "lessons": [
          {
            "title": "For & While Loops",
            "overview": "Iterate file globs, ranges, and lines safely.",
            "why": "For & While Loops is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: [[ -e \"$f\" ]] skips literal '*.html' if no files match.",
            "steps": [
              "Start with the core goal: Iterate file globs, ranges, and lines safely.",
              "Study the standard syntax pattern (`for f in *.html; do [[ -e \"$f\" ]] && echo \"$f\"; done`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Lists every .html file safely`).",
              "Avoid common pitfalls (Parsing 'ls' output inside for loops (breaks on spaces!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "for f in *.html; do [[ -e \"$f\" ]] && echo \"$f\"; done",
            "examples": [
              {
                "title": "For & While Loops — Simple Example",
                "lang": "Bash",
                "code": "for f in *.html; do [[ -e \"$f\" ]] && echo \"$f\"; done",
                "output": "Lists every .html file safely",
                "lineByLine": [
                  "Line 1 (`for f in *.html; do [[ -e \"$f\" ]] && echo \"$f\"; done`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: [[ -e \"$f\" ]] skips literal '*.html' if no files match."
                ]
              }
            ],
            "useCases": [
              "Applying For & While Loops in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Parsing 'ls' output inside for loops (breaks on spaces!). Fix: Read lines cleanly with while IFS= read -r line."
            ],
            "bestPractices": [
              "Read lines cleanly with while IFS= read -r line."
            ],
            "recap": "For & While Loops lets you iterate file globs, ranges, and lines safely in Bash Scripting. Key rule to remember: Read lines cleanly with while IFS= read -r line.",
            "practice": "Loop 1 through 5 in Bash.",
            "solution": "for i in {1..5}; do echo \"$i\"; done"
          }
        ],
        "practicalTask": {
          "title": "For & While Loops Practice",
          "goal": "Experiment with For & While Loops in Bash.",
          "steps": [
            "Read the lesson overview and trace how For & While Loops behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "for f in *.html; do [[ -e \"$f\" ]] && echo \"$f\"; done",
          "expected": "Lists every .html file safely"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (For & While Loops), which practice should you follow to avoid common mistakes?",
            "options": [
              "Read lines cleanly with while IFS= read -r line.",
              "Parsing 'ls' output inside for loops (breaks on spaces!).",
              "Skip testing edge cases and assume defaults handle For & While Loops",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Read lines cleanly with while IFS= read -r line."
          }
        ]
      },
      {
        "title": "6. Functions & Local Scope",
        "summary": "Keep scripts modular with local variables inside functions.",
        "lessons": [
          {
            "title": "Functions & Local Scope",
            "overview": "Keep scripts modular with local variables inside functions.",
            "why": "Functions & Local Scope is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Using 'local' stops helper functions from overwriting caller variables.",
            "steps": [
              "Start with the core goal: Keep scripts modular with local variables inside functions.",
              "Study the standard syntax pattern (`greet() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hi, Asha!`).",
              "Avoid common pitfalls (Assuming function arguments use (a, b) parentheses—use $1, $2!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "greet() {",
            "examples": [
              {
                "title": "Functions & Local Scope — Simple Example",
                "lang": "Bash",
                "code": "greet() {\n  local who=\"${1:-World}\"\n  echo \"Hi, $who!\"\n}\ngreet \"Asha\"",
                "output": "Hi, Asha!",
                "lineByLine": [
                  "Line 1 (`greet() {`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`local who=\"${1:-World}\"`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`echo \"Hi, $who!\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`}`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`greet \"Asha\"`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Using 'local' stops helper functions from overwriting caller variables."
                ]
              }
            ],
            "useCases": [
              "Applying Functions & Local Scope in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Assuming function arguments use (a, b) parentheses—use $1, $2!"
            ],
            "bestPractices": [
              "Return status 0/1 from functions and print data to stdout."
            ],
            "recap": "Functions & Local Scope lets you keep scripts modular with local variables inside functions in Bash Scripting. Key rule to remember: Return status 0/1 from functions and print data to stdout.",
            "practice": "Declare a local variable inside a Bash function.",
            "solution": "local count=0"
          }
        ],
        "practicalTask": {
          "title": "Functions & Local Scope Practice",
          "goal": "Experiment with Functions & Local Scope in Bash.",
          "steps": [
            "Read the lesson overview and trace how Functions & Local Scope behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "greet() {\n  local who=\"${1:-World}\"\n  echo \"Hi, $who!\"\n}\ngreet \"Asha\"",
          "expected": "Hi, Asha!"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Functions & Local Scope), which practice should you follow to avoid common mistakes?",
            "options": [
              "Return status 0/1 from functions and print data to stdout.",
              "Assuming function arguments use (a, b) parentheses—use $1, $2!",
              "Skip testing edge cases and assume defaults handle Functions & Local Scope",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Return status 0/1 from functions and print data to stdout."
          }
        ]
      },
      {
        "title": "7. Arrays & Indexed Iteration",
        "summary": "Store lists safely when items contain spaces.",
        "lessons": [
          {
            "title": "Arrays & Indexed Iteration",
            "overview": "Store lists safely when items contain spaces.",
            "why": "Arrays & Indexed Iteration is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: \"${arr[@]}\" preserves every item intact even with spaces.",
            "steps": [
              "Start with the core goal: Store lists safely when items contain spaces.",
              "Study the standard syntax pattern (`langs=(\"Bash\" \"Python\" \"Go\")`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Bash`).",
              "Avoid common pitfalls (Using $arr instead of \"${arr[@]}\" (only prints first element!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "langs=(\"Bash\" \"Python\" \"Go\")",
            "examples": [
              {
                "title": "Arrays & Indexed Iteration — Simple Example",
                "lang": "Bash",
                "code": "langs=(\"Bash\" \"Python\" \"Go\")\nfor l in \"${langs[@]}\"; do echo \"$l\"; done",
                "output": "Bash\nPython\nGo",
                "lineByLine": [
                  "Line 1 (`langs=(\"Bash\" \"Python\" \"Go\")`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`for l in \"${langs[@]}\"; do echo \"$l\"; done`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: \"${arr[@]}\" preserves every item intact even with spaces."
                ]
              }
            ],
            "useCases": [
              "Applying Arrays & Indexed Iteration in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using $arr instead of \"${arr[@]}\" (only prints first element!)."
            ],
            "bestPractices": [
              "Get array length with ${#langs[@]}."
            ],
            "recap": "Arrays & Indexed Iteration lets you store lists safely when items contain spaces in Bash Scripting. Key rule to remember: Get array length with ${#langs[@]}.",
            "practice": "Print number of items in array langs.",
            "solution": "echo \"${#langs[@]}\""
          }
        ],
        "practicalTask": {
          "title": "Arrays & Indexed Iteration Practice",
          "goal": "Experiment with Arrays & Indexed Iteration in Bash.",
          "steps": [
            "Read the lesson overview and trace how Arrays & Indexed Iteration behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "langs=(\"Bash\" \"Python\" \"Go\")\nfor l in \"${langs[@]}\"; do echo \"$l\"; done",
          "expected": "Bash\nPython\nGo"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Arrays & Indexed Iteration), which practice should you follow to avoid common mistakes?",
            "options": [
              "Get array length with ${#langs[@]}.",
              "Using $arr instead of \"${arr[@]}\" (only prints first element!).",
              "Skip testing edge cases and assume defaults handle Arrays & Indexed Iteration",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Get array length with ${#langs[@]}."
          }
        ]
      },
      {
        "title": "8. Redirection & Here-Documents",
        "summary": "Control stdout (>), append (>>), stderr (2>), and multi-line blocks.",
        "lessons": [
          {
            "title": "Redirection & Here-Documents",
            "overview": "Control stdout (>), append (>>), stderr (2>), and multi-line blocks.",
            "why": "Redirection & Here-Documents is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Quoting 'EOF' prevents accidental $variable expansion inside templates.",
            "steps": [
              "Start with the core goal: Control stdout (>), append (>>), stderr (2>), and multi-line blocks.",
              "Study the standard syntax pattern (`cat <<'EOF'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Line 1`).",
              "Avoid common pitfalls (Redirecting `cmd > file 2>&1` backwards (`2>&1 > file` leaves stderr on screen!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "cat <<'EOF'",
            "examples": [
              {
                "title": "Redirection & Here-Documents — Simple Example",
                "lang": "Bash",
                "code": "cat <<'EOF'\nLine 1\nLine 2\nEOF",
                "output": "Line 1\nLine 2",
                "lineByLine": [
                  "Line 1 (`cat <<'EOF'`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`Line 1`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`Line 2`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`EOF`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Quoting 'EOF' prevents accidental $variable expansion inside templates."
                ]
              }
            ],
            "useCases": [
              "Applying Redirection & Here-Documents in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Redirecting `cmd > file 2>&1` backwards (`2>&1 > file` leaves stderr on screen!). Fix: Send error messages to stderr via >&2."
            ],
            "bestPractices": [
              "Send error messages to stderr via >&2."
            ],
            "recap": "Redirection & Here-Documents lets you control stdout (>), append (>>), stderr (2>), and multi-line blocks in Bash Scripting. Key rule to remember: Send error messages to stderr via >&2.",
            "practice": "Redirect both stdout and stderr to run.log.",
            "solution": "cmd > run.log 2>&1"
          }
        ],
        "practicalTask": {
          "title": "Redirection & Here-Documents Practice",
          "goal": "Experiment with Redirection & Here-Documents in Bash.",
          "steps": [
            "Read the lesson overview and trace how Redirection & Here-Documents behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "cat <<'EOF'\nLine 1\nLine 2\nEOF",
          "expected": "Line 1\nLine 2"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Redirection & Here-Documents), which practice should you follow to avoid common mistakes?",
            "options": [
              "Send error messages to stderr via >&2.",
              "Redirecting `cmd > file 2>&1` backwards (`2>&1 > file` leaves stderr on screen!).",
              "Skip testing edge cases and assume defaults handle Redirection & Here-Documents",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Send error messages to stderr via >&2."
          }
        ]
      },
      {
        "title": "9. Pipes, grep, sort & uniq",
        "summary": "Chain Unix text filters to summarize logs fast.",
        "lessons": [
          {
            "title": "Strict Mode, Quoting & Text Pipelines",
            "overview": "Adding set -euo pipefail stops scripts immediately on errors, unset variables, or failed pipes instead of silently corrupting files.",
            "why": "Unquoted variables ($file) split on spaces and fail unexpectedly in automated cron jobs or CI.",
            "steps": [
              "Start with #!/usr/bin/env bash and set -euo pipefail.",
              "Always double-quote expansions: \"$file\".",
              "Chain grep, sort, uniq -c to summarize logs."
            ],
            "syntax": "#!/usr/bin/env bash\nset -euo pipefail\ngrep 'ERROR' \"$1\" | wc -l",
            "examples": [
              {
                "title": "Count Top Failing IPs from Auth Log",
                "lang": "Bash",
                "code": "#!/usr/bin/env bash\nset -euo pipefail\n\nlog_file=\"${1:-auth.log}\"\nif [[ ! -f \"$log_file\" ]]; then\n  echo \"Missing log: $log_file\" >&2\n  exit 1\nfi\ngrep \"Failed password\" \"$log_file\" | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head -5",
                "output": "      14 192.168.1.55\n       4 10.0.0.12",
                "lineByLine": [
                  "${1:-auth.log} defaults to auth.log if $1 is omitted.",
                  "[[ ! -f ... ]] safely checks file existence."
                ]
              }
            ],
            "useCases": [
              "Security log triage",
              "Automated backups & cron jobs",
              "GitHub Actions CI steps"
            ],
            "commonErrors": [
              "Using single brackets [ $x = y ] without quotes, crashing when $x is empty. Fix: Lint every script with shellcheck."
            ],
            "bestPractices": [
              "Lint every script with shellcheck."
            ],
            "recap": "set -euo pipefail + double-quoted variables + [[ ]] make Bash scripts dependable.",
            "practice": "Write a Bash loop printing all .sh files in the current directory safely.",
            "solution": "for f in *.sh; do [[ -e \"$f\" ]] && echo \"$f\"; done"
          }
        ],
        "practicalTask": {
          "title": "Pipes, grep, sort & uniq Mini-Task",
          "goal": "Practice Pipes, grep, sort & uniq in Bash.",
          "steps": [
            "Read the lesson overview and trace how Strict Mode, Quoting & Text Pipelines behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#!/usr/bin/env bash\nset -euo pipefail\n\nlog_file=\"${1:-auth.log}\"\nif [[ ! -f \"$log_file\" ]]; then\n  echo \"Missing log: $log_file\" >&2\n  exit 1\nfi\ngrep \"Failed password\" \"$log_file\" | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head -5",
          "expected": "      14 192.168.1.55\n       4 10.0.0.12"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Pipes, grep, sort & uniq), which practice should you follow to avoid common mistakes?",
            "options": [
              "Lint every script with shellcheck.",
              "Using single brackets [ $x = y ] without quotes, crashing when $x is empty.",
              "Skip testing edge cases and assume defaults handle Pipes, grep, sort & uniq",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Lint every script with shellcheck."
          }
        ]
      },
      {
        "title": "10. sed & awk Text Processing",
        "summary": "Extract columns with awk and substitute text with sed.",
        "lessons": [
          {
            "title": "sed & awk Text Processing",
            "overview": "Extract columns with awk and substitute text with sed.",
            "why": "sed & awk Text Processing is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: awk splits whitespace columns cleanly; sed transforms streams.",
            "steps": [
              "Start with the core goal: Extract columns with awk and substitute text with sed.",
              "Study the standard syntax pattern (`echo \"user=asha role=admin\" | awk '{print $2}'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`role=admin`).",
              "Avoid common pitfalls (Using sed -i inconsistently between GNU Linux and macOS BSD), then try the Practice Exercise below before moving on."
            ],
            "syntax": "echo \"user=asha role=admin\" | awk '{print $2}'",
            "examples": [
              {
                "title": "sed & awk Text Processing — Simple Example",
                "lang": "Bash",
                "code": "echo \"user=asha role=admin\" | awk '{print $2}'",
                "output": "role=admin",
                "lineByLine": [
                  "Line 1 (`echo \"user=asha role=admin\" | awk '{print $2}'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: awk splits whitespace columns cleanly; sed transforms streams."
                ]
              }
            ],
            "useCases": [
              "Applying sed & awk Text Processing in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using sed -i inconsistently between GNU Linux and macOS BSD. Fix: Test sed expressions without -i first before overwriting files."
            ],
            "bestPractices": [
              "Test sed expressions without -i first before overwriting files."
            ],
            "recap": "sed & awk Text Processing lets you extract columns with awk and substitute text with sed in Bash Scripting. Key rule to remember: Test sed expressions without -i first before overwriting files.",
            "practice": "Print first comma-separated column with awk.",
            "solution": "awk -F',' '{print $1}' data.csv"
          }
        ],
        "practicalTask": {
          "title": "sed & awk Text Processing Practice",
          "goal": "Experiment with sed & awk Text Processing in Bash.",
          "steps": [
            "Read the lesson overview and trace how sed & awk Text Processing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "echo \"user=asha role=admin\" | awk '{print $2}'",
          "expected": "role=admin"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (sed & awk Text Processing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test sed expressions without -i first before overwriting files.",
              "Using sed -i inconsistently between GNU Linux and macOS BSD.",
              "Skip testing edge cases and assume defaults handle sed & awk Text Processing",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test sed expressions without -i first before overwriting files."
          }
        ]
      },
      {
        "title": "11. find & xargs Batch Operations",
        "summary": "Locate matching files and process names safely with -print0.",
        "lessons": [
          {
            "title": "find & xargs Batch Operations",
            "overview": "Locate matching files and process names safely with -print0.",
            "why": "find & xargs Batch Operations is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Avoids xargs crashing on filenames containing spaces or quotes.",
            "steps": [
              "Start with the core goal: Locate matching files and process names safely with -print0.",
              "Study the standard syntax pattern (`# find . -name '*.log' -print0 | xargs -0 wc -l`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`-print0 + -0 handles spaces in filenames safely`).",
              "Avoid common pitfalls (Running `rm $(find ...)` without quoting), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# find . -name '*.log' -print0 | xargs -0 wc -l",
            "examples": [
              {
                "title": "find & xargs Batch Operations — Simple Example",
                "lang": "Bash",
                "code": "# find . -name '*.log' -print0 | xargs -0 wc -l\necho \"-print0 + -0 handles spaces in filenames safely\"",
                "output": "-print0 + -0 handles spaces in filenames safely",
                "lineByLine": [
                  "Line 1 (Comment): find . -name '*.log' -print0 | xargs -0 wc -l",
                  "Line 2 (`echo \"-print0 + -0 handles spaces in filenames safely\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Avoids xargs crashing on filenames containing spaces or quotes."
                ]
              }
            ],
            "useCases": [
              "Applying find & xargs Batch Operations in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Running `rm $(find ...)` without quoting. Fix: Preview destructive find actions with -print before adding -delete."
            ],
            "bestPractices": [
              "Preview destructive find actions with -print before adding -delete."
            ],
            "recap": "find & xargs Batch Operations lets you locate matching files and process names safely with -print0 in Bash Scripting. Key rule to remember: Preview destructive find actions with -print before adding -delete.",
            "practice": "Find .js files modified in last 1 day.",
            "solution": "find . -name '*.js' -mtime -1"
          }
        ],
        "practicalTask": {
          "title": "find & xargs Batch Operations Practice",
          "goal": "Experiment with find & xargs Batch Operations in Bash.",
          "steps": [
            "Read the lesson overview and trace how find & xargs Batch Operations behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# find . -name '*.log' -print0 | xargs -0 wc -l\necho \"-print0 + -0 handles spaces in filenames safely\"",
          "expected": "-print0 + -0 handles spaces in filenames safely"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (find & xargs Batch Operations), which practice should you follow to avoid common mistakes?",
            "options": [
              "Preview destructive find actions with -print before adding -delete.",
              "Running `rm $(find ...)` without quoting.",
              "Skip testing edge cases and assume defaults handle find & xargs Batch Operations",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Preview destructive find actions with -print before adding -delete."
          }
        ]
      },
      {
        "title": "12. Process Management & Background Jobs",
        "summary": "Inspect processes with ps/pgrep and monitor background jobs.",
        "lessons": [
          {
            "title": "Process Management & Background Jobs",
            "overview": "Inspect processes with ps/pgrep and monitor background jobs.",
            "why": "Process Management & Background Jobs is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 'wait' blocks until background subshells finish cleanly.",
            "steps": [
              "Start with the core goal: Inspect processes with ps/pgrep and monitor background jobs.",
              "Study the standard syntax pattern (`sleep 0.1 &`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Background job finished`).",
              "Avoid common pitfalls (Leaving orphaned background processes on Ctrl+C), then try the Practice Exercise below before moving on."
            ],
            "syntax": "sleep 0.1 &",
            "examples": [
              {
                "title": "Process Management & Background Jobs — Simple Example",
                "lang": "Bash",
                "code": "sleep 0.1 &\nwait\necho \"Background job finished\"",
                "output": "Background job finished",
                "lineByLine": [
                  "Line 1 (`sleep 0.1 &`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`wait`): Executes a core Bash step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`echo \"Background job finished\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: 'wait' blocks until background subshells finish cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Process Management & Background Jobs in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Leaving orphaned background processes on Ctrl+C. Fix: Trap SIGTERM/SIGINT to kill child PIDs on exit."
            ],
            "bestPractices": [
              "Trap SIGTERM/SIGINT to kill child PIDs on exit."
            ],
            "recap": "Process Management & Background Jobs lets you inspect processes with ps/pgrep and monitor background jobs in Bash Scripting. Key rule to remember: Trap SIGTERM/SIGINT to kill child PIDs on exit.",
            "practice": "Get current script's PID in Bash?",
            "solution": "$$"
          }
        ],
        "practicalTask": {
          "title": "Process Management & Background Jobs Practice",
          "goal": "Experiment with Process Management & Background Jobs in Bash.",
          "steps": [
            "Read the lesson overview and trace how Process Management & Background Jobs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "sleep 0.1 &\nwait\necho \"Background job finished\"",
          "expected": "Background job finished"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Process Management & Background Jobs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Trap SIGTERM/SIGINT to kill child PIDs on exit.",
              "Leaving orphaned background processes on Ctrl+C.",
              "Skip testing edge cases and assume defaults handle Process Management & Background Jobs",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Trap SIGTERM/SIGINT to kill child PIDs on exit."
          }
        ]
      },
      {
        "title": "13. Command-Line Flags with getopts",
        "summary": "Parse -v, -f filename flags cleanly in shell tools.",
        "lessons": [
          {
            "title": "Command-Line Flags with getopts",
            "overview": "Parse -v, -f filename flags cleanly in shell tools.",
            "why": "Command-Line Flags with getopts is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Eliminates fragile positional argument order bugs.",
            "steps": [
              "Start with the core goal: Parse -v, -f filename flags cleanly in shell tools.",
              "Study the standard syntax pattern (`while getopts 'n:' opt; do echo \"Flag $opt=$OPTARG\"; done`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Parses short CLI options reliably`).",
              "Avoid common pitfalls (Manually checking $1/$2 when flags may arrive in any order), then try the Practice Exercise below before moving on."
            ],
            "syntax": "while getopts 'n:' opt; do echo \"Flag $opt=$OPTARG\"; done",
            "examples": [
              {
                "title": "Command-Line Flags with getopts — Simple Example",
                "lang": "Bash",
                "code": "while getopts 'n:' opt; do echo \"Flag $opt=$OPTARG\"; done",
                "output": "Parses short CLI options reliably",
                "lineByLine": [
                  "Line 1 (`while getopts 'n:' opt; do echo \"Flag $opt=$OPTARG\"; done`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Eliminates fragile positional argument order bugs."
                ]
              }
            ],
            "useCases": [
              "Applying Command-Line Flags with getopts in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Manually checking $1/$2 when flags may arrive in any order. Fix: Provide a clean usage() helper for -h."
            ],
            "bestPractices": [
              "Provide a clean usage() helper for -h."
            ],
            "recap": "Command-Line Flags with getopts lets you parse -v, -f filename flags cleanly in shell tools in Bash Scripting. Key rule to remember: Provide a clean usage() helper for -h.",
            "practice": "Character after a flag in getopts meaning 'takes an argument'?",
            "solution": "Colon ':' (e.g., 'f:v')"
          }
        ],
        "practicalTask": {
          "title": "Command-Line Flags with getopts Practice",
          "goal": "Experiment with Command-Line Flags with getopts in Bash.",
          "steps": [
            "Read the lesson overview and trace how Command-Line Flags with getopts behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "while getopts 'n:' opt; do echo \"Flag $opt=$OPTARG\"; done",
          "expected": "Parses short CLI options reliably"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Command-Line Flags with getopts), which practice should you follow to avoid common mistakes?",
            "options": [
              "Provide a clean usage() helper for -h.",
              "Manually checking $1/$2 when flags may arrive in any order.",
              "Skip testing edge cases and assume defaults handle Command-Line Flags with getopts",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Provide a clean usage() helper for -h."
          }
        ]
      },
      {
        "title": "14. Linting with ShellCheck",
        "summary": "Catch subtle quoting and subshell bugs before running scripts.",
        "lessons": [
          {
            "title": "Linting with ShellCheck",
            "overview": "Catch subtle quoting and subshell bugs before running scripts.",
            "why": "Linting with ShellCheck is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: ShellCheck catches SC2086 unquoted variables and SC2155 local masking.",
            "steps": [
              "Start with the core goal: Catch subtle quoting and subshell bugs before running scripts.",
              "Study the standard syntax pattern (`# shellcheck myscript.sh`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Always verify scripts with shellcheck`).",
              "Avoid common pitfalls (Ignoring ShellCheck warnings in CI scripts), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# shellcheck myscript.sh",
            "examples": [
              {
                "title": "Linting with ShellCheck — Simple Example",
                "lang": "Bash",
                "code": "# shellcheck myscript.sh\necho \"Always verify scripts with shellcheck\"",
                "output": "Always verify scripts with shellcheck",
                "lineByLine": [
                  "Line 1 (Comment): shellcheck myscript.sh",
                  "Line 2 (`echo \"Always verify scripts with shellcheck\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: ShellCheck catches SC2086 unquoted variables and SC2155 local masking."
                ]
              }
            ],
            "useCases": [
              "Applying Linting with ShellCheck in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Ignoring ShellCheck warnings in CI scripts. Fix: Add ShellCheck to GitHub Actions for all .sh files."
            ],
            "bestPractices": [
              "Add ShellCheck to GitHub Actions for all .sh files."
            ],
            "recap": "Linting with ShellCheck lets you catch subtle quoting and subshell bugs before running scripts in Bash Scripting. Key rule to remember: Add ShellCheck to GitHub Actions for all .sh files.",
            "practice": "Static analyzer tool for Bash/sh scripts?",
            "solution": "ShellCheck"
          }
        ],
        "practicalTask": {
          "title": "Linting with ShellCheck Practice",
          "goal": "Experiment with Linting with ShellCheck in Bash.",
          "steps": [
            "Read the lesson overview and trace how Linting with ShellCheck behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# shellcheck myscript.sh\necho \"Always verify scripts with shellcheck\"",
          "expected": "Always verify scripts with shellcheck"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Linting with ShellCheck), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add ShellCheck to GitHub Actions for all .sh files.",
              "Ignoring ShellCheck warnings in CI scripts.",
              "Skip testing edge cases and assume defaults handle Linting with ShellCheck",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add ShellCheck to GitHub Actions for all .sh files."
          }
        ]
      },
      {
        "title": "15. Cron & System Automation",
        "summary": "Schedule recurring backups and log rotations safely.",
        "lessons": [
          {
            "title": "Cron & System Automation",
            "overview": "Schedule recurring backups and log rotations safely.",
            "why": "Cron & System Automation is an essential building block in Bash Scripting. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always set explicit PATH and log output when running scripts via cron.",
            "steps": [
              "Start with the core goal: Schedule recurring backups and log rotations safely.",
              "Study the standard syntax pattern (`# 0 2 * * * /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Cron uses minimal PATH—use full paths!`).",
              "Avoid common pitfalls (Assuming cron loads your interactive ~/.bashrc environment), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# 0 2 * * * /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1",
            "examples": [
              {
                "title": "Cron & System Automation — Simple Example",
                "lang": "Bash",
                "code": "# 0 2 * * * /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1\necho \"Cron uses minimal PATH—use full paths!\"",
                "output": "Cron uses minimal PATH—use full paths!",
                "lineByLine": [
                  "Line 1 (Comment): 0 2 * * * /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1",
                  "Line 2 (`echo \"Cron uses minimal PATH—use full paths!\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Always set explicit PATH and log output when running scripts via cron."
                ]
              }
            ],
            "useCases": [
              "Applying Cron & System Automation in day-to-day Bash Scripting development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Assuming cron loads your interactive ~/.bashrc environment. Fix: Use flock to prevent overlapping slow cron runs."
            ],
            "bestPractices": [
              "Use flock to prevent overlapping slow cron runs."
            ],
            "recap": "Cron & System Automation lets you schedule recurring backups and log rotations safely in Bash Scripting. Key rule to remember: Use flock to prevent overlapping slow cron runs.",
            "practice": "Cron schedule '0 2 * * *' runs when?",
            "solution": "Daily at 2:00 AM"
          }
        ],
        "practicalTask": {
          "title": "Cron & System Automation Practice",
          "goal": "Experiment with Cron & System Automation in Bash.",
          "steps": [
            "Read the lesson overview and trace how Cron & System Automation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# 0 2 * * * /usr/local/bin/backup.sh >> /var/log/backup.log 2>&1\necho \"Cron uses minimal PATH—use full paths!\"",
          "expected": "Cron uses minimal PATH—use full paths!"
        },
        "quiz": [
          {
            "q": "In Bash Scripting (Cron & System Automation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use flock to prevent overlapping slow cron runs.",
              "Assuming cron loads your interactive ~/.bashrc environment.",
              "Skip testing edge cases and assume defaults handle Cron & System Automation",
              "Copy code blindly without checking Bash Scripting output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use flock to prevent overlapping slow cron runs."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Linux System Health & Log Reporter",
        "difficulty": "Beginner",
        "description": "Write a Bash script checking disk usage, memory free %, and recent SSH failures into a clean report.",
        "skills": [
          "Bash",
          "df/free",
          "grep/awk",
          "Strict Mode"
        ],
        "requirements": [
          "Alert if disk usage > 85%.",
          "Pass ShellCheck cleanly."
        ],
        "setup": "Linux, macOS, or Git Bash / WSL.",
        "plan": [
          "Enable set -euo pipefail.",
          "Parse df -P /.",
          "Summarize log errors."
        ],
        "starterCode": "usage=$(df -P / | awk 'NR==2 {gsub(/%/,\"\",$5); print $5}')",
        "explanation": "df -P ensures POSIX single-line output formatting across distros.",
        "expectedResult": "Portable sysadmin health check script.",
        "extensions": [
          "Schedule hourly via cron."
        ]
      }
    ]
  },
  "powershell": {
    "id": "powershell",
    "title": "PowerShell",
    "category": "Cybersecurity",
    "difficulty": "Beginner",
    "intro": "PowerShell is Microsoft's cross-platform object-oriented shell and automation language—essential for Windows administration, Azure, and endpoint security triage.",
    "prerequisites": [
      "Basic Windows command-line familiarity"
    ],
    "outcomes": [
      "Pipe rich .NET objects between Verb-Noun cmdlets",
      "Filter and select properties with Where-Object and Select-Object",
      "Inspect Windows Event Logs and running processes safely"
    ],
    "modules": [
      {
        "title": "1. PowerShell Basics & Help System",
        "summary": "Discover commands anytime using Get-Help and Get-Command.",
        "lessons": [
          {
            "title": "PowerShell Basics & Help System",
            "overview": "Discover commands anytime using Get-Help and Get-Command.",
            "why": "PowerShell Basics & Help System is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: PowerShell follows consistent Verb-Noun naming (Get-Process, Stop-Service).",
            "steps": [
              "Start with the core goal: Discover commands anytime using Get-Help and Get-Command.",
              "Study the standard syntax pattern (`Write-Output \"Hello, PowerShell!\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, PowerShell!`).",
              "Avoid common pitfalls (Using old cmd.exe batch habits instead of object cmdlets), then try the Practice Exercise below before moving on."
            ],
            "syntax": "Write-Output \"Hello, PowerShell!\"",
            "examples": [
              {
                "title": "PowerShell Basics & Help System — Simple Example",
                "lang": "PowerShell",
                "code": "Write-Output \"Hello, PowerShell!\"",
                "output": "Hello, PowerShell!",
                "lineByLine": [
                  "Line 1 (`Write-Output \"Hello, PowerShell!\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: PowerShell follows consistent Verb-Noun naming (Get-Process, Stop-Service)."
                ]
              }
            ],
            "useCases": [
              "Applying PowerShell Basics & Help System in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using old cmd.exe batch habits instead of object cmdlets."
            ],
            "bestPractices": [
              "Run Update-Help once to unlock rich offline examples."
            ],
            "recap": "PowerShell Basics & Help System lets you discover commands anytime using get-help and get-command in PowerShell. Key rule to remember: Run Update-Help once to unlock rich offline examples.",
            "practice": "Discover all cmdlets containing 'Service'.",
            "solution": "Get-Command *Service*"
          }
        ],
        "practicalTask": {
          "title": "PowerShell Basics & Help System Practice",
          "goal": "Experiment with PowerShell Basics & Help System in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how PowerShell Basics & Help System behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "Write-Output \"Hello, PowerShell!\"",
          "expected": "Hello, PowerShell!"
        },
        "quiz": [
          {
            "q": "In PowerShell (PowerShell Basics & Help System), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run Update-Help once to unlock rich offline examples.",
              "Using old cmd.exe batch habits instead of object cmdlets.",
              "Skip testing edge cases and assume defaults handle PowerShell Basics & Help System",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run Update-Help once to unlock rich offline examples."
          }
        ]
      },
      {
        "title": "2. Variables, Types & Strings",
        "summary": "Store values in $vars and expand inside double-quoted strings.",
        "lessons": [
          {
            "title": "Variables, Types & Strings",
            "overview": "Store values in $vars and expand inside double-quoted strings.",
            "why": "Variables, Types & Strings is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Single quotes '...' stay literal; double quotes \"...\" expand $variables and $($expr).",
            "steps": [
              "Start with the core goal: Store values in $vars and expand inside double-quoted strings.",
              "Study the standard syntax pattern (`$name = \"Asha\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Welcome, Asha`).",
              "Avoid common pitfalls (Trying to interpolate object properties like \"$u.Name\" without $() subexpression), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$name = \"Asha\"",
            "examples": [
              {
                "title": "Variables, Types & Strings — Simple Example",
                "lang": "PowerShell",
                "code": "$name = \"Asha\"\nWrite-Output \"Welcome, $name\"",
                "output": "Welcome, Asha",
                "lineByLine": [
                  "Line 1 (`$name = \"Asha\"`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`Write-Output \"Welcome, $name\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Single quotes '...' stay literal; double quotes \"...\" expand $variables and $($expr)."
                ]
              }
            ],
            "useCases": [
              "Applying Variables, Types & Strings in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Trying to interpolate object properties like \"$u.Name\" without $() subexpression. Fix: Always wrap properties in $($obj.Prop) inside strings."
            ],
            "bestPractices": [
              "Always wrap properties in $($obj.Prop) inside strings."
            ],
            "recap": "Variables, Types & Strings lets you store values in $vars and expand inside double-quoted strings in PowerShell. Key rule to remember: Always wrap properties in $($obj.Prop) inside strings.",
            "practice": "Interpolate process count cleanly.",
            "solution": "\"Total: $($procs.Count)\""
          }
        ],
        "practicalTask": {
          "title": "Variables, Types & Strings Practice",
          "goal": "Experiment with Variables, Types & Strings in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Variables, Types & Strings behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$name = \"Asha\"\nWrite-Output \"Welcome, $name\"",
          "expected": "Welcome, Asha"
        },
        "quiz": [
          {
            "q": "In PowerShell (Variables, Types & Strings), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always wrap properties in $($obj.Prop) inside strings.",
              "Trying to interpolate object properties like \"$u.Name\" without $() subexpression.",
              "Skip testing edge cases and assume defaults handle Variables, Types & Strings",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always wrap properties in $($obj.Prop) inside strings."
          }
        ]
      },
      {
        "title": "3. Arrays & Hashtables (@() and @{})",
        "summary": "Store lists and key-value dictionaries cleanly.",
        "lessons": [
          {
            "title": "Arrays & Hashtables (@() and @{})",
            "overview": "Store lists and key-value dictionaries cleanly.",
            "why": "Arrays & Hashtables (@() and @{}) is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Use [ordered]@{} when key order matters for reports/JSON.",
            "steps": [
              "Start with the core goal: Store lists and key-value dictionaries cleanly.",
              "Study the standard syntax pattern (`$user = @{ Name = 'Asha'; Role = 'SecOps' }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha`).",
              "Avoid common pitfalls (Appending to fixed arrays with += in huge loops (use System.Collections.Generic.List!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$user = @{ Name = 'Asha'; Role = 'SecOps' }",
            "examples": [
              {
                "title": "Arrays & Hashtables (@() and @{}) — Simple Example",
                "lang": "PowerShell",
                "code": "$user = @{ Name = 'Asha'; Role = 'SecOps' }\nWrite-Output $user.Name",
                "output": "Asha",
                "lineByLine": [
                  "Line 1 (`$user = @{ Name = 'Asha'; Role = 'SecOps' }`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`Write-Output $user.Name`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Use [ordered]@{} when key order matters for reports/JSON."
                ]
              }
            ],
            "useCases": [
              "Applying Arrays & Hashtables (@() and @{}) in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Appending to fixed arrays with += in huge loops (use System.Collections.Generic.List!)."
            ],
            "bestPractices": [
              "Prefer generic List[string] for big dynamic lists."
            ],
            "recap": "Arrays & Hashtables (@() and @{}) lets you store lists and key-value dictionaries cleanly in PowerShell. Key rule to remember: Prefer generic List[string] for big dynamic lists.",
            "practice": "Create an ordered hashtable.",
            "solution": "[ordered]@{ A = 1; B = 2 }"
          }
        ],
        "practicalTask": {
          "title": "Arrays & Hashtables (@() and @{}) Practice",
          "goal": "Experiment with Arrays & Hashtables (@() and @{}) in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Arrays & Hashtables (@() and @{}) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$user = @{ Name = 'Asha'; Role = 'SecOps' }\nWrite-Output $user.Name",
          "expected": "Asha"
        },
        "quiz": [
          {
            "q": "In PowerShell (Arrays & Hashtables (@() and @{})), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer generic List[string] for big dynamic lists.",
              "Appending to fixed arrays with += in huge loops (use System.Collections.Generic.List!).",
              "Skip testing edge cases and assume defaults handle Arrays & Hashtables (@() and @{})",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer generic List[string] for big dynamic lists."
          }
        ]
      },
      {
        "title": "4. Object Pipelines & Filtering",
        "summary": "Pipe live .NET objects through Where-Object, Sort-Object, and Select-Object.",
        "lessons": [
          {
            "title": "Verb-Noun Cmdlets & Object Pipelines",
            "overview": "Unlike text-based shells, PowerShell pipes live .NET objects so you filter by exact properties like $_.CPU -gt 10.",
            "why": "Security analysts and admins query services, registry keys, and WinEvents reliably without fragile awk column indices.",
            "steps": [
              "Discover commands with Get-Command *process*.",
              "Filter objects with Where-Object { ... }.",
              "Export structured output via Export-Csv or ConvertTo-Json."
            ],
            "syntax": "Get-Process | Where-Object { $_.WorkingSet64 -gt 100MB } | Select-Object Name, Id",
            "examples": [
              {
                "title": "Top 5 Memory-Using Processes",
                "lang": "PowerShell",
                "code": "Get-Process |\n  Sort-Object WorkingSet64 -Descending |\n  Select-Object -First 5 Name, Id, @{N='MemMB';E={[math]::Round($_.WorkingSet64/1MB,1)}} |\n  Format-Table -AutoSize",
                "output": "Name       Id MemMB\n----       -- -----\ncode    14220 412.4\nchrome   8840 385.1",
                "lineByLine": [
                  "$_ represents the current pipeline object.",
                  "Calculated properties @{N=...;E=...} format MB cleanly."
                ]
              }
            ],
            "useCases": [
              "Windows Server & Active Directory automation",
              "DFIR security triage",
              "Azure CLI scripting"
            ],
            "commonErrors": [
              "Using > instead of -gt for numeric comparisons (in PowerShell, > redirects output to a file!)."
            ],
            "bestPractices": [
              "Use full cmdlet names in scripts (Where-Object, not ?) for readability."
            ],
            "recap": "PowerShell pipes structured objects through Verb-Noun cmdlets using -eq, -gt, and -like.",
            "practice": "Write a PowerShell pipeline listing all stopped Windows services.",
            "solution": "Get-Service | Where-Object { $_.Status -eq 'Stopped' } | Select-Object Name, DisplayName"
          }
        ],
        "practicalTask": {
          "title": "Object Pipelines & Filtering Mini-Task",
          "goal": "Practice Object Pipelines & Filtering in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Verb-Noun Cmdlets & Object Pipelines behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "Get-Process |\n  Sort-Object WorkingSet64 -Descending |\n  Select-Object -First 5 Name, Id, @{N='MemMB';E={[math]::Round($_.WorkingSet64/1MB,1)}} |\n  Format-Table -AutoSize",
          "expected": "Name       Id MemMB\n----       -- -----\ncode    14220 412.4\nchrome   8840 385.1"
        },
        "quiz": [
          {
            "q": "In PowerShell (Object Pipelines & Filtering), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use full cmdlet names in scripts (Where-Object, not ?) for readability.",
              "Using > instead of -gt for numeric comparisons (in PowerShell, > redirects output to a file!).",
              "Skip testing edge cases and assume defaults handle Object Pipelines & Filtering",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use full cmdlet names in scripts (Where-Object, not ?) for readability."
          }
        ]
      },
      {
        "title": "5. Comparison Operators (-eq, -gt, -like, -match)",
        "summary": "Compare values without accidentally redirecting output via >.",
        "lessons": [
          {
            "title": "Comparison Operators (-eq, -gt, -like, -match)",
            "overview": "Compare values without accidentally redirecting output via >.",
            "why": "Comparison Operators (-eq, -gt, -like, -match) is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: > writes to a file in PowerShell, so comparisons use -gt, -lt, -eq, -ne!",
            "steps": [
              "Start with the core goal: Compare values without accidentally redirecting output via >.",
              "Study the standard syntax pattern (`$score = 88`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`True`).",
              "Avoid common pitfalls (Writing `if ($a > $b)` (creates a file named after $b!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "$score = 88",
            "examples": [
              {
                "title": "Comparison Operators (-eq, -gt, -like, -match) — Simple Example",
                "lang": "PowerShell",
                "code": "$score = 88\n$score -ge 80 -and $score -le 100",
                "output": "True",
                "lineByLine": [
                  "Line 1 (`$score = 88`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`$score -ge 80 -and $score -le 100`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: > writes to a file in PowerShell, so comparisons use -gt, -lt, -eq, -ne!"
                ]
              }
            ],
            "useCases": [
              "Applying Comparison Operators (-eq, -gt, -like, -match) in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Writing `if ($a > $b)` (creates a file named after $b!). Fix: Use -match for regex and -like for wildcard * patterns."
            ],
            "bestPractices": [
              "Use -match for regex and -like for wildcard * patterns."
            ],
            "recap": "Comparison Operators (-eq, -gt, -like, -match) lets you compare values without accidentally redirecting output via > in PowerShell. Key rule to remember: Use -match for regex and -like for wildcard * patterns.",
            "practice": "Check if $name starts with 'Tech' using -like.",
            "solution": "$name -like 'Tech*'"
          }
        ],
        "practicalTask": {
          "title": "Comparison Operators (-eq, -gt, -like, -match) Practice",
          "goal": "Experiment with Comparison Operators (-eq, -gt, -like, -match) in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Comparison Operators (-eq, -gt, -like, -match) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "$score = 88\n$score -ge 80 -and $score -le 100",
          "expected": "True"
        },
        "quiz": [
          {
            "q": "In PowerShell (Comparison Operators (-eq, -gt, -like, -match)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use -match for regex and -like for wildcard * patterns.",
              "Writing `if ($a > $b)` (creates a file named after $b!).",
              "Skip testing edge cases and assume defaults handle Comparison Operators (-eq, -gt, -like, -match)",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use -match for regex and -like for wildcard * patterns."
          }
        ]
      },
      {
        "title": "6. Control Flow & Loops",
        "summary": "Use if/elseif/else, switch, foreach, and ForEach-Object.",
        "lessons": [
          {
            "title": "Control Flow & Loops",
            "overview": "Use if/elseif/else, switch, foreach, and ForEach-Object.",
            "why": "Control Flow & Loops is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: The language keyword 'foreach ($x in $arr)' is much faster in memory than pipeline ForEach-Object.",
            "steps": [
              "Start with the core goal: Use if/elseif/else, switch, foreach, and ForEach-Object.",
              "Study the standard syntax pattern (`1..4 | ForEach-Object { $_ * 10 }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`10`).",
              "Avoid common pitfalls (Confusing pipeline $_ with foreach loop variable), then try the Practice Exercise below before moving on."
            ],
            "syntax": "1..4 | ForEach-Object { $_ * 10 }",
            "examples": [
              {
                "title": "Control Flow & Loops — Simple Example",
                "lang": "PowerShell",
                "code": "1..4 | ForEach-Object { $_ * 10 }",
                "output": "10\n20\n30\n40",
                "lineByLine": [
                  "Line 1 (`1..4 | ForEach-Object { $_ * 10 }`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: The language keyword 'foreach ($x in $arr)' is much faster in memory than pipeline ForEach-Object."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow & Loops in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Confusing pipeline $_ with foreach loop variable. Fix: Use switch -Wildcard or -Regex for fast log matching."
            ],
            "bestPractices": [
              "Use switch -Wildcard or -Regex for fast log matching."
            ],
            "recap": "Control Flow & Loops lets you use if/elseif/else, switch, foreach, and foreach-object in PowerShell. Key rule to remember: Use switch -Wildcard or -Regex for fast log matching.",
            "practice": "Loop 1 to 3 using foreach keyword.",
            "solution": "foreach ($i in 1..3) { $i }"
          }
        ],
        "practicalTask": {
          "title": "Control Flow & Loops Practice",
          "goal": "Experiment with Control Flow & Loops in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Control Flow & Loops behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "1..4 | ForEach-Object { $_ * 10 }",
          "expected": "10\n20\n30\n40"
        },
        "quiz": [
          {
            "q": "In PowerShell (Control Flow & Loops), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use switch -Wildcard or -Regex for fast log matching.",
              "Confusing pipeline $_ with foreach loop variable.",
              "Skip testing edge cases and assume defaults handle Control Flow & Loops",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use switch -Wildcard or -Regex for fast log matching."
          }
        ]
      },
      {
        "title": "7. Functions & [CmdletBinding()] Parameters",
        "summary": "Write reusable functions with typed parameters and pipeline support.",
        "lessons": [
          {
            "title": "Functions & [CmdletBinding()] Parameters",
            "overview": "Write reusable functions with typed parameters and pipeline support.",
            "why": "Functions & [CmdletBinding()] Parameters is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Adding [CmdletBinding()] automatically unlocks -Verbose and -ErrorAction!",
            "steps": [
              "Start with the core goal: Write reusable functions with typed parameters and pipeline support.",
              "Study the standard syntax pattern (`function Get-Square {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`36`).",
              "Avoid common pitfalls (Defining functions like JS `function foo(a, b)` without checking PowerShell space-separated calls (foo 1 2!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function Get-Square {",
            "examples": [
              {
                "title": "Functions & [CmdletBinding()] Parameters — Simple Example",
                "lang": "PowerShell",
                "code": "function Get-Square {\n  param([int]$Number = 2)\n  return $Number * $Number\n}\nGet-Square -Number 6",
                "output": "36",
                "lineByLine": [
                  "Line 1 (`function Get-Square {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`param([int]$Number = 2)`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`return $Number * $Number`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`Get-Square -Number 6`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Adding [CmdletBinding()] automatically unlocks -Verbose and -ErrorAction!"
                ]
              }
            ],
            "useCases": [
              "Applying Functions & [CmdletBinding()] Parameters in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Defining functions like JS `function foo(a, b)` without checking PowerShell space-separated calls (foo 1 2!). Fix: Call PowerShell functions as `Verb-Noun -Param val`, not `foo(1, 2)`."
            ],
            "bestPractices": [
              "Call PowerShell functions as `Verb-Noun -Param val`, not `foo(1, 2)`."
            ],
            "recap": "Functions & [CmdletBinding()] Parameters lets you write reusable functions with typed parameters and pipeline support in PowerShell. Key rule to remember: Call PowerShell functions as `Verb-Noun -Param val`, not `foo(1, 2)`.",
            "practice": "Make a function parameter mandatory.",
            "solution": "[Parameter(Mandatory)]"
          }
        ],
        "practicalTask": {
          "title": "Functions & [CmdletBinding()] Parameters Practice",
          "goal": "Experiment with Functions & [CmdletBinding()] Parameters in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Functions & [CmdletBinding()] Parameters behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function Get-Square {\n  param([int]$Number = 2)\n  return $Number * $Number\n}\nGet-Square -Number 6",
          "expected": "36"
        },
        "quiz": [
          {
            "q": "In PowerShell (Functions & [CmdletBinding()] Parameters), which practice should you follow to avoid common mistakes?",
            "options": [
              "Call PowerShell functions as `Verb-Noun -Param val`, not `foo(1, 2)`.",
              "Defining functions like JS `function foo(a, b)` without checking PowerShell space-separated calls (foo 1 2!).",
              "Skip testing edge cases and assume defaults handle Functions & [CmdletBinding()] Parameters",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Call PowerShell functions as `Verb-Noun -Param val`, not `foo(1, 2)`."
          }
        ]
      },
      {
        "title": "8. Working with Files, CSV & JSON",
        "summary": "Import/export structured CSV and JSON effortlessly.",
        "lessons": [
          {
            "title": "Working with Files, CSV & JSON",
            "overview": "Import/export structured CSV and JSON effortlessly.",
            "why": "Working with Files, CSV & JSON is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: ConvertFrom-Json / Import-Csv turn raw files straight into filterable objects.",
            "steps": [
              "Start with the core goal: Import/export structured CSV and JSON effortlessly.",
              "Study the standard syntax pattern (`@{ course = 'PowerShell'; level = 'Beginner' } | ConvertTo-Json -Compress`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"level\":\"Beginner\",\"course\":\"PowerShell\"}`).",
              "Avoid common pitfalls (Default ConvertTo-Json depth is only 2—deep nested objects truncate unless -Depth 5+ is passed!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@{ course = 'PowerShell'; level = 'Beginner' } | ConvertTo-Json -Compress",
            "examples": [
              {
                "title": "Working with Files, CSV & JSON — Simple Example",
                "lang": "PowerShell",
                "code": "@{ course = 'PowerShell'; level = 'Beginner' } | ConvertTo-Json -Compress",
                "output": "{\"level\":\"Beginner\",\"course\":\"PowerShell\"}",
                "lineByLine": [
                  "Line 1 (`@{ course = 'PowerShell'; level = 'Beginner' } | ConvertTo-Json -Compress`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: ConvertFrom-Json / Import-Csv turn raw files straight into filterable objects."
                ]
              }
            ],
            "useCases": [
              "Applying Working with Files, CSV & JSON in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Default ConvertTo-Json depth is only 2—deep nested objects truncate unless -Depth 5+ is passed!. Fix: Always pass -NoTypeInformation in PowerShell 5.1 Export-Csv."
            ],
            "bestPractices": [
              "Always pass -NoTypeInformation in PowerShell 5.1 Export-Csv."
            ],
            "recap": "Working with Files, CSV & JSON lets you import/export structured csv and json effortlessly in PowerShell. Key rule to remember: Always pass -NoTypeInformation in PowerShell 5.1 Export-Csv.",
            "practice": "Parse JSON string $raw into an object.",
            "solution": "$raw | ConvertFrom-Json"
          }
        ],
        "practicalTask": {
          "title": "Working with Files, CSV & JSON Practice",
          "goal": "Experiment with Working with Files, CSV & JSON in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Working with Files, CSV & JSON behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "@{ course = 'PowerShell'; level = 'Beginner' } | ConvertTo-Json -Compress",
          "expected": "{\"level\":\"Beginner\",\"course\":\"PowerShell\"}"
        },
        "quiz": [
          {
            "q": "In PowerShell (Working with Files, CSV & JSON), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always pass -NoTypeInformation in PowerShell 5.1 Export-Csv.",
              "Default ConvertTo-Json depth is only 2—deep nested objects truncate unless -Depth 5+ is passed!.",
              "Skip testing edge cases and assume defaults handle Working with Files, CSV & JSON",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always pass -NoTypeInformation in PowerShell 5.1 Export-Csv."
          }
        ]
      },
      {
        "title": "9. Error Handling (try / catch & -ErrorAction)",
        "summary": "Make non-terminating cmdlet errors catchable cleanly.",
        "lessons": [
          {
            "title": "Error Handling (try / catch & -ErrorAction)",
            "overview": "Make non-terminating cmdlet errors catchable cleanly.",
            "why": "Error Handling (try / catch & -ErrorAction) is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Many cmdlet errors are non-terminating by default—add -ErrorAction Stop to trigger catch!",
            "steps": [
              "Start with the core goal: Make non-terminating cmdlet errors catchable cleanly.",
              "Study the standard syntax pattern (`try { Get-Item 'Z:\\missing.txt' -ErrorAction Stop }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Handled: Cannot find path...`).",
              "Avoid common pitfalls (Writing try/catch without -ErrorAction Stop and wondering why catch never runs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "try { Get-Item 'Z:\\missing.txt' -ErrorAction Stop }",
            "examples": [
              {
                "title": "Error Handling (try / catch & -ErrorAction) — Simple Example",
                "lang": "PowerShell",
                "code": "try { Get-Item 'Z:\\missing.txt' -ErrorAction Stop }\ncatch { Write-Output \"Handled: $($_.Exception.Message)\" }",
                "output": "Handled: Cannot find path...",
                "lineByLine": [
                  "Line 1 (`try { Get-Item 'Z:\\missing.txt' -ErrorAction Stop }`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 2 (`catch { Write-Output \"Handled: $($_.Exception.Message)\" }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Many cmdlet errors are non-terminating by default—add -ErrorAction Stop to trigger catch!"
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling (try / catch & -ErrorAction) in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Writing try/catch without -ErrorAction Stop and wondering why catch never runs. Fix: Set $ErrorActionPreference = 'Stop' at top of strict automation scripts."
            ],
            "bestPractices": [
              "Set $ErrorActionPreference = 'Stop' at top of strict automation scripts."
            ],
            "recap": "Error Handling (try / catch & -ErrorAction) lets you make non-terminating cmdlet errors catchable cleanly in PowerShell. Key rule to remember: Set $ErrorActionPreference = 'Stop' at top of strict automation scripts.",
            "practice": "Flag turning non-terminating cmdlet errors into catchable exceptions?",
            "solution": "-ErrorAction Stop"
          }
        ],
        "practicalTask": {
          "title": "Error Handling (try / catch & -ErrorAction) Practice",
          "goal": "Experiment with Error Handling (try / catch & -ErrorAction) in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Error Handling (try / catch & -ErrorAction) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "try { Get-Item 'Z:\\missing.txt' -ErrorAction Stop }\ncatch { Write-Output \"Handled: $($_.Exception.Message)\" }",
          "expected": "Handled: Cannot find path..."
        },
        "quiz": [
          {
            "q": "In PowerShell (Error Handling (try / catch & -ErrorAction)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set $ErrorActionPreference = 'Stop' at top of strict automation scripts.",
              "Writing try/catch without -ErrorAction Stop and wondering why catch never runs.",
              "Skip testing edge cases and assume defaults handle Error Handling (try / catch & -ErrorAction)",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set $ErrorActionPreference = 'Stop' at top of strict automation scripts."
          }
        ]
      },
      {
        "title": "10. System & Service Administration",
        "summary": "Inspect Windows/cross-platform services, disks, and env vars.",
        "lessons": [
          {
            "title": "System & Service Administration",
            "overview": "Inspect Windows/cross-platform services, disks, and env vars.",
            "why": "System & Service Administration is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Env:, Cert:, HKLM: work like drives in PowerShell providers!",
            "steps": [
              "Start with the core goal: Inspect Windows/cross-platform services, disks, and env vars.",
              "Study the standard syntax pattern (`Get-ChildItem Env: | Select-Object -First 3 Name, Value`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Lists environment variables cleanly`).",
              "Avoid common pitfalls (Hardcoding user paths instead of $env:USERPROFILE or $HOME), then try the Practice Exercise below before moving on."
            ],
            "syntax": "Get-ChildItem Env: | Select-Object -First 3 Name, Value",
            "examples": [
              {
                "title": "System & Service Administration — Simple Example",
                "lang": "PowerShell",
                "code": "Get-ChildItem Env: | Select-Object -First 3 Name, Value",
                "output": "Lists environment variables cleanly",
                "lineByLine": [
                  "Line 1 (`Get-ChildItem Env: | Select-Object -First 3 Name, Value`): Executes a core PowerShell step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Env:, Cert:, HKLM: work like drives in PowerShell providers!"
                ]
              }
            ],
            "useCases": [
              "Applying System & Service Administration in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Hardcoding user paths instead of $env:USERPROFILE or $HOME."
            ],
            "bestPractices": [
              "Use Join-Path for portable file paths."
            ],
            "recap": "System & Service Administration lets you inspect windows/cross-platform services, disks, and env vars in PowerShell. Key rule to remember: Use Join-Path for portable file paths.",
            "practice": "Read PATH environment variable in PowerShell.",
            "solution": "$env:PATH"
          }
        ],
        "practicalTask": {
          "title": "System & Service Administration Practice",
          "goal": "Experiment with System & Service Administration in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how System & Service Administration behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "Get-ChildItem Env: | Select-Object -First 3 Name, Value",
          "expected": "Lists environment variables cleanly"
        },
        "quiz": [
          {
            "q": "In PowerShell (System & Service Administration), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Join-Path for portable file paths.",
              "Hardcoding user paths instead of $env:USERPROFILE or $HOME.",
              "Skip testing edge cases and assume defaults handle System & Service Administration",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Join-Path for portable file paths."
          }
        ]
      },
      {
        "title": "11. Windows Event Logs & Security Triage",
        "summary": "Query security and system logs efficiently using FilterHashtable.",
        "lessons": [
          {
            "title": "Windows Event Logs & Security Triage",
            "overview": "Query security and system logs efficiently using FilterHashtable.",
            "why": "Windows Event Logs & Security Triage is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Filtering inside -FilterHashtable avoids pulling 500,000 events across memory.",
            "steps": [
              "Start with the core goal: Query security and system logs efficiently using FilterHashtable.",
              "Study the standard syntax pattern (`# Get-WinEvent -FilterHashtable @{ LogName='System'; Level=2 } -MaxEvents 10`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`FilterHashtable filters at source (10x faster than Where-Object!)`).",
              "Avoid common pitfalls (Piping Get-WinEvent directly into Where-Object on huge Security logs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Get-WinEvent -FilterHashtable @{ LogName='System'; Level=2 } -MaxEvents 10",
            "examples": [
              {
                "title": "Windows Event Logs & Security Triage — Simple Example",
                "lang": "PowerShell",
                "code": "# Get-WinEvent -FilterHashtable @{ LogName='System'; Level=2 } -MaxEvents 10\nWrite-Output 'FilterHashtable filters at source (10x faster than Where-Object!)'",
                "output": "FilterHashtable filters at source (10x faster than Where-Object!)",
                "lineByLine": [
                  "Line 1 (Comment): Get-WinEvent -FilterHashtable @{ LogName='System'; Level=2 } -MaxEvents 10",
                  "Line 2 (`Write-Output 'FilterHashtable filters at source (10x faster than Where-Object!)'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Filtering inside -FilterHashtable avoids pulling 500,000 events across memory."
                ]
              }
            ],
            "useCases": [
              "Applying Windows Event Logs & Security Triage in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Piping Get-WinEvent directly into Where-Object on huge Security logs. Fix: Always use -FilterHashtable and -MaxEvents."
            ],
            "bestPractices": [
              "Always use -FilterHashtable and -MaxEvents."
            ],
            "recap": "Windows Event Logs & Security Triage lets you query security and system logs efficiently using filterhashtable in PowerShell. Key rule to remember: Always use -FilterHashtable and -MaxEvents.",
            "practice": "Cmdlet replacing legacy Get-EventLog?",
            "solution": "Get-WinEvent"
          }
        ],
        "practicalTask": {
          "title": "Windows Event Logs & Security Triage Practice",
          "goal": "Experiment with Windows Event Logs & Security Triage in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Windows Event Logs & Security Triage behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Get-WinEvent -FilterHashtable @{ LogName='System'; Level=2 } -MaxEvents 10\nWrite-Output 'FilterHashtable filters at source (10x faster than Where-Object!)'",
          "expected": "FilterHashtable filters at source (10x faster than Where-Object!)"
        },
        "quiz": [
          {
            "q": "In PowerShell (Windows Event Logs & Security Triage), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always use -FilterHashtable and -MaxEvents.",
              "Piping Get-WinEvent directly into Where-Object on huge Security logs.",
              "Skip testing edge cases and assume defaults handle Windows Event Logs & Security Triage",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always use -FilterHashtable and -MaxEvents."
          }
        ]
      },
      {
        "title": "12. Network Diagnostics (Test-NetConnection / Invoke-RestMethod)",
        "summary": "Test open TCP ports and call REST JSON APIs natively.",
        "lessons": [
          {
            "title": "Network Diagnostics (Test-NetConnection / Invoke-RestMethod)",
            "overview": "Test open TCP ports and call REST JSON APIs natively.",
            "why": "Network Diagnostics (Test-NetConnection / Invoke-RestMethod) is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Invoke-RestMethod automatically deserializes JSON without manual ConvertFrom-Json.",
            "steps": [
              "Start with the core goal: Test open TCP ports and call REST JSON APIs natively.",
              "Study the standard syntax pattern (`# Invoke-RestMethod parses JSON responses directly into objects!`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Use Test-NetConnection host -Port 443`).",
              "Avoid common pitfalls (Using Invoke-WebRequest when you just want parsed JSON objects), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Invoke-RestMethod parses JSON responses directly into objects!",
            "examples": [
              {
                "title": "Network Diagnostics (Test-NetConnection / Invoke-RestMethod) — Simple Example",
                "lang": "PowerShell",
                "code": "# Invoke-RestMethod parses JSON responses directly into objects!\nWrite-Output 'Use Test-NetConnection host -Port 443'",
                "output": "Use Test-NetConnection host -Port 443",
                "lineByLine": [
                  "Line 1 (Comment): Invoke-RestMethod parses JSON responses directly into objects!",
                  "Line 2 (`Write-Output 'Use Test-NetConnection host -Port 443'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Invoke-RestMethod automatically deserializes JSON without manual ConvertFrom-Json."
                ]
              }
            ],
            "useCases": [
              "Applying Network Diagnostics (Test-NetConnection / Invoke-RestMethod) in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using Invoke-WebRequest when you just want parsed JSON objects. Fix: Always pass -TimeoutSec on network calls."
            ],
            "bestPractices": [
              "Always pass -TimeoutSec on network calls."
            ],
            "recap": "Network Diagnostics (Test-NetConnection / Invoke-RestMethod) lets you test open tcp ports and call rest json apis natively in PowerShell. Key rule to remember: Always pass -TimeoutSec on network calls.",
            "practice": "Test if port 443 is reachable on example.com.",
            "solution": "Test-NetConnection example.com -Port 443"
          }
        ],
        "practicalTask": {
          "title": "Network Diagnostics (Test-NetConnection / Invoke-RestMethod) Practice",
          "goal": "Experiment with Network Diagnostics (Test-NetConnection / Invoke-RestMethod) in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Network Diagnostics (Test-NetConnection / Invoke-RestMethod) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Invoke-RestMethod parses JSON responses directly into objects!\nWrite-Output 'Use Test-NetConnection host -Port 443'",
          "expected": "Use Test-NetConnection host -Port 443"
        },
        "quiz": [
          {
            "q": "In PowerShell (Network Diagnostics (Test-NetConnection / Invoke-RestMethod)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always pass -TimeoutSec on network calls.",
              "Using Invoke-WebRequest when you just want parsed JSON objects.",
              "Skip testing edge cases and assume defaults handle Network Diagnostics (Test-NetConnection / Invoke-RestMethod)",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always pass -TimeoutSec on network calls."
          }
        ]
      },
      {
        "title": "13. File Hashing & Integrity Checks",
        "summary": "Verify downloads and hunt suspicious binaries with Get-FileHash.",
        "lessons": [
          {
            "title": "File Hashing & Integrity Checks",
            "overview": "Verify downloads and hunt suspicious binaries with Get-FileHash.",
            "why": "File Hashing & Integrity Checks is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Built right into PowerShell—no external sha256sum install required on Windows.",
            "steps": [
              "Start with the core goal: Verify downloads and hunt suspicious binaries with Get-FileHash.",
              "Study the standard syntax pattern (`# Get-FileHash ./app.exe -Algorithm SHA256`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`SHA256 verifies file integrity cleanly`).",
              "Avoid common pitfalls (Relying on MD5 for security integrity (prefer SHA256)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Get-FileHash ./app.exe -Algorithm SHA256",
            "examples": [
              {
                "title": "File Hashing & Integrity Checks — Simple Example",
                "lang": "PowerShell",
                "code": "# Get-FileHash ./app.exe -Algorithm SHA256\nWrite-Output 'SHA256 verifies file integrity cleanly'",
                "output": "SHA256 verifies file integrity cleanly",
                "lineByLine": [
                  "Line 1 (Comment): Get-FileHash ./app.exe -Algorithm SHA256",
                  "Line 2 (`Write-Output 'SHA256 verifies file integrity cleanly'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Built right into PowerShell—no external sha256sum install required on Windows."
                ]
              }
            ],
            "useCases": [
              "Applying File Hashing & Integrity Checks in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Relying on MD5 for security integrity (prefer SHA256). Fix: Compare downloaded file hashes against vendor published checksums."
            ],
            "bestPractices": [
              "Compare downloaded file hashes against vendor published checksums."
            ],
            "recap": "File Hashing & Integrity Checks lets you verify downloads and hunt suspicious binaries with get-filehash in PowerShell. Key rule to remember: Compare downloaded file hashes against vendor published checksums.",
            "practice": "Default algorithm of Get-FileHash?",
            "solution": "SHA256"
          }
        ],
        "practicalTask": {
          "title": "File Hashing & Integrity Checks Practice",
          "goal": "Experiment with File Hashing & Integrity Checks in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how File Hashing & Integrity Checks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Get-FileHash ./app.exe -Algorithm SHA256\nWrite-Output 'SHA256 verifies file integrity cleanly'",
          "expected": "SHA256 verifies file integrity cleanly"
        },
        "quiz": [
          {
            "q": "In PowerShell (File Hashing & Integrity Checks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Compare downloaded file hashes against vendor published checksums.",
              "Relying on MD5 for security integrity (prefer SHA256).",
              "Skip testing edge cases and assume defaults handle File Hashing & Integrity Checks",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Compare downloaded file hashes against vendor published checksums."
          }
        ]
      },
      {
        "title": "14. Execution Policy & Script Signing",
        "summary": "Understand RemoteSigned vs Bypass and never run untrusted scripts.",
        "lessons": [
          {
            "title": "Execution Policy & Script Signing",
            "overview": "Understand RemoteSigned vs Bypass and never run untrusted scripts.",
            "why": "Execution Policy & Script Signing is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Set-ExecutionPolicy -Scope CurrentUser RemoteSigned allows local scripts safely.",
            "steps": [
              "Start with the core goal: Understand RemoteSigned vs Bypass and never run untrusted scripts.",
              "Study the standard syntax pattern (`# Get-ExecutionPolicy -List`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`ExecutionPolicy is a safety belt, sign prod scripts with Authenticode`).",
              "Avoid common pitfalls (Setting Unrestricted globally on admin workstations), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Get-ExecutionPolicy -List",
            "examples": [
              {
                "title": "Execution Policy & Script Signing — Simple Example",
                "lang": "PowerShell",
                "code": "# Get-ExecutionPolicy -List\nWrite-Output 'ExecutionPolicy is a safety belt, sign prod scripts with Authenticode'",
                "output": "ExecutionPolicy is a safety belt, sign prod scripts with Authenticode",
                "lineByLine": [
                  "Line 1 (Comment): Get-ExecutionPolicy -List",
                  "Line 2 (`Write-Output 'ExecutionPolicy is a safety belt, sign prod scripts with Authenticode'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Set-ExecutionPolicy -Scope CurrentUser RemoteSigned allows local scripts safely."
                ]
              }
            ],
            "useCases": [
              "Applying Execution Policy & Script Signing in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Setting Unrestricted globally on admin workstations. Fix: Use PSScriptAnalyzer to lint PowerShell scripts."
            ],
            "bestPractices": [
              "Use PSScriptAnalyzer to lint PowerShell scripts."
            ],
            "recap": "Execution Policy & Script Signing lets you understand remotesigned vs bypass and never run untrusted scripts in PowerShell. Key rule to remember: Use PSScriptAnalyzer to lint PowerShell scripts.",
            "practice": "Recommended local dev ExecutionPolicy for CurrentUser?",
            "solution": "RemoteSigned"
          }
        ],
        "practicalTask": {
          "title": "Execution Policy & Script Signing Practice",
          "goal": "Experiment with Execution Policy & Script Signing in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Execution Policy & Script Signing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Get-ExecutionPolicy -List\nWrite-Output 'ExecutionPolicy is a safety belt, sign prod scripts with Authenticode'",
          "expected": "ExecutionPolicy is a safety belt, sign prod scripts with Authenticode"
        },
        "quiz": [
          {
            "q": "In PowerShell (Execution Policy & Script Signing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use PSScriptAnalyzer to lint PowerShell scripts.",
              "Setting Unrestricted globally on admin workstations.",
              "Skip testing edge cases and assume defaults handle Execution Policy & Script Signing",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use PSScriptAnalyzer to lint PowerShell scripts."
          }
        ]
      },
      {
        "title": "15. Testing with Pester & CI Automation",
        "summary": "Write automated PowerShell tests with Pester Describe/It.",
        "lessons": [
          {
            "title": "Testing with Pester & CI Automation",
            "overview": "Write automated PowerShell tests with Pester Describe/It.",
            "why": "Testing with Pester & CI Automation is an essential building block in PowerShell. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Pester mocks external cmdlets safely so admin scripts test without touching production.",
            "steps": [
              "Start with the core goal: Write automated PowerShell tests with Pester Describe/It.",
              "Study the standard syntax pattern (`# Describe 'Calc' { It 'adds' { (2 + 3) | Should -Be 5 } }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run Invoke-Pester to verify scripts`).",
              "Avoid common pitfalls (Running destructive infrastructure scripts straight in production without -WhatIf), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Describe 'Calc' { It 'adds' { (2 + 3) | Should -Be 5 } }",
            "examples": [
              {
                "title": "Testing with Pester & CI Automation — Simple Example",
                "lang": "PowerShell",
                "code": "# Describe 'Calc' { It 'adds' { (2 + 3) | Should -Be 5 } }\nWrite-Output 'Run Invoke-Pester to verify scripts'",
                "output": "Run Invoke-Pester to verify scripts",
                "lineByLine": [
                  "Line 1 (Comment): Describe 'Calc' { It 'adds' { (2 + 3) | Should -Be 5 } }",
                  "Line 2 (`Write-Output 'Run Invoke-Pester to verify scripts'`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Pester mocks external cmdlets safely so admin scripts test without touching production."
                ]
              }
            ],
            "useCases": [
              "Applying Testing with Pester & CI Automation in day-to-day PowerShell development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Running destructive infrastructure scripts straight in production without -WhatIf. Fix: Support -WhatIf via SupportsShouldProcess on destructive scripts!"
            ],
            "bestPractices": [
              "Support -WhatIf via SupportsShouldProcess on destructive scripts!"
            ],
            "recap": "Testing with Pester & CI Automation lets you write automated powershell tests with pester describe/it in PowerShell. Key rule to remember: Support -WhatIf via SupportsShouldProcess on destructive scripts!",
            "practice": "Switch parameter previewing changes without executing them?",
            "solution": "-WhatIf"
          }
        ],
        "practicalTask": {
          "title": "Testing with Pester & CI Automation Practice",
          "goal": "Experiment with Testing with Pester & CI Automation in PowerShell.",
          "steps": [
            "Read the lesson overview and trace how Testing with Pester & CI Automation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Describe 'Calc' { It 'adds' { (2 + 3) | Should -Be 5 } }\nWrite-Output 'Run Invoke-Pester to verify scripts'",
          "expected": "Run Invoke-Pester to verify scripts"
        },
        "quiz": [
          {
            "q": "In PowerShell (Testing with Pester & CI Automation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Support -WhatIf via SupportsShouldProcess on destructive scripts!",
              "Running destructive infrastructure scripts straight in production without -WhatIf.",
              "Skip testing edge cases and assume defaults handle Testing with Pester & CI Automation",
              "Copy code blindly without checking PowerShell output or types"
            ],
            "answer": 0,
            "explain": "Correct! Support -WhatIf via SupportsShouldProcess on destructive scripts!"
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Windows Endpoint Triage Script",
        "difficulty": "Intermediate",
        "description": "Collect running processes, listening TCP ports, and recent Event ID 4625 failed logons into a JSON triage bundle.",
        "skills": [
          "PowerShell",
          "Get-NetTCPConnection",
          "ConvertTo-Json"
        ],
        "requirements": [
          "Read-only safe execution.",
          "Export JSON timestamped bundle."
        ],
        "setup": "PowerShell 7+ or Windows PowerShell 5.1.",
        "plan": [
          "Gather process + network snapshots.",
          "Combine into ordered hashtable.",
          "Write ConvertTo-Json -Depth 4."
        ],
        "starterCode": "$report = [ordered]@{ Time = (Get-Date).ToString('o'); Ports = Get-NetTCPConnection -State Listen }",
        "explanation": "Read-only triage scripts help blue teams gather evidence consistently.",
        "expectedResult": "Structured JSON triage artifact.",
        "extensions": [
          "Compute SHA256 hash of every running process executable."
        ]
      }
    ]
  },
  "yara": {
    "id": "yara",
    "title": "YARA Rules",
    "category": "Cybersecurity",
    "difficulty": "Intermediate",
    "intro": "YARA is the industry-standard pattern-matching tool used by malware analysts and threat hunters to classify suspicious files and memory dumps.",
    "prerequisites": [
      "Basic hex/ASCII strings and boolean logic"
    ],
    "outcomes": [
      "Write clean YARA rule structure (meta, strings, condition)",
      "Match ASCII, wide (UTF-16), regex, and hex byte sequences",
      "Avoid noisy false-positive rules"
    ],
    "modules": [
      {
        "title": "1. What is YARA & How Scanning Works",
        "summary": "Understand pattern-matching malware classification rules.",
        "lessons": [
          {
            "title": "What is YARA & How Scanning Works",
            "overview": "Understand pattern-matching malware classification rules.",
            "why": "What is YARA & How Scanning Works is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: YARA is the 'grep of malware analysis' used across VirusTotal, EDRs, and DFIR.",
            "steps": [
              "Start with the core goal: Understand pattern-matching malware classification rules.",
              "Study the standard syntax pattern (`// yara my_rule.yar target_file_or_dir/`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Prints rule_name target_file when matched`).",
              "Avoid common pitfalls (Running huge unindexed regex-heavy rules across terabytes without filesize caps), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// yara my_rule.yar target_file_or_dir/",
            "examples": [
              {
                "title": "What is YARA & How Scanning Works — Simple Example",
                "lang": "YARA Rules",
                "code": "// yara my_rule.yar target_file_or_dir/\n// Evaluates strings + condition cleanly against files or memory",
                "output": "Prints rule_name target_file when matched",
                "lineByLine": [
                  "Line 1 (Comment): yara my_rule.yar target_file_or_dir/",
                  "Line 2 (Comment): Evaluates strings + condition cleanly against files or memory",
                  "Key takeaway: YARA is the 'grep of malware analysis' used across VirusTotal, EDRs, and DFIR."
                ]
              }
            ],
            "useCases": [
              "Applying What is YARA & How Scanning Works in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Running huge unindexed regex-heavy rules across terabytes without filesize caps. Fix: Always compile rules cleanly with yarac when scanning at scale."
            ],
            "bestPractices": [
              "Always compile rules cleanly with yarac when scanning at scale."
            ],
            "recap": "What is YARA & How Scanning Works lets you understand pattern-matching malware classification rules in YARA Rules. Key rule to remember: Always compile rules cleanly with yarac when scanning at scale.",
            "practice": "CLI command to scan folder samples/ with rules.yar?",
            "solution": "yara -r rules.yar samples/"
          }
        ],
        "practicalTask": {
          "title": "What is YARA & How Scanning Works Practice",
          "goal": "Experiment with What is YARA & How Scanning Works in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how What is YARA & How Scanning Works behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// yara my_rule.yar target_file_or_dir/\n// Evaluates strings + condition cleanly against files or memory",
          "expected": "Prints rule_name target_file when matched"
        },
        "quiz": [
          {
            "q": "In YARA Rules (What is YARA & How Scanning Works), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always compile rules cleanly with yarac when scanning at scale.",
              "Running huge unindexed regex-heavy rules across terabytes without filesize caps.",
              "Skip testing edge cases and assume defaults handle What is YARA & How Scanning Works",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always compile rules cleanly with yarac when scanning at scale."
          }
        ]
      },
      {
        "title": "2. Rule Structure (meta, strings, condition)",
        "summary": "Write clean meta documentation, indicators, and conditions.",
        "lessons": [
          {
            "title": "meta, strings & condition Blocks",
            "overview": "A YARA rule has three sections: meta (author/description), strings (text, hex, regex indicators), and condition (boolean logic combining matches).",
            "why": "SOC teams and VirusTotal Retrohunt use YARA rules to spot malware families and suspicious droppers quickly.",
            "steps": [
              "Document author, date, and reference in meta.",
              "Define text ($s1 = \"...\"), wide UTF-16 ($w = \"...\" wide), and hex ($hx = { 4D 5A ?? ?? }).",
              "Require multiple specific strings + file size/header checks in condition."
            ],
            "syntax": "rule ExampleRule {\n  meta: author = \"Analyst\"\n  strings: $a = \"suspicious_cmd\" ascii\n  condition: uint16(0) == 0x5A4D and $a\n}",
            "examples": [
              {
                "title": "Detecting Encoded PowerShell Dropper Pattern",
                "lang": "YARA",
                "code": "rule Suspicious_PS_Encoded_Script {\n    meta:\n        description = \"Detects scripts combining hidden window and encodedcommand\"\n        author = \"Techspace Sec\"\n        severity = \"medium\"\n    strings:\n        $ps = \"powershell\" nocase\n        $enc1 = \"-EncodedCommand\" nocase\n        $enc2 = \"-enc \" nocase\n        $hid = \"-WindowStyle Hidden\" nocase\n    condition:\n        filesize < 500KB and $ps and $hid and ($enc1 or $enc2)\n}",
                "output": "Matches files under 500KB containing powershell + hidden window + encoded command flag.",
                "lineByLine": [
                  "filesize < 500KB prevents wasting time on huge ISO/video files.",
                  "nocase handles mixed casing like PoWeRsHeLl."
                ]
              }
            ],
            "useCases": [
              "Malware triage & classification",
              "SOC attachment scanning",
              "Memory forensics (Volatility)"
            ],
            "commonErrors": [
              "Writing a condition matching a single generic string like \"http://\", triggering thousands of false positives. Fix: Test every rule against a cleanware corpus (Windows System32 / benign scripts) before deploying."
            ],
            "bestPractices": [
              "Test every rule against a cleanware corpus (Windows System32 / benign scripts) before deploying."
            ],
            "recap": "Strong YARA rules combine multiple specific indicators with file header and size constraints.",
            "practice": "What magic bytes at offset 0 identify a Windows PE executable (MZ) in YARA?",
            "solution": "uint16(0) == 0x5A4D (little-endian 'MZ')."
          }
        ],
        "practicalTask": {
          "title": "Rule Structure (meta, strings, condition) Mini-Task",
          "goal": "Practice Rule Structure (meta, strings, condition) in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how meta, strings & condition Blocks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "rule Suspicious_PS_Encoded_Script {\n    meta:\n        description = \"Detects scripts combining hidden window and encodedcommand\"\n        author = \"Techspace Sec\"\n        severity = \"medium\"\n    strings:\n        $ps = \"powershell\" nocase\n        $enc1 = \"-EncodedCommand\" nocase\n        $enc2 = \"-enc \" nocase\n        $hid = \"-WindowStyle Hidden\" nocase\n    condition:\n        filesize < 500KB and $ps and $hid and ($enc1 or $enc2)\n}",
          "expected": "Matches files under 500KB containing powershell + hidden window + encoded command flag."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Rule Structure (meta, strings, condition)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test every rule against a cleanware corpus (Windows System32 / benign scripts) before deploying.",
              "Writing a condition matching a single generic string like \"http://\", triggering thousands of false positives.",
              "Skip testing edge cases and assume defaults handle Rule Structure (meta, strings, condition)",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test every rule against a cleanware corpus (Windows System32 / benign scripts) before deploying."
          }
        ]
      },
      {
        "title": "3. Text Strings & Modifiers (nocase, wide, ascii, fullword)",
        "summary": "Match ASCII, UTF-16LE wide strings, and exact word boundaries.",
        "lessons": [
          {
            "title": "Text Strings & Modifiers (nocase, wide, ascii, fullword)",
            "overview": "Match ASCII, UTF-16LE wide strings, and exact word boundaries.",
            "why": "Text Strings & Modifiers (nocase, wide, ascii, fullword) is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Windows executables frequently store API/UI strings in UTF-16 'wide' encoding!",
            "steps": [
              "Start with the core goal: Match ASCII, UTF-16LE wide strings, and exact word boundaries.",
              "Study the standard syntax pattern (`strings:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches both UTF-8/ASCII and Windows UTF-16LE strings without matching 'scmd'.`).",
              "Avoid common pitfalls (Using 'wide' without 'ascii' when a file could contain either), then try the Practice Exercise below before moving on."
            ],
            "syntax": "strings:",
            "examples": [
              {
                "title": "Text Strings & Modifiers (nocase, wide, ascii, fullword) — Simple Example",
                "lang": "YARA Rules",
                "code": "strings:\n  $w = \"powershell\" wide ascii nocase\n  $tok = \"cmd\" fullword",
                "output": "Matches both UTF-8/ASCII and Windows UTF-16LE strings without matching 'scmd'.",
                "lineByLine": [
                  "Line 1 (`strings:`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`$w = \"powershell\" wide ascii nocase`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`$tok = \"cmd\" fullword`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Windows executables frequently store API/UI strings in UTF-16 'wide' encoding!"
                ]
              }
            ],
            "useCases": [
              "Applying Text Strings & Modifiers (nocase, wide, ascii, fullword) in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using 'wide' without 'ascii' when a file could contain either. Fix: Use 'fullword' on short strings like 'cmd' or 'run' to cut false positives."
            ],
            "bestPractices": [
              "Use 'fullword' on short strings like 'cmd' or 'run' to cut false positives."
            ],
            "recap": "Text Strings & Modifiers (nocase, wide, ascii, fullword) lets you match ascii, utf-16le wide strings, and exact word boundaries in YARA Rules. Key rule to remember: Use 'fullword' on short strings like 'cmd' or 'run' to cut false positives.",
            "practice": "Modifier matching UTF-16LE strings?",
            "solution": "wide"
          }
        ],
        "practicalTask": {
          "title": "Text Strings & Modifiers (nocase, wide, ascii, fullword) Practice",
          "goal": "Experiment with Text Strings & Modifiers (nocase, wide, ascii, fullword) in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Text Strings & Modifiers (nocase, wide, ascii, fullword) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "strings:\n  $w = \"powershell\" wide ascii nocase\n  $tok = \"cmd\" fullword",
          "expected": "Matches both UTF-8/ASCII and Windows UTF-16LE strings without matching 'scmd'."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Text Strings & Modifiers (nocase, wide, ascii, fullword)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'fullword' on short strings like 'cmd' or 'run' to cut false positives.",
              "Using 'wide' without 'ascii' when a file could contain either.",
              "Skip testing edge cases and assume defaults handle Text Strings & Modifiers (nocase, wide, ascii, fullword)",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'fullword' on short strings like 'cmd' or 'run' to cut false positives."
          }
        ]
      },
      {
        "title": "4. Hexadecimal Byte Patterns & Wildcards",
        "summary": "Match opcodes, magic headers, and byte gaps with ?? and [n-m].",
        "lessons": [
          {
            "title": "Hexadecimal Byte Patterns & Wildcards",
            "overview": "Match opcodes, magic headers, and byte gaps with ?? and [n-m].",
            "why": "Hexadecimal Byte Patterns & Wildcards is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Essential when malware tweaks variable offsets or NOP padding.",
            "steps": [
              "Start with the core goal: Match opcodes, magic headers, and byte gaps with ?? and [n-m].",
              "Study the standard syntax pattern (`strings:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches 'MZ' header followed by any 2 bytes, or opcode with 2–4 byte gap.`).",
              "Avoid common pitfalls (Writing unbounded { 4D 5A [*] 50 45 } wildcards (slow!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "strings:",
            "examples": [
              {
                "title": "Hexadecimal Byte Patterns & Wildcards — Simple Example",
                "lang": "YARA Rules",
                "code": "strings:\n  $mz = { 4D 5A ?? ?? }\n  $jump = { E8 [2-4] 83 C4 }",
                "output": "Matches 'MZ' header followed by any 2 bytes, or opcode with 2–4 byte gap.",
                "lineByLine": [
                  "Line 1 (`strings:`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`$mz = { 4D 5A ?? ?? }`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`$jump = { E8 [2-4] 83 C4 }`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Essential when malware tweaks variable offsets or NOP padding."
                ]
              }
            ],
            "useCases": [
              "Applying Hexadecimal Byte Patterns & Wildcards in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Writing unbounded { 4D 5A [*] 50 45 } wildcards (slow!). Fix: Keep jump ranges bounded like [0-16] for fast scanning."
            ],
            "bestPractices": [
              "Keep jump ranges bounded like [0-16] for fast scanning."
            ],
            "recap": "Hexadecimal Byte Patterns & Wildcards lets you match opcodes, magic headers, and byte gaps with ?? and [n-m] in YARA Rules. Key rule to remember: Keep jump ranges bounded like [0-16] for fast scanning.",
            "practice": "Hex magic bytes for PNG header?",
            "solution": "{ 89 50 4E 47 0D 0A 1A 0A }"
          }
        ],
        "practicalTask": {
          "title": "Hexadecimal Byte Patterns & Wildcards Practice",
          "goal": "Experiment with Hexadecimal Byte Patterns & Wildcards in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Hexadecimal Byte Patterns & Wildcards behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "strings:\n  $mz = { 4D 5A ?? ?? }\n  $jump = { E8 [2-4] 83 C4 }",
          "expected": "Matches 'MZ' header followed by any 2 bytes, or opcode with 2–4 byte gap."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Hexadecimal Byte Patterns & Wildcards), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep jump ranges bounded like [0-16] for fast scanning.",
              "Writing unbounded { 4D 5A [*] 50 45 } wildcards (slow!).",
              "Skip testing edge cases and assume defaults handle Hexadecimal Byte Patterns & Wildcards",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep jump ranges bounded like [0-16] for fast scanning."
          }
        ]
      },
      {
        "title": "5. Regular Expressions in YARA",
        "summary": "Use bounded /regex/ patterns for dynamic IOCs and URLs.",
        "lessons": [
          {
            "title": "Regular Expressions in YARA",
            "overview": "Use bounded /regex/ patterns for dynamic IOCs and URLs.",
            "why": "Regular Expressions in YARA is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always anchor regexes or pair with fast literal strings so YARA filters candidates first!",
            "steps": [
              "Start with the core goal: Use bounded /regex/ patterns for dynamic IOCs and URLs.",
              "Study the standard syntax pattern (`strings:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches private IP ranges cleanly.`).",
              "Avoid common pitfalls (Writing unanchored /.+evil.+/ regexes that tank scanner speed), then try the Practice Exercise below before moving on."
            ],
            "syntax": "strings:",
            "examples": [
              {
                "title": "Regular Expressions in YARA — Simple Example",
                "lang": "YARA Rules",
                "code": "strings:\n  $ip = /\\b(10|192\\.168)\\.\\d{1,3}\\.\\d{1,3}\\b/",
                "output": "Matches private IP ranges cleanly.",
                "lineByLine": [
                  "Line 1 (`strings:`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`$ip = /\\b(10|192\\.168)\\.\\d{1,3}\\.\\d{1,3}\\b/`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Always anchor regexes or pair with fast literal strings so YARA filters candidates first!"
                ]
              }
            ],
            "useCases": [
              "Applying Regular Expressions in YARA in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Writing unanchored /.+evil.+/ regexes that tank scanner speed. Fix: Combine 1 literal string + 1 regex in condition."
            ],
            "bestPractices": [
              "Combine 1 literal string + 1 regex in condition."
            ],
            "recap": "Regular Expressions in YARA lets you use bounded /regex/ patterns for dynamic iocs and urls in YARA Rules. Key rule to remember: Combine 1 literal string + 1 regex in condition.",
            "practice": "Modifier making a YARA regex case-insensitive?",
            "solution": "/pattern/i"
          }
        ],
        "practicalTask": {
          "title": "Regular Expressions in YARA Practice",
          "goal": "Experiment with Regular Expressions in YARA in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Regular Expressions in YARA behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "strings:\n  $ip = /\\b(10|192\\.168)\\.\\d{1,3}\\.\\d{1,3}\\b/",
          "expected": "Matches private IP ranges cleanly."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Regular Expressions in YARA), which practice should you follow to avoid common mistakes?",
            "options": [
              "Combine 1 literal string + 1 regex in condition.",
              "Writing unanchored /.+evil.+/ regexes that tank scanner speed.",
              "Skip testing edge cases and assume defaults handle Regular Expressions in YARA",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Combine 1 literal string + 1 regex in condition."
          }
        ]
      },
      {
        "title": "6. Boolean Conditions & 'of' Quantifiers",
        "summary": "Express thresholds cleanly using '2 of ($s*)', 'all of them', and 'none of'.",
        "lessons": [
          {
            "title": "Boolean Conditions & 'of' Quantifiers",
            "overview": "Express thresholds cleanly using '2 of ($s*)', 'all of them', and 'none of'.",
            "why": "Boolean Conditions & 'of' Quantifiers is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Wildcard sets ($api*) keep conditions readable as indicator lists grow.",
            "steps": [
              "Start with the core goal: Express thresholds cleanly using '2 of ($s*)', 'all of them', and 'none of'.",
              "Study the standard syntax pattern (`condition:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches only when 2+ API indicators appear and zero benign markers match.`).",
              "Avoid common pitfalls (Writing 'any of them' on a rule with 10 weak strings), then try the Practice Exercise below before moving on."
            ],
            "syntax": "condition:",
            "examples": [
              {
                "title": "Boolean Conditions & 'of' Quantifiers — Simple Example",
                "lang": "YARA Rules",
                "code": "condition:\n  2 of ($api*) and not any of ($benign*)",
                "output": "Matches only when 2+ API indicators appear and zero benign markers match.",
                "lineByLine": [
                  "Line 1 (`condition:`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`2 of ($api*) and not any of ($benign*)`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Wildcard sets ($api*) keep conditions readable as indicator lists grow."
                ]
              }
            ],
            "useCases": [
              "Applying Boolean Conditions & 'of' Quantifiers in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Writing 'any of them' on a rule with 10 weak strings. Fix: Prefer 3 of them / 2 of ($a*) thresholds for stronger confidence."
            ],
            "bestPractices": [
              "Prefer 3 of them / 2 of ($a*) thresholds for stronger confidence."
            ],
            "recap": "Boolean Conditions & 'of' Quantifiers lets you express thresholds cleanly using '2 of ($s*)', 'all of them', and 'none of' in YARA Rules. Key rule to remember: Prefer 3 of them / 2 of ($a*) thresholds for stronger confidence.",
            "practice": "Condition requiring at least 3 strings starting with $s?",
            "solution": "3 of ($s*)"
          }
        ],
        "practicalTask": {
          "title": "Boolean Conditions & 'of' Quantifiers Practice",
          "goal": "Experiment with Boolean Conditions & 'of' Quantifiers in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Boolean Conditions & 'of' Quantifiers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "condition:\n  2 of ($api*) and not any of ($benign*)",
          "expected": "Matches only when 2+ API indicators appear and zero benign markers match."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Boolean Conditions & 'of' Quantifiers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer 3 of them / 2 of ($a*) thresholds for stronger confidence.",
              "Writing 'any of them' on a rule with 10 weak strings.",
              "Skip testing edge cases and assume defaults handle Boolean Conditions & 'of' Quantifiers",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer 3 of them / 2 of ($a*) thresholds for stronger confidence."
          }
        ]
      },
      {
        "title": "7. Counts (#), Offsets (@) & Lengths (!)",
        "summary": "Check exact occurrence counts and file positions.",
        "lessons": [
          {
            "title": "Counts (#), Offsets (@) & Lengths (!)",
            "overview": "Check exact occurrence counts and file positions.",
            "why": "Counts (#), Offsets (@) & Lengths (!) is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Inspecting offsets confirms headers sit at offset 0 rather than inside random text.",
            "steps": [
              "Start with the core goal: Check exact occurrence counts and file positions.",
              "Study the standard syntax pattern (`condition:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Requires >3 occurrences of $url and $mz starting at byte offset 0.`).",
              "Avoid common pitfalls (Forgetting YARA @offsets are 1-indexed for match occurrences (@s[1])), then try the Practice Exercise below before moving on."
            ],
            "syntax": "condition:",
            "examples": [
              {
                "title": "Counts (#), Offsets (@) & Lengths (!) — Simple Example",
                "lang": "YARA Rules",
                "code": "condition:\n  #url > 3 and @mz[1] == 0",
                "output": "Requires >3 occurrences of $url and $mz starting at byte offset 0.",
                "lineByLine": [
                  "Line 1 (`condition:`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): url > 3 and @mz[1] == 0",
                  "Key takeaway: Inspecting offsets confirms headers sit at offset 0 rather than inside random text."
                ]
              }
            ],
            "useCases": [
              "Applying Counts (#), Offsets (@) & Lengths (!) in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Forgetting YARA @offsets are 1-indexed for match occurrences (@s[1]). Fix: Use '$s at 0' or '$s in (0..1024)' for fast header-anchored checks."
            ],
            "bestPractices": [
              "Use '$s at 0' or '$s in (0..1024)' for fast header-anchored checks."
            ],
            "recap": "Counts (#), Offsets (@) & Lengths (!) lets you check exact occurrence counts and file positions in YARA Rules. Key rule to remember: Use '$s at 0' or '$s in (0..1024)' for fast header-anchored checks.",
            "practice": "Syntax checking $hdr appears at byte offset 0?",
            "solution": "$hdr at 0"
          }
        ],
        "practicalTask": {
          "title": "Counts (#), Offsets (@) & Lengths (!) Practice",
          "goal": "Experiment with Counts (#), Offsets (@) & Lengths (!) in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Counts (#), Offsets (@) & Lengths (!) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "condition:\n  #url > 3 and @mz[1] == 0",
          "expected": "Requires >3 occurrences of $url and $mz starting at byte offset 0."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Counts (#), Offsets (@) & Lengths (!)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use '$s at 0' or '$s in (0..1024)' for fast header-anchored checks.",
              "Forgetting YARA @offsets are 1-indexed for match occurrences (@s[1]).",
              "Skip testing edge cases and assume defaults handle Counts (#), Offsets (@) & Lengths (!)",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use '$s at 0' or '$s in (0..1024)' for fast header-anchored checks."
          }
        ]
      },
      {
        "title": "8. File Size & Magic Header Guards (uint16)",
        "summary": "Speed up scans by rejecting wrong file types/sizes early.",
        "lessons": [
          {
            "title": "File Size & Magic Header Guards (uint16)",
            "overview": "Speed up scans by rejecting wrong file types/sizes early.",
            "why": "File Size & Magic Header Guards (uint16) is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Short-circuiting checks uint16(0) before scanning string patterns!",
            "steps": [
              "Start with the core goal: Speed up scans by rejecting wrong file types/sizes early.",
              "Study the standard syntax pattern (`condition:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Only scans Windows PE executables under 2MB.`).",
              "Avoid common pitfalls (Putting filesize check at the END of a slow regex condition), then try the Practice Exercise below before moving on."
            ],
            "syntax": "condition:",
            "examples": [
              {
                "title": "File Size & Magic Header Guards (uint16) — Simple Example",
                "lang": "YARA Rules",
                "code": "condition:\n  uint16(0) == 0x5A4D and filesize < 2MB",
                "output": "Only scans Windows PE executables under 2MB.",
                "lineByLine": [
                  "Line 1 (`condition:`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`uint16(0) == 0x5A4D and filesize < 2MB`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Short-circuiting checks uint16(0) before scanning string patterns!"
                ]
              }
            ],
            "useCases": [
              "Applying File Size & Magic Header Guards (uint16) in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Putting filesize check at the END of a slow regex condition. Fix: Put magic byte and filesize checks FIRST in condition!"
            ],
            "bestPractices": [
              "Put magic byte and filesize checks FIRST in condition!"
            ],
            "recap": "File Size & Magic Header Guards (uint16) lets you speed up scans by rejecting wrong file types/sizes early in YARA Rules. Key rule to remember: Put magic byte and filesize checks FIRST in condition!",
            "practice": "Little-endian uint16(0) value for 'MZ'?",
            "solution": "0x5A4D"
          }
        ],
        "practicalTask": {
          "title": "File Size & Magic Header Guards (uint16) Practice",
          "goal": "Experiment with File Size & Magic Header Guards (uint16) in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how File Size & Magic Header Guards (uint16) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "condition:\n  uint16(0) == 0x5A4D and filesize < 2MB",
          "expected": "Only scans Windows PE executables under 2MB."
        },
        "quiz": [
          {
            "q": "In YARA Rules (File Size & Magic Header Guards (uint16)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Put magic byte and filesize checks FIRST in condition!",
              "Putting filesize check at the END of a slow regex condition.",
              "Skip testing edge cases and assume defaults handle File Size & Magic Header Guards (uint16)",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Put magic byte and filesize checks FIRST in condition!"
          }
        ]
      },
      {
        "title": "9. Built-in Modules: pe & elf",
        "summary": "Inspect PE sections, imports, timestamps, and imphash cleanly.",
        "lessons": [
          {
            "title": "Built-in Modules: pe & elf",
            "overview": "Inspect PE sections, imports, timestamps, and imphash cleanly.",
            "why": "Built-in Modules: pe & elf is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Avoids brittle string matching on import table names.",
            "steps": [
              "Start with the core goal: Inspect PE sections, imports, timestamps, and imphash cleanly.",
              "Study the standard syntax pattern (`import \"pe\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Detects PEs importing memory-allocation APIs cleanly.`).",
              "Avoid common pitfalls (Forgetting `import \"pe\"` at the top of the file), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import \"pe\"",
            "examples": [
              {
                "title": "Built-in Modules: pe & elf — Simple Example",
                "lang": "YARA Rules",
                "code": "import \"pe\"\ncondition:\n  pe.is_pe and pe.imports(\"kernel32.dll\", \"VirtualAlloc\")",
                "output": "Detects PEs importing memory-allocation APIs cleanly.",
                "lineByLine": [
                  "Line 1 (`import \"pe\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`condition:`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`pe.is_pe and pe.imports(\"kernel32.dll\", \"VirtualAlloc\")`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Avoids brittle string matching on import table names."
                ]
              }
            ],
            "useCases": [
              "Applying Built-in Modules: pe & elf in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Forgetting `import \"pe\"` at the top of the file. Fix: Check pe.number_of_sections or pe.entropy if available via math module."
            ],
            "bestPractices": [
              "Check pe.number_of_sections or pe.entropy if available via math module."
            ],
            "recap": "Built-in Modules: pe & elf lets you inspect pe sections, imports, timestamps, and imphash cleanly in YARA Rules. Key rule to remember: Check pe.number_of_sections or pe.entropy if available via math module.",
            "practice": "Module imported for Windows PE inspection?",
            "solution": "import \"pe\""
          }
        ],
        "practicalTask": {
          "title": "Built-in Modules: pe & elf Practice",
          "goal": "Experiment with Built-in Modules: pe & elf in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Built-in Modules: pe & elf behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import \"pe\"\ncondition:\n  pe.is_pe and pe.imports(\"kernel32.dll\", \"VirtualAlloc\")",
          "expected": "Detects PEs importing memory-allocation APIs cleanly."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Built-in Modules: pe & elf), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check pe.number_of_sections or pe.entropy if available via math module.",
              "Forgetting `import \"pe\"` at the top of the file.",
              "Skip testing edge cases and assume defaults handle Built-in Modules: pe & elf",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check pe.number_of_sections or pe.entropy if available via math module."
          }
        ]
      },
      {
        "title": "10. Math & Entropy Detection",
        "summary": "Spot packed or encrypted payloads using import \"math\".",
        "lessons": [
          {
            "title": "Math & Entropy Detection",
            "overview": "Spot packed or encrypted payloads using import \"math\".",
            "why": "Math & Entropy Detection is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Legitimate compressed installers (.zip/.png) also have high entropy—always combine with PE/string checks!",
            "steps": [
              "Start with the core goal: Spot packed or encrypted payloads using import \"math\".",
              "Study the standard syntax pattern (`import \"math\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Flags high-entropy packed/encrypted files (max entropy = 8.0).`).",
              "Avoid common pitfalls (Alerting solely on entropy >= 7.0 (huge false positives on compressed files!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import \"math\"",
            "examples": [
              {
                "title": "Math & Entropy Detection — Simple Example",
                "lang": "YARA Rules",
                "code": "import \"math\"\ncondition:\n  math.entropy(0, filesize) >= 7.2",
                "output": "Flags high-entropy packed/encrypted files (max entropy = 8.0).",
                "lineByLine": [
                  "Line 1 (`import \"math\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`condition:`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`math.entropy(0, filesize) >= 7.2`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Legitimate compressed installers (.zip/.png) also have high entropy—always combine with PE/string checks!"
                ]
              }
            ],
            "useCases": [
              "Applying Math & Entropy Detection in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Alerting solely on entropy >= 7.0 (huge false positives on compressed files!). Fix: Check entropy per PE section rather than whole file."
            ],
            "bestPractices": [
              "Check entropy per PE section rather than whole file."
            ],
            "recap": "Math & Entropy Detection lets you spot packed or encrypted payloads using import \"math\" in YARA Rules. Key rule to remember: Check entropy per PE section rather than whole file.",
            "practice": "Maximum Shannon entropy per byte?",
            "solution": "8.0"
          }
        ],
        "practicalTask": {
          "title": "Math & Entropy Detection Practice",
          "goal": "Experiment with Math & Entropy Detection in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Math & Entropy Detection behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import \"math\"\ncondition:\n  math.entropy(0, filesize) >= 7.2",
          "expected": "Flags high-entropy packed/encrypted files (max entropy = 8.0)."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Math & Entropy Detection), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check entropy per PE section rather than whole file.",
              "Alerting solely on entropy >= 7.0 (huge false positives on compressed files!).",
              "Skip testing edge cases and assume defaults handle Math & Entropy Detection",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check entropy per PE section rather than whole file."
          }
        ]
      },
      {
        "title": "11. Hash Module & Exact IOC Matching",
        "summary": "Match MD5/SHA256 hashes natively inside YARA.",
        "lessons": [
          {
            "title": "Hash Module & Exact IOC Matching",
            "overview": "Match MD5/SHA256 hashes natively inside YARA.",
            "why": "Hash Module & Exact IOC Matching is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Useful for pinning specific known samples alongside behavioral rules.",
            "steps": [
              "Start with the core goal: Match MD5/SHA256 hashes natively inside YARA.",
              "Study the standard syntax pattern (`import \"hash\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches exact empty-file SHA256 hash.`).",
              "Avoid common pitfalls (Relying only on hashes (1-byte recompile changes the hash completely!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import \"hash\"",
            "examples": [
              {
                "title": "Hash Module & Exact IOC Matching — Simple Example",
                "lang": "YARA Rules",
                "code": "import \"hash\"\ncondition:\n  hash.sha256(0, filesize) == \"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855\"",
                "output": "Matches exact empty-file SHA256 hash.",
                "lineByLine": [
                  "Line 1 (`import \"hash\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`condition:`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`hash.sha256(0, filesize) == \"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855\"`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Useful for pinning specific known samples alongside behavioral rules."
                ]
              }
            ],
            "useCases": [
              "Applying Hash Module & Exact IOC Matching in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Relying only on hashes (1-byte recompile changes the hash completely!). Fix: Pair behavioral string/hex rules with hash allowlists."
            ],
            "bestPractices": [
              "Pair behavioral string/hex rules with hash allowlists."
            ],
            "recap": "Hash Module & Exact IOC Matching lets you match md5/sha256 hashes natively inside yara in YARA Rules. Key rule to remember: Pair behavioral string/hex rules with hash allowlists.",
            "practice": "Module providing sha256/md5 in YARA?",
            "solution": "import \"hash\""
          }
        ],
        "practicalTask": {
          "title": "Hash Module & Exact IOC Matching Practice",
          "goal": "Experiment with Hash Module & Exact IOC Matching in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Hash Module & Exact IOC Matching behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import \"hash\"\ncondition:\n  hash.sha256(0, filesize) == \"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855\"",
          "expected": "Matches exact empty-file SHA256 hash."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Hash Module & Exact IOC Matching), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pair behavioral string/hex rules with hash allowlists.",
              "Relying only on hashes (1-byte recompile changes the hash completely!).",
              "Skip testing edge cases and assume defaults handle Hash Module & Exact IOC Matching",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pair behavioral string/hex rules with hash allowlists."
          }
        ]
      },
      {
        "title": "12. Private Rules & Rule Reuse",
        "summary": "Organize helper conditions with 'private rule' blocks.",
        "lessons": [
          {
            "title": "Private Rules & Rule Reuse",
            "overview": "Organize helper conditions with 'private rule' blocks.",
            "why": "Private Rules & Rule Reuse is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keeps large rulesets modular and readable.",
            "steps": [
              "Start with the core goal: Organize helper conditions with 'private rule' blocks.",
              "Study the standard syntax pattern (`private rule IsPE { condition: uint16(0) == 0x5A4D }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Reuses IsPE cleanly without emitting noisy 'IsPE' match alerts.`).",
              "Avoid common pitfalls (Duplicating complex header checks across 50 rules), then try the Practice Exercise below before moving on."
            ],
            "syntax": "private rule IsPE { condition: uint16(0) == 0x5A4D }",
            "examples": [
              {
                "title": "Private Rules & Rule Reuse — Simple Example",
                "lang": "YARA Rules",
                "code": "private rule IsPE { condition: uint16(0) == 0x5A4D }\nrule Demo { condition: IsPE and filesize < 1MB }",
                "output": "Reuses IsPE cleanly without emitting noisy 'IsPE' match alerts.",
                "lineByLine": [
                  "Line 1 (`private rule IsPE { condition: uint16(0) == 0x5A4D }`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`rule Demo { condition: IsPE and filesize < 1MB }`): Executes a core YARA Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Keeps large rulesets modular and readable."
                ]
              }
            ],
            "useCases": [
              "Applying Private Rules & Rule Reuse in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Duplicating complex header checks across 50 rules. Fix: Put shared file-type helpers in private rules."
            ],
            "bestPractices": [
              "Put shared file-type helpers in private rules."
            ],
            "recap": "Private Rules & Rule Reuse lets you organize helper conditions with 'private rule' blocks in YARA Rules. Key rule to remember: Put shared file-type helpers in private rules.",
            "practice": "Keyword hiding helper rule from match output?",
            "solution": "private rule"
          }
        ],
        "practicalTask": {
          "title": "Private Rules & Rule Reuse Practice",
          "goal": "Experiment with Private Rules & Rule Reuse in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Private Rules & Rule Reuse behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "private rule IsPE { condition: uint16(0) == 0x5A4D }\nrule Demo { condition: IsPE and filesize < 1MB }",
          "expected": "Reuses IsPE cleanly without emitting noisy 'IsPE' match alerts."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Private Rules & Rule Reuse), which practice should you follow to avoid common mistakes?",
            "options": [
              "Put shared file-type helpers in private rules.",
              "Duplicating complex header checks across 50 rules.",
              "Skip testing edge cases and assume defaults handle Private Rules & Rule Reuse",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Put shared file-type helpers in private rules."
          }
        ]
      },
      {
        "title": "13. Performance Optimization & Atom Selection",
        "summary": "Write fast 4+ byte literal atoms so YARA's Aho-Corasick engine flies.",
        "lessons": [
          {
            "title": "Performance Optimization & Atom Selection",
            "overview": "Write fast 4+ byte literal atoms so YARA's Aho-Corasick engine flies.",
            "why": "Performance Optimization & Atom Selection is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: YARA logs warnings when a string picks a weak short atom.",
            "steps": [
              "Start with the core goal: Write fast 4+ byte literal atoms so YARA's Aho-Corasick engine flies.",
              "Study the standard syntax pattern (`// Avoid short 2-byte strings like $a = \"ab\" or short hex { 00 01 }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Avoids excessive condition re-evaluations.`).",
              "Avoid common pitfalls (Using 2-character strings with wildcards), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Avoid short 2-byte strings like $a = \"ab\" or short hex { 00 01 }",
            "examples": [
              {
                "title": "Performance Optimization & Atom Selection — Simple Example",
                "lang": "YARA Rules",
                "code": "// Avoid short 2-byte strings like $a = \"ab\" or short hex { 00 01 }\n// Prefer 6+ unique literal bytes so YARA scans at GB/sec",
                "output": "Avoids excessive condition re-evaluations.",
                "lineByLine": [
                  "Line 1 (Comment): Avoid short 2-byte strings like $a = \"ab\" or short hex { 00 01 }",
                  "Line 2 (Comment): Prefer 6+ unique literal bytes so YARA scans at GB/sec",
                  "Key takeaway: YARA logs warnings when a string picks a weak short atom."
                ]
              }
            ],
            "useCases": [
              "Applying Performance Optimization & Atom Selection in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using 2-character strings with wildcards. Fix: Watch yara warnings for 'too many matches' or 'slowing down scanning'."
            ],
            "bestPractices": [
              "Watch yara warnings for 'too many matches' or 'slowing down scanning'."
            ],
            "recap": "Performance Optimization & Atom Selection lets you write fast 4+ byte literal atoms so yara's aho-corasick engine flies in YARA Rules. Key rule to remember: Watch yara warnings for 'too many matches' or 'slowing down scanning'.",
            "practice": "Why avoid 2-byte literal strings in YARA?",
            "solution": "They match everywhere in binary data and slow down scanning."
          }
        ],
        "practicalTask": {
          "title": "Performance Optimization & Atom Selection Practice",
          "goal": "Experiment with Performance Optimization & Atom Selection in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Performance Optimization & Atom Selection behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Avoid short 2-byte strings like $a = \"ab\" or short hex { 00 01 }\n// Prefer 6+ unique literal bytes so YARA scans at GB/sec",
          "expected": "Avoids excessive condition re-evaluations."
        },
        "quiz": [
          {
            "q": "In YARA Rules (Performance Optimization & Atom Selection), which practice should you follow to avoid common mistakes?",
            "options": [
              "Watch yara warnings for 'too many matches' or 'slowing down scanning'.",
              "Using 2-character strings with wildcards.",
              "Skip testing edge cases and assume defaults handle Performance Optimization & Atom Selection",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Watch yara warnings for 'too many matches' or 'slowing down scanning'."
          }
        ]
      },
      {
        "title": "14. False-Positive Testing & Corpus Validation",
        "summary": "Verify rules against benign OS/app corpora before production.",
        "lessons": [
          {
            "title": "False-Positive Testing & Corpus Validation",
            "overview": "Verify rules against benign OS/app corpora before production.",
            "why": "False-Positive Testing & Corpus Validation is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Document known benign caveats inside meta.",
            "steps": [
              "Start with the core goal: Verify rules against benign OS/app corpora before production.",
              "Study the standard syntax pattern (`// Test against benign corpus: yara -r rules.yar /usr/bin/`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Catches noisy rules before paging SOC analysts at 3 AM.`).",
              "Avoid common pitfalls (Deploying untested rules directly into EDR blocking mode), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Test against benign corpus: yara -r rules.yar /usr/bin/",
            "examples": [
              {
                "title": "False-Positive Testing & Corpus Validation — Simple Example",
                "lang": "YARA Rules",
                "code": "// Test against benign corpus: yara -r rules.yar /usr/bin/\n// Goal: 0 hits on benign files, 100% hits on target family",
                "output": "Catches noisy rules before paging SOC analysts at 3 AM.",
                "lineByLine": [
                  "Line 1 (Comment): Test against benign corpus: yara -r rules.yar /usr/bin/",
                  "Line 2 (Comment): Goal: 0 hits on benign files, 100% hits on target family",
                  "Key takeaway: Document known benign caveats inside meta."
                ]
              }
            ],
            "useCases": [
              "Applying False-Positive Testing & Corpus Validation in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Deploying untested rules directly into EDR blocking mode. Fix: Run CI checks against a cleanware test directory."
            ],
            "bestPractices": [
              "Run CI checks against a cleanware test directory."
            ],
            "recap": "False-Positive Testing & Corpus Validation lets you verify rules against benign os/app corpora before production in YARA Rules. Key rule to remember: Run CI checks against a cleanware test directory.",
            "practice": "First test step after writing any YARA rule?",
            "solution": "Scan a cleanware corpus to verify zero false positives."
          }
        ],
        "practicalTask": {
          "title": "False-Positive Testing & Corpus Validation Practice",
          "goal": "Experiment with False-Positive Testing & Corpus Validation in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how False-Positive Testing & Corpus Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Test against benign corpus: yara -r rules.yar /usr/bin/\n// Goal: 0 hits on benign files, 100% hits on target family",
          "expected": "Catches noisy rules before paging SOC analysts at 3 AM."
        },
        "quiz": [
          {
            "q": "In YARA Rules (False-Positive Testing & Corpus Validation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run CI checks against a cleanware test directory.",
              "Deploying untested rules directly into EDR blocking mode.",
              "Skip testing edge cases and assume defaults handle False-Positive Testing & Corpus Validation",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run CI checks against a cleanware test directory."
          }
        ]
      },
      {
        "title": "15. Automating Scans with yara-python",
        "summary": "Integrate YARA rules into Python triage pipelines.",
        "lessons": [
          {
            "title": "Automating Scans with yara-python",
            "overview": "Integrate YARA rules into Python triage pipelines.",
            "why": "Automating Scans with yara-python is an essential building block in YARA Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Pre-compiling rules once in memory makes scanning thousands of files instant.",
            "steps": [
              "Start with the core goal: Integrate YARA rules into Python triage pipelines.",
              "Study the standard syntax pattern (`# import yara`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Use yara-python with timeout=10 for automated pipelines`).",
              "Avoid common pitfalls (Recompiling .yar files inside a per-file loop), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# import yara",
            "examples": [
              {
                "title": "Automating Scans with yara-python — Simple Example",
                "lang": "YARA Rules",
                "code": "# import yara\n# rules = yara.compile(filepath='rules.yar')\n# matches = rules.match('sample.bin')\nprint('Use yara-python with timeout=10 for automated pipelines')",
                "output": "Use yara-python with timeout=10 for automated pipelines",
                "lineByLine": [
                  "Line 1 (Comment): import yara",
                  "Line 2 (Comment): rules = yara.compile(filepath='rules.yar')",
                  "Line 3 (Comment): matches = rules.match('sample.bin')",
                  "Line 4 (`print('Use yara-python with timeout=10 for automated pipelines')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Pre-compiling rules once in memory makes scanning thousands of files instant."
                ]
              }
            ],
            "useCases": [
              "Applying Automating Scans with yara-python in day-to-day YARA Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Recompiling .yar files inside a per-file loop. Fix: Pass timeout= to rules.match() so pathological files never hang workers."
            ],
            "bestPractices": [
              "Pass timeout= to rules.match() so pathological files never hang workers."
            ],
            "recap": "Automating Scans with yara-python lets you integrate yara rules into python triage pipelines in YARA Rules. Key rule to remember: Pass timeout= to rules.match() so pathological files never hang workers.",
            "practice": "Python binding package for YARA?",
            "solution": "yara-python"
          }
        ],
        "practicalTask": {
          "title": "Automating Scans with yara-python Practice",
          "goal": "Experiment with Automating Scans with yara-python in YARA Rules.",
          "steps": [
            "Read the lesson overview and trace how Automating Scans with yara-python behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# import yara\n# rules = yara.compile(filepath='rules.yar')\n# matches = rules.match('sample.bin')\nprint('Use yara-python with timeout=10 for automated pipelines')",
          "expected": "Use yara-python with timeout=10 for automated pipelines"
        },
        "quiz": [
          {
            "q": "In YARA Rules (Automating Scans with yara-python), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pass timeout= to rules.match() so pathological files never hang workers.",
              "Recompiling .yar files inside a per-file loop.",
              "Skip testing edge cases and assume defaults handle Automating Scans with yara-python",
              "Copy code blindly without checking YARA Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pass timeout= to rules.match() so pathological files never hang workers."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Suspicious Script YARA Rule Pack",
        "difficulty": "Intermediate",
        "description": "Author 3 YARA rules detecting obfuscated shell/PowerShell patterns and validate zero false positives against benign scripts.",
        "skills": [
          "YARA",
          "Hex/Regex Strings",
          "False-Positive Testing"
        ],
        "requirements": [
          "Complete meta blocks.",
          "filesize constraints."
        ],
        "setup": "yara CLI tool.",
        "plan": [
          "Create test benign & synthetic samples.",
          "Author rules.",
          "Run yara -r rules.yar samples/."
        ],
        "starterCode": "condition: filesize < 1MB and 2 of ($ind*)",
        "explanation": "Wildcard string sets ($ind*) make '2 of ($ind*)' thresholds clean.",
        "expectedResult": "Tested, low-noise YARA ruleset.",
        "extensions": [
          "Integrate with yara-python scanner."
        ]
      }
    ]
  },
  "sigma": {
    "id": "sigma",
    "title": "Sigma Rules",
    "category": "Cybersecurity",
    "difficulty": "Intermediate",
    "intro": "Sigma is the open, vendor-neutral YAML format for writing SIEM log detection rules convertible into Splunk, Elastic, Sentinel KQL, and more.",
    "prerequisites": [
      "YAML basics and Windows/Linux log familiarity"
    ],
    "outcomes": [
      "Structure Sigma logsource, detection selection, and condition blocks",
      "Use modifiers like |contains, |endswith, and |startswith",
      "Filter out benign admin noise with filter_* exclusions"
    ],
    "modules": [
      {
        "title": "1. What is Sigma & SIEM Portability",
        "summary": "Write vendor-neutral log detection rules once, convert anywhere.",
        "lessons": [
          {
            "title": "What is Sigma & SIEM Portability",
            "overview": "Write vendor-neutral log detection rules once, convert anywhere.",
            "why": "What is Sigma & SIEM Portability is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Sigma is the open community standard for threat detection rules.",
            "steps": [
              "Start with the core goal: Write vendor-neutral log detection rules once, convert anywhere.",
              "Study the standard syntax pattern (`# Sigma YAML -> Splunk SPL | Elastic KQL | Microsoft Sentinel KQL`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Eliminates rewriting detections per SIEM tool`).",
              "Avoid common pitfalls (Locking detection knowledge inside proprietary SIEM syntax), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Sigma YAML -> Splunk SPL | Elastic KQL | Microsoft Sentinel KQL",
            "examples": [
              {
                "title": "What is Sigma & SIEM Portability — Simple Example",
                "lang": "Sigma Rules",
                "code": "# Sigma YAML -> Splunk SPL | Elastic KQL | Microsoft Sentinel KQL\n# Write once, detect across any SIEM!",
                "output": "Eliminates rewriting detections per SIEM tool",
                "lineByLine": [
                  "Line 1 (Comment): Sigma YAML -> Splunk SPL | Elastic KQL | Microsoft Sentinel KQL",
                  "Line 2 (Comment): Write once, detect across any SIEM!",
                  "Key takeaway: Sigma is the open community standard for threat detection rules."
                ]
              }
            ],
            "useCases": [
              "Applying What is Sigma & SIEM Portability in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Locking detection knowledge inside proprietary SIEM syntax. Fix: Check SigmaHQ repository for thousands of peer-reviewed examples."
            ],
            "bestPractices": [
              "Check SigmaHQ repository for thousands of peer-reviewed examples."
            ],
            "recap": "What is Sigma & SIEM Portability lets you write vendor-neutral log detection rules once, convert anywhere in Sigma Rules. Key rule to remember: Check SigmaHQ repository for thousands of peer-reviewed examples.",
            "practice": "Main file format used by Sigma rules?",
            "solution": "YAML"
          }
        ],
        "practicalTask": {
          "title": "What is Sigma & SIEM Portability Practice",
          "goal": "Experiment with What is Sigma & SIEM Portability in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how What is Sigma & SIEM Portability behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Sigma YAML -> Splunk SPL | Elastic KQL | Microsoft Sentinel KQL\n# Write once, detect across any SIEM!",
          "expected": "Eliminates rewriting detections per SIEM tool"
        },
        "quiz": [
          {
            "q": "In Sigma Rules (What is Sigma & SIEM Portability), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check SigmaHQ repository for thousands of peer-reviewed examples.",
              "Locking detection knowledge inside proprietary SIEM syntax.",
              "Skip testing edge cases and assume defaults handle What is Sigma & SIEM Portability",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check SigmaHQ repository for thousands of peer-reviewed examples."
          }
        ]
      },
      {
        "title": "2. Sigma Rule Anatomy (metadata & logsource)",
        "summary": "Structure title, id, status, logsource, and level fields.",
        "lessons": [
          {
            "title": "logsource, selection & condition: selection and not filter",
            "overview": "Sigma separates WHAT log source to inspect (process_creation on Windows) from the field conditions and noise exclusions.",
            "why": "Teams avoid rewriting detections from scratch when migrating SIEM vendors.",
            "steps": [
              "Set title, id (UUID), status, logsource.",
              "Define detection selection_* maps and filter_* exclusions.",
              "Combine with condition: selection and not filter."
            ],
            "syntax": "detection:\n  selection:\n    Image|endswith: '\\whoami.exe'\n  condition: selection",
            "examples": [
              {
                "title": "Sigma Rule: Suspicious Certutil Download",
                "lang": "YAML (Sigma)",
                "code": "title: Certutil File Download Attempt\nid: 7a1b2c3d-1111-4444-8888-abcdef123456\nstatus: test\nlogsource:\n    category: process_creation\n    product: windows\ndetection:\n    selection:\n        Image|endswith: '\\certutil.exe'\n        CommandLine|contains:\n            - '-urlcache'\n            - '-split'\n    condition: selection\nlevel: high",
                "output": "Triggers a high-severity alert whenever certutil.exe runs with -urlcache or -split.",
                "lineByLine": [
                  "|endswith matches binary path regardless of drive letter.",
                  "List values under CommandLine|contains act as logical OR."
                ]
              }
            ],
            "useCases": [
              "SIEM detection engineering",
              "MITRE ATT&CK coverage",
              "SOC alert tuning"
            ],
            "commonErrors": [
              "Forgetting filter exclusions, flooding SOC analysts with false-positive alerts. Fix: Tag MITRE ATT&CK techniques (tags: attack.t1105) and document falsepositives."
            ],
            "bestPractices": [
              "Tag MITRE ATT&CK techniques (tags: attack.t1105) and document falsepositives."
            ],
            "recap": "Sigma YAML expresses portable SIEM detections with selection and filter blocks.",
            "practice": "How do you exclude a known admin user 'svc_backup' in a Sigma condition?",
            "solution": "Add filter_admin: { User: 'svc_backup' } and set condition: selection and not filter_admin."
          }
        ],
        "practicalTask": {
          "title": "Sigma Rule Anatomy (metadata & logsource) Mini-Task",
          "goal": "Practice Sigma Rule Anatomy (metadata & logsource) in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how logsource, selection & condition: selection and not filter behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "title: Certutil File Download Attempt\nid: 7a1b2c3d-1111-4444-8888-abcdef123456\nstatus: test\nlogsource:\n    category: process_creation\n    product: windows\ndetection:\n    selection:\n        Image|endswith: '\\certutil.exe'\n        CommandLine|contains:\n            - '-urlcache'\n            - '-split'\n    condition: selection\nlevel: high",
          "expected": "Triggers a high-severity alert whenever certutil.exe runs with -urlcache or -split."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Sigma Rule Anatomy (metadata & logsource)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Tag MITRE ATT&CK techniques (tags: attack.t1105) and document falsepositives.",
              "Forgetting filter exclusions, flooding SOC analysts with false-positive alerts.",
              "Skip testing edge cases and assume defaults handle Sigma Rule Anatomy (metadata & logsource)",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Tag MITRE ATT&CK techniques (tags: attack.t1105) and document falsepositives."
          }
        ]
      },
      {
        "title": "3. Logsource Categories & Products",
        "summary": "Target process_creation, network_connection, dns_query, or webserver logs.",
        "lessons": [
          {
            "title": "Logsource Categories & Products",
            "overview": "Target process_creation, network_connection, dns_query, or webserver logs.",
            "why": "Logsource Categories & Products is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Correct logsource ensures converters map fields to the right SIEM index.",
            "steps": [
              "Start with the core goal: Target process_creation, network_connection, dns_query, or webserver logs.",
              "Study the standard syntax pattern (`logsource:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Maps cleanly to Sysmon Event ID 1 or Defender DeviceProcessEvents.`).",
              "Avoid common pitfalls (Inventing non-standard logsource category names), then try the Practice Exercise below before moving on."
            ],
            "syntax": "logsource:",
            "examples": [
              {
                "title": "Logsource Categories & Products — Simple Example",
                "lang": "Sigma Rules",
                "code": "logsource:\n  category: process_creation\n  product: windows",
                "output": "Maps cleanly to Sysmon Event ID 1 or Defender DeviceProcessEvents.",
                "lineByLine": [
                  "Line 1 (`logsource:`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`category: process_creation`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`product: windows`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Correct logsource ensures converters map fields to the right SIEM index."
                ]
              }
            ],
            "useCases": [
              "Applying Logsource Categories & Products in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Inventing non-standard logsource category names. Fix: Follow official Sigma taxonomy for field and logsource names."
            ],
            "bestPractices": [
              "Follow official Sigma taxonomy for field and logsource names."
            ],
            "recap": "Logsource Categories & Products lets you target process_creation, network_connection, dns_query, or webserver logs in Sigma Rules. Key rule to remember: Follow official Sigma taxonomy for field and logsource names.",
            "practice": "Logsource category for new process launches?",
            "solution": "process_creation"
          }
        ],
        "practicalTask": {
          "title": "Logsource Categories & Products Practice",
          "goal": "Experiment with Logsource Categories & Products in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Logsource Categories & Products behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "logsource:\n  category: process_creation\n  product: windows",
          "expected": "Maps cleanly to Sysmon Event ID 1 or Defender DeviceProcessEvents."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Logsource Categories & Products), which practice should you follow to avoid common mistakes?",
            "options": [
              "Follow official Sigma taxonomy for field and logsource names.",
              "Inventing non-standard logsource category names.",
              "Skip testing edge cases and assume defaults handle Logsource Categories & Products",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Follow official Sigma taxonomy for field and logsource names."
          }
        ]
      },
      {
        "title": "4. Selection Blocks & Field Lists",
        "summary": "Combine AND (different fields) and OR (lists under one field).",
        "lessons": [
          {
            "title": "Selection Blocks & Field Lists",
            "overview": "Combine AND (different fields) and OR (lists under one field).",
            "why": "Selection Blocks & Field Lists is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keys within a selection map are ANDed; list items under a key are ORed.",
            "steps": [
              "Start with the core goal: Combine AND (different fields) and OR (lists under one field).",
              "Study the standard syntax pattern (`detection:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches cmd.exe launched with either /c or /k.`).",
              "Avoid common pitfalls (Thinking a list under one key requires ALL items to match), then try the Practice Exercise below before moving on."
            ],
            "syntax": "detection:",
            "examples": [
              {
                "title": "Selection Blocks & Field Lists — Simple Example",
                "lang": "Sigma Rules",
                "code": "detection:\n  selection:\n    Image|endswith: '\\cmd.exe'\n    CommandLine|contains: ['/c ', '/k ']\n  condition: selection",
                "output": "Matches cmd.exe launched with either /c or /k.",
                "lineByLine": [
                  "Line 1 (`detection:`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`selection:`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`Image|endswith: '\\cmd.exe'`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`CommandLine|contains: ['/c ', '/k ']`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`condition: selection`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Keys within a selection map are ANDed; list items under a key are ORed."
                ]
              }
            ],
            "useCases": [
              "Applying Selection Blocks & Field Lists in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Thinking a list under one key requires ALL items to match. Fix: Keep selections readable by naming them selection_img, selection_cli."
            ],
            "bestPractices": [
              "Keep selections readable by naming them selection_img, selection_cli."
            ],
            "recap": "Selection Blocks & Field Lists lets you combine and (different fields) and or (lists under one field) in Sigma Rules. Key rule to remember: Keep selections readable by naming them selection_img, selection_cli.",
            "practice": "Boolean logic among multiple keys in one selection map?",
            "solution": "AND"
          }
        ],
        "practicalTask": {
          "title": "Selection Blocks & Field Lists Practice",
          "goal": "Experiment with Selection Blocks & Field Lists in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Selection Blocks & Field Lists behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "detection:\n  selection:\n    Image|endswith: '\\cmd.exe'\n    CommandLine|contains: ['/c ', '/k ']\n  condition: selection",
          "expected": "Matches cmd.exe launched with either /c or /k."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Selection Blocks & Field Lists), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep selections readable by naming them selection_img, selection_cli.",
              "Thinking a list under one key requires ALL items to match.",
              "Skip testing edge cases and assume defaults handle Selection Blocks & Field Lists",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep selections readable by naming them selection_img, selection_cli."
          }
        ]
      },
      {
        "title": "5. Value Modifiers (|contains, |startswith, |endswith, |all)",
        "summary": "Control exact substring, prefix, suffix, and ALL-match behavior.",
        "lessons": [
          {
            "title": "Value Modifiers (|contains, |startswith, |endswith, |all)",
            "overview": "Control exact substring, prefix, suffix, and ALL-match behavior.",
            "why": "Value Modifiers (|contains, |startswith, |endswith, |all) is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Combining |contains|all catches multi-flag commands in any flag order!",
            "steps": [
              "Start with the core goal: Control exact substring, prefix, suffix, and ALL-match behavior.",
              "Study the standard syntax pattern (`CommandLine|contains|all:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches only when CommandLine contains BOTH strings.`).",
              "Avoid common pitfalls (Using |contains without |all when you needed all flags present), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CommandLine|contains|all:",
            "examples": [
              {
                "title": "Value Modifiers (|contains, |startswith, |endswith, |all) — Simple Example",
                "lang": "Sigma Rules",
                "code": "CommandLine|contains|all:\n  - 'Invoke-WebRequest'\n  - '-OutFile'",
                "output": "Matches only when CommandLine contains BOTH strings.",
                "lineByLine": [
                  "Line 1 (`CommandLine|contains|all:`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`- 'Invoke-WebRequest'`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`- '-OutFile'`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Combining |contains|all catches multi-flag commands in any flag order!"
                ]
              }
            ],
            "useCases": [
              "Applying Value Modifiers (|contains, |startswith, |endswith, |all) in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using |contains without |all when you needed all flags present. Fix: Use |endswith for Windows binary paths regardless of install drive."
            ],
            "bestPractices": [
              "Use |endswith for Windows binary paths regardless of install drive."
            ],
            "recap": "Value Modifiers (|contains, |startswith, |endswith, |all) lets you control exact substring, prefix, suffix, and all-match behavior in Sigma Rules. Key rule to remember: Use |endswith for Windows binary paths regardless of install drive.",
            "practice": "Modifier requiring every list value to match?",
            "solution": "|all"
          }
        ],
        "practicalTask": {
          "title": "Value Modifiers (|contains, |startswith, |endswith, |all) Practice",
          "goal": "Experiment with Value Modifiers (|contains, |startswith, |endswith, |all) in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Value Modifiers (|contains, |startswith, |endswith, |all) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "CommandLine|contains|all:\n  - 'Invoke-WebRequest'\n  - '-OutFile'",
          "expected": "Matches only when CommandLine contains BOTH strings."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Value Modifiers (|contains, |startswith, |endswith, |all)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use |endswith for Windows binary paths regardless of install drive.",
              "Using |contains without |all when you needed all flags present.",
              "Skip testing edge cases and assume defaults handle Value Modifiers (|contains, |startswith, |endswith, |all)",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use |endswith for Windows binary paths regardless of install drive."
          }
        ]
      },
      {
        "title": "6. Regex (|re) & Base64 Modifiers",
        "summary": "Match complex patterns or Base64-encoded payloads cleanly.",
        "lessons": [
          {
            "title": "Regex (|re) & Base64 Modifiers",
            "overview": "Match complex patterns or Base64-encoded payloads cleanly.",
            "why": "Regex (|re) & Base64 Modifiers is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Attackers hide flags inside -EncodedCommand Base64 strings.",
            "steps": [
              "Start with the core goal: Match complex patterns or Base64-encoded payloads cleanly.",
              "Study the standard syntax pattern (`CommandLine|base64offset|contains: 'IEX'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Automatically generates the 3 shifted Base64 variants of 'IEX'!`).",
              "Avoid common pitfalls (Using slow |re regexes when simple |contains or |endswith works), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CommandLine|base64offset|contains: 'IEX'",
            "examples": [
              {
                "title": "Regex (|re) & Base64 Modifiers — Simple Example",
                "lang": "Sigma Rules",
                "code": "CommandLine|base64offset|contains: 'IEX'",
                "output": "Automatically generates the 3 shifted Base64 variants of 'IEX'!",
                "lineByLine": [
                  "Line 1 (`CommandLine|base64offset|contains: 'IEX'`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Attackers hide flags inside -EncodedCommand Base64 strings."
                ]
              }
            ],
            "useCases": [
              "Applying Regex (|re) & Base64 Modifiers in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using slow |re regexes when simple |contains or |endswith works. Fix: Keep regex modifiers simple without catastrophic backtracking."
            ],
            "bestPractices": [
              "Keep regex modifiers simple without catastrophic backtracking."
            ],
            "recap": "Regex (|re) & Base64 Modifiers lets you match complex patterns or base64-encoded payloads cleanly in Sigma Rules. Key rule to remember: Keep regex modifiers simple without catastrophic backtracking.",
            "practice": "Sigma modifier matching 3 Base64 byte offsets automatically?",
            "solution": "|base64offset"
          }
        ],
        "practicalTask": {
          "title": "Regex (|re) & Base64 Modifiers Practice",
          "goal": "Experiment with Regex (|re) & Base64 Modifiers in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Regex (|re) & Base64 Modifiers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "CommandLine|base64offset|contains: 'IEX'",
          "expected": "Automatically generates the 3 shifted Base64 variants of 'IEX'!"
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Regex (|re) & Base64 Modifiers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep regex modifiers simple without catastrophic backtracking.",
              "Using slow |re regexes when simple |contains or |endswith works.",
              "Skip testing edge cases and assume defaults handle Regex (|re) & Base64 Modifiers",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep regex modifiers simple without catastrophic backtracking."
          }
        ]
      },
      {
        "title": "7. Conditions & Exclusions (and not filter)",
        "summary": "Suppress known benign admin tools cleanly without losing visibility.",
        "lessons": [
          {
            "title": "Conditions & Exclusions (and not filter)",
            "overview": "Suppress known benign admin tools cleanly without losing visibility.",
            "why": "Conditions & Exclusions (and not filter) is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Clean tuning keeps SOC alert fatigue low.",
            "steps": [
              "Start with the core goal: Suppress known benign admin tools cleanly without losing visibility.",
              "Study the standard syntax pattern (`condition: selection and not 1 of filter_*`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Triggers only when selection matches and no exclusion filter matches.`).",
              "Avoid common pitfalls (Excluding an entire process name globally (filter specific parent+user pairs!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "condition: selection and not 1 of filter_*",
            "examples": [
              {
                "title": "Conditions & Exclusions (and not filter) — Simple Example",
                "lang": "Sigma Rules",
                "code": "condition: selection and not 1 of filter_*",
                "output": "Triggers only when selection matches and no exclusion filter matches.",
                "lineByLine": [
                  "Line 1 (`condition: selection and not 1 of filter_*`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Clean tuning keeps SOC alert fatigue low."
                ]
              }
            ],
            "useCases": [
              "Applying Conditions & Exclusions (and not filter) in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Excluding an entire process name globally (filter specific parent+user pairs!). Fix: Narrow filters as tightly as possible (Image + ParentImage + User)."
            ],
            "bestPractices": [
              "Narrow filters as tightly as possible (Image + ParentImage + User)."
            ],
            "recap": "Conditions & Exclusions (and not filter) lets you suppress known benign admin tools cleanly without losing visibility in Sigma Rules. Key rule to remember: Narrow filters as tightly as possible (Image + ParentImage + User).",
            "practice": "Condition combining selection while excluding filter_admin?",
            "solution": "selection and not filter_admin"
          }
        ],
        "practicalTask": {
          "title": "Conditions & Exclusions (and not filter) Practice",
          "goal": "Experiment with Conditions & Exclusions (and not filter) in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Conditions & Exclusions (and not filter) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "condition: selection and not 1 of filter_*",
          "expected": "Triggers only when selection matches and no exclusion filter matches."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Conditions & Exclusions (and not filter)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Narrow filters as tightly as possible (Image + ParentImage + User).",
              "Excluding an entire process name globally (filter specific parent+user pairs!).",
              "Skip testing edge cases and assume defaults handle Conditions & Exclusions (and not filter)",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Narrow filters as tightly as possible (Image + ParentImage + User)."
          }
        ]
      },
      {
        "title": "8. Wildcard Quantifiers (1 of / all of)",
        "summary": "Scale multi-selection conditions cleanly.",
        "lessons": [
          {
            "title": "Wildcard Quantifiers (1 of / all of)",
            "overview": "Scale multi-selection conditions cleanly.",
            "why": "Wildcard Quantifiers (1 of / all of) is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Clean naming makes 10-part detections readable at a glance.",
            "steps": [
              "Start with the core goal: Scale multi-selection conditions cleanly.",
              "Study the standard syntax pattern (`condition: selection_base and 1 of selection_flag_*`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches base selection plus any flagged variant.`).",
              "Avoid common pitfalls (Using '1 of them' when 'filter_*' rules also exist in detection! (always scope to selection_*!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "condition: selection_base and 1 of selection_flag_*",
            "examples": [
              {
                "title": "Wildcard Quantifiers (1 of / all of) — Simple Example",
                "lang": "Sigma Rules",
                "code": "condition: selection_base and 1 of selection_flag_*",
                "output": "Matches base selection plus any flagged variant.",
                "lineByLine": [
                  "Line 1 (`condition: selection_base and 1 of selection_flag_*`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Clean naming makes 10-part detections readable at a glance."
                ]
              }
            ],
            "useCases": [
              "Applying Wildcard Quantifiers (1 of / all of) in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using '1 of them' when 'filter_*' rules also exist in detection! (always scope to selection_*!). Fix: Never write 'all of them' if filters live in detection:!"
            ],
            "bestPractices": [
              "Never write 'all of them' if filters live in detection:!"
            ],
            "recap": "Wildcard Quantifiers (1 of / all of) lets you scale multi-selection conditions cleanly in Sigma Rules. Key rule to remember: Never write 'all of them' if filters live in detection:!",
            "practice": "Why avoid '1 of them' when filter_* blocks exist?",
            "solution": "'them' includes filters too; use '1 of selection_*'."
          }
        ],
        "practicalTask": {
          "title": "Wildcard Quantifiers (1 of / all of) Practice",
          "goal": "Experiment with Wildcard Quantifiers (1 of / all of) in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Wildcard Quantifiers (1 of / all of) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "condition: selection_base and 1 of selection_flag_*",
          "expected": "Matches base selection plus any flagged variant."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Wildcard Quantifiers (1 of / all of)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never write 'all of them' if filters live in detection:!",
              "Using '1 of them' when 'filter_*' rules also exist in detection! (always scope to selection_*!).",
              "Skip testing edge cases and assume defaults handle Wildcard Quantifiers (1 of / all of)",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never write 'all of them' if filters live in detection:!"
          }
        ]
      },
      {
        "title": "9. Timeframes & Aggregation (count / near)",
        "summary": "Detect brute-force bursts or multi-event sequences.",
        "lessons": [
          {
            "title": "Timeframes & Aggregation (count / near)",
            "overview": "Detect brute-force bursts or multi-event sequences.",
            "why": "Timeframes & Aggregation (count / near) is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Catches password spraying rather than 1 stray typo.",
            "steps": [
              "Start with the core goal: Detect brute-force bursts or multi-event sequences.",
              "Study the standard syntax pattern (`condition: selection | count(User) by SourceIp > 10`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Alerts when 10+ distinct users fail login from one IP within 5 minutes.`).",
              "Avoid common pitfalls (Setting unrealistic timeframes or forgetting 'by' grouping fields), then try the Practice Exercise below before moving on."
            ],
            "syntax": "condition: selection | count(User) by SourceIp > 10",
            "examples": [
              {
                "title": "Timeframes & Aggregation (count / near) — Simple Example",
                "lang": "Sigma Rules",
                "code": "condition: selection | count(User) by SourceIp > 10\ntimeframe: 5m",
                "output": "Alerts when 10+ distinct users fail login from one IP within 5 minutes.",
                "lineByLine": [
                  "Line 1 (`condition: selection | count(User) by SourceIp > 10`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`timeframe: 5m`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Catches password spraying rather than 1 stray typo."
                ]
              }
            ],
            "useCases": [
              "Applying Timeframes & Aggregation (count / near) in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Setting unrealistic timeframes or forgetting 'by' grouping fields. Fix: Check whether your target SIEM converter supports Sigma correlations."
            ],
            "bestPractices": [
              "Check whether your target SIEM converter supports Sigma correlations."
            ],
            "recap": "Timeframes & Aggregation (count / near) lets you detect brute-force bursts or multi-event sequences in Sigma Rules. Key rule to remember: Check whether your target SIEM converter supports Sigma correlations.",
            "practice": "Keyword specifying the sliding window duration?",
            "solution": "timeframe"
          }
        ],
        "practicalTask": {
          "title": "Timeframes & Aggregation (count / near) Practice",
          "goal": "Experiment with Timeframes & Aggregation (count / near) in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Timeframes & Aggregation (count / near) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "condition: selection | count(User) by SourceIp > 10\ntimeframe: 5m",
          "expected": "Alerts when 10+ distinct users fail login from one IP within 5 minutes."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Timeframes & Aggregation (count / near)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check whether your target SIEM converter supports Sigma correlations.",
              "Setting unrealistic timeframes or forgetting 'by' grouping fields.",
              "Skip testing edge cases and assume defaults handle Timeframes & Aggregation (count / near)",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check whether your target SIEM converter supports Sigma correlations."
          }
        ]
      },
      {
        "title": "10. Mapping MITRE ATT&CK Tags",
        "summary": "Tag techniques cleanly for coverage gap tracking.",
        "lessons": [
          {
            "title": "Mapping MITRE ATT&CK Tags",
            "overview": "Tag techniques cleanly for coverage gap tracking.",
            "why": "Mapping MITRE ATT&CK Tags is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Helps security teams measure coverage across tactics.",
            "steps": [
              "Start with the core goal: Tag techniques cleanly for coverage gap tracking.",
              "Study the standard syntax pattern (`tags:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Maps rule to Execution -> PowerShell in ATT&CK Navigator.`).",
              "Avoid common pitfalls (Tagging inaccurate T-codes without checking attack.mitre.org), then try the Practice Exercise below before moving on."
            ],
            "syntax": "tags:",
            "examples": [
              {
                "title": "Mapping MITRE ATT&CK Tags — Simple Example",
                "lang": "Sigma Rules",
                "code": "tags:\n  - attack.execution\n  - attack.t1059.001",
                "output": "Maps rule to Execution -> PowerShell in ATT&CK Navigator.",
                "lineByLine": [
                  "Line 1 (`tags:`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`- attack.execution`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`- attack.t1059.001`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Helps security teams measure coverage across tactics."
                ]
              }
            ],
            "useCases": [
              "Applying Mapping MITRE ATT&CK Tags in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Tagging inaccurate T-codes without checking attack.mitre.org. Fix: Always lowercase tag strings in Sigma YAML."
            ],
            "bestPractices": [
              "Always lowercase tag strings in Sigma YAML."
            ],
            "recap": "Mapping MITRE ATT&CK Tags lets you tag techniques cleanly for coverage gap tracking in Sigma Rules. Key rule to remember: Always lowercase tag strings in Sigma YAML.",
            "practice": "Prefix for MITRE ATT&CK tags in Sigma?",
            "solution": "attack."
          }
        ],
        "practicalTask": {
          "title": "Mapping MITRE ATT&CK Tags Practice",
          "goal": "Experiment with Mapping MITRE ATT&CK Tags in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Mapping MITRE ATT&CK Tags behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "tags:\n  - attack.execution\n  - attack.t1059.001",
          "expected": "Maps rule to Execution -> PowerShell in ATT&CK Navigator."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Mapping MITRE ATT&CK Tags), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always lowercase tag strings in Sigma YAML.",
              "Tagging inaccurate T-codes without checking attack.mitre.org.",
              "Skip testing edge cases and assume defaults handle Mapping MITRE ATT&CK Tags",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always lowercase tag strings in Sigma YAML."
          }
        ]
      },
      {
        "title": "11. Severity Levels & Status Lifecycle",
        "summary": "Classify informational, low, medium, high, and critical alerts.",
        "lessons": [
          {
            "title": "Severity Levels & Status Lifecycle",
            "overview": "Classify informational, low, medium, high, and critical alerts.",
            "why": "Severity Levels & Status Lifecycle is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: New rules start in experimental/test before graduating to stable.",
            "steps": [
              "Start with the core goal: Classify informational, low, medium, high, and critical alerts.",
              "Study the standard syntax pattern (`status: test`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Indicates rule is in testing phase with high alert priority.`).",
              "Avoid common pitfalls (Marking every single informational log rule as 'critical'), then try the Practice Exercise below before moving on."
            ],
            "syntax": "status: test",
            "examples": [
              {
                "title": "Severity Levels & Status Lifecycle — Simple Example",
                "lang": "Sigma Rules",
                "code": "status: test\nlevel: high",
                "output": "Indicates rule is in testing phase with high alert priority.",
                "lineByLine": [
                  "Line 1 (`status: test`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`level: high`): Executes a core Sigma Rules step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: New rules start in experimental/test before graduating to stable."
                ]
              }
            ],
            "useCases": [
              "Applying Severity Levels & Status Lifecycle in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Marking every single informational log rule as 'critical'. Fix: Document clear falsepositives and references URLs."
            ],
            "bestPractices": [
              "Document clear falsepositives and references URLs."
            ],
            "recap": "Severity Levels & Status Lifecycle lets you classify informational, low, medium, high, and critical alerts in Sigma Rules. Key rule to remember: Document clear falsepositives and references URLs.",
            "practice": "Initial status for newly written unverified rules?",
            "solution": "experimental / test"
          }
        ],
        "practicalTask": {
          "title": "Severity Levels & Status Lifecycle Practice",
          "goal": "Experiment with Severity Levels & Status Lifecycle in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Severity Levels & Status Lifecycle behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "status: test\nlevel: high",
          "expected": "Indicates rule is in testing phase with high alert priority."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Severity Levels & Status Lifecycle), which practice should you follow to avoid common mistakes?",
            "options": [
              "Document clear falsepositives and references URLs.",
              "Marking every single informational log rule as 'critical'.",
              "Skip testing edge cases and assume defaults handle Severity Levels & Status Lifecycle",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Document clear falsepositives and references URLs."
          }
        ]
      },
      {
        "title": "12. Converting Rules with sigma-cli & pySigma",
        "summary": "Translate Sigma YAML into Splunk, Elastic, or Sentinel KQL.",
        "lessons": [
          {
            "title": "Converting Rules with sigma-cli & pySigma",
            "overview": "Translate Sigma YAML into Splunk, Elastic, or Sentinel KQL.",
            "why": "Converting Rules with sigma-cli & pySigma is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Pipelines (-p) translate generic Image/CommandLine to vendor column names.",
            "steps": [
              "Start with the core goal: Translate Sigma YAML into Splunk, Elastic, or Sentinel KQL.",
              "Study the standard syntax pattern (`# sigma convert -t splunk -p sysmon rule.yml`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Outputs ready-to-run SIEM query using target field mappings.`).",
              "Avoid common pitfalls (Converting without specifying the right target pipeline (-p)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# sigma convert -t splunk -p sysmon rule.yml",
            "examples": [
              {
                "title": "Converting Rules with sigma-cli & pySigma — Simple Example",
                "lang": "Sigma Rules",
                "code": "# sigma convert -t splunk -p sysmon rule.yml\n# sigma convert -t kusto -p microsoft_xdr rule.yml",
                "output": "Outputs ready-to-run SIEM query using target field mappings.",
                "lineByLine": [
                  "Line 1 (Comment): sigma convert -t splunk -p sysmon rule.yml",
                  "Line 2 (Comment): sigma convert -t kusto -p microsoft_xdr rule.yml",
                  "Key takeaway: Pipelines (-p) translate generic Image/CommandLine to vendor column names."
                ]
              }
            ],
            "useCases": [
              "Applying Converting Rules with sigma-cli & pySigma in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Converting without specifying the right target pipeline (-p). Fix: Automate sigma check + sigma convert in CI."
            ],
            "bestPractices": [
              "Automate sigma check + sigma convert in CI."
            ],
            "recap": "Converting Rules with sigma-cli & pySigma lets you translate sigma yaml into splunk, elastic, or sentinel kql in Sigma Rules. Key rule to remember: Automate sigma check + sigma convert in CI.",
            "practice": "CLI tool converting Sigma rules to target SIEM queries?",
            "solution": "sigma-cli (sigma convert)"
          }
        ],
        "practicalTask": {
          "title": "Converting Rules with sigma-cli & pySigma Practice",
          "goal": "Experiment with Converting Rules with sigma-cli & pySigma in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Converting Rules with sigma-cli & pySigma behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# sigma convert -t splunk -p sysmon rule.yml\n# sigma convert -t kusto -p microsoft_xdr rule.yml",
          "expected": "Outputs ready-to-run SIEM query using target field mappings."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Converting Rules with sigma-cli & pySigma), which practice should you follow to avoid common mistakes?",
            "options": [
              "Automate sigma check + sigma convert in CI.",
              "Converting without specifying the right target pipeline (-p).",
              "Skip testing edge cases and assume defaults handle Converting Rules with sigma-cli & pySigma",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Automate sigma check + sigma convert in CI."
          }
        ]
      },
      {
        "title": "13. Field Mapping Pipelines Explained",
        "summary": "Understand how Sigma maps generic fields to Sysmon, Elastic, or Sentinel.",
        "lessons": [
          {
            "title": "Field Mapping Pipelines Explained",
            "overview": "Understand how Sigma maps generic fields to Sysmon, Elastic, or Sentinel.",
            "why": "Field Mapping Pipelines Explained is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: One pipeline change adapts 500 rules to a new log schema.",
            "steps": [
              "Start with the core goal: Understand how Sigma maps generic fields to Sysmon, Elastic, or Sentinel.",
              "Study the standard syntax pattern (`// Generic: CommandLine -> Sentinel DeviceProcessEvents: ProcessCommandLine`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Keeps base rules 100% vendor-neutral.`).",
              "Avoid common pitfalls (Hardcoding vendor-specific column names like ProcessCommandLine inside generic Sigma rules), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Generic: CommandLine -> Sentinel DeviceProcessEvents: ProcessCommandLine",
            "examples": [
              {
                "title": "Field Mapping Pipelines Explained — Simple Example",
                "lang": "Sigma Rules",
                "code": "// Generic: CommandLine -> Sentinel DeviceProcessEvents: ProcessCommandLine\n// Pipelines handle vendor field renames automatically!",
                "output": "Keeps base rules 100% vendor-neutral.",
                "lineByLine": [
                  "Line 1 (Comment): Generic: CommandLine -> Sentinel DeviceProcessEvents: ProcessCommandLine",
                  "Line 2 (Comment): Pipelines handle vendor field renames automatically!",
                  "Key takeaway: One pipeline change adapts 500 rules to a new log schema."
                ]
              }
            ],
            "useCases": [
              "Applying Field Mapping Pipelines Explained in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Hardcoding vendor-specific column names like ProcessCommandLine inside generic Sigma rules. Fix: Always write rules using standard Sigma field names."
            ],
            "bestPractices": [
              "Always write rules using standard Sigma field names."
            ],
            "recap": "Field Mapping Pipelines Explained lets you understand how sigma maps generic fields to sysmon, elastic, or sentinel in Sigma Rules. Key rule to remember: Always write rules using standard Sigma field names.",
            "practice": "Purpose of a pySigma processing pipeline?",
            "solution": "Translates standard Sigma fields/logsources to vendor SIEM schemas."
          }
        ],
        "practicalTask": {
          "title": "Field Mapping Pipelines Explained Practice",
          "goal": "Experiment with Field Mapping Pipelines Explained in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Field Mapping Pipelines Explained behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Generic: CommandLine -> Sentinel DeviceProcessEvents: ProcessCommandLine\n// Pipelines handle vendor field renames automatically!",
          "expected": "Keeps base rules 100% vendor-neutral."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Field Mapping Pipelines Explained), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always write rules using standard Sigma field names.",
              "Hardcoding vendor-specific column names like ProcessCommandLine inside generic Sigma rules.",
              "Skip testing edge cases and assume defaults handle Field Mapping Pipelines Explained",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always write rules using standard Sigma field names."
          }
        ]
      },
      {
        "title": "14. Correlation Rules (Multi-Event Chaining)",
        "summary": "Link related alerts across time using modern Sigma correlations.",
        "lessons": [
          {
            "title": "Correlation Rules (Multi-Event Chaining)",
            "overview": "Link related alerts across time using modern Sigma correlations.",
            "why": "Correlation Rules (Multi-Event Chaining) is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Reduces alert volume dramatically while catching real compromises.",
            "steps": [
              "Start with the core goal: Link related alerts across time using modern Sigma correlations.",
              "Study the standard syntax pattern (`// Correlate: Failed Logins followed by Successful Logon from same IP`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Detects successful brute-force break-ins instead of noisy failures alone.`).",
              "Avoid common pitfalls (Alerting solely on every failed password across the internet), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Correlate: Failed Logins followed by Successful Logon from same IP",
            "examples": [
              {
                "title": "Correlation Rules (Multi-Event Chaining) — Simple Example",
                "lang": "Sigma Rules",
                "code": "// Correlate: Failed Logins followed by Successful Logon from same IP\n// Modern Sigma supports type: event_count / temporal rules",
                "output": "Detects successful brute-force break-ins instead of noisy failures alone.",
                "lineByLine": [
                  "Line 1 (Comment): Correlate: Failed Logins followed by Successful Logon from same IP",
                  "Line 2 (Comment): Modern Sigma supports type: event_count / temporal rules",
                  "Key takeaway: Reduces alert volume dramatically while catching real compromises."
                ]
              }
            ],
            "useCases": [
              "Applying Correlation Rules (Multi-Event Chaining) in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Alerting solely on every failed password across the internet. Fix: Group correlations by shared fields like SourceIp or User."
            ],
            "bestPractices": [
              "Group correlations by shared fields like SourceIp or User."
            ],
            "recap": "Correlation Rules (Multi-Event Chaining) lets you link related alerts across time using modern sigma correlations in Sigma Rules. Key rule to remember: Group correlations by shared fields like SourceIp or User.",
            "practice": "What type of Sigma rule links multiple separate base rules?",
            "solution": "Correlation rule (temporal / event_count)"
          }
        ],
        "practicalTask": {
          "title": "Correlation Rules (Multi-Event Chaining) Practice",
          "goal": "Experiment with Correlation Rules (Multi-Event Chaining) in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how Correlation Rules (Multi-Event Chaining) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Correlate: Failed Logins followed by Successful Logon from same IP\n// Modern Sigma supports type: event_count / temporal rules",
          "expected": "Detects successful brute-force break-ins instead of noisy failures alone."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (Correlation Rules (Multi-Event Chaining)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Group correlations by shared fields like SourceIp or User.",
              "Alerting solely on every failed password across the internet.",
              "Skip testing edge cases and assume defaults handle Correlation Rules (Multi-Event Chaining)",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Group correlations by shared fields like SourceIp or User."
          }
        ]
      },
      {
        "title": "15. CI Validation & Detection-as-Code",
        "summary": "Lint, test, and version Sigma packs in Git pull requests.",
        "lessons": [
          {
            "title": "CI Validation & Detection-as-Code",
            "overview": "Lint, test, and version Sigma packs in Git pull requests.",
            "why": "CI Validation & Detection-as-Code is an essential building block in Sigma Rules. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Detection-as-Code brings software engineering rigor to SOC rules.",
            "steps": [
              "Start with the core goal: Lint, test, and version Sigma packs in Git pull requests.",
              "Study the standard syntax pattern (`# sigma check rules/`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Blocks broken YAML or invalid modifiers before deployment.`).",
              "Avoid common pitfalls (Editing live SIEM alerts manually with no Git history or peer review), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# sigma check rules/",
            "examples": [
              {
                "title": "CI Validation & Detection-as-Code — Simple Example",
                "lang": "Sigma Rules",
                "code": "# sigma check rules/\n# Peer review + automated conversion checks on every PR",
                "output": "Blocks broken YAML or invalid modifiers before deployment.",
                "lineByLine": [
                  "Line 1 (Comment): sigma check rules/",
                  "Line 2 (Comment): Peer review + automated conversion checks on every PR",
                  "Key takeaway: Detection-as-Code brings software engineering rigor to SOC rules."
                ]
              }
            ],
            "useCases": [
              "Applying CI Validation & Detection-as-Code in day-to-day Sigma Rules development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Editing live SIEM alerts manually with no Git history or peer review. Fix: Include sample matching + non-matching test logs alongside new rules."
            ],
            "bestPractices": [
              "Include sample matching + non-matching test logs alongside new rules."
            ],
            "recap": "CI Validation & Detection-as-Code lets you lint, test, and version sigma packs in git pull requests in Sigma Rules. Key rule to remember: Include sample matching + non-matching test logs alongside new rules.",
            "practice": "Command validating Sigma rule schemas in CI?",
            "solution": "sigma check"
          }
        ],
        "practicalTask": {
          "title": "CI Validation & Detection-as-Code Practice",
          "goal": "Experiment with CI Validation & Detection-as-Code in Sigma Rules.",
          "steps": [
            "Read the lesson overview and trace how CI Validation & Detection-as-Code behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# sigma check rules/\n# Peer review + automated conversion checks on every PR",
          "expected": "Blocks broken YAML or invalid modifiers before deployment."
        },
        "quiz": [
          {
            "q": "In Sigma Rules (CI Validation & Detection-as-Code), which practice should you follow to avoid common mistakes?",
            "options": [
              "Include sample matching + non-matching test logs alongside new rules.",
              "Editing live SIEM alerts manually with no Git history or peer review.",
              "Skip testing edge cases and assume defaults handle CI Validation & Detection-as-Code",
              "Copy code blindly without checking Sigma Rules output or types"
            ],
            "answer": 0,
            "explain": "Correct! Include sample matching + non-matching test logs alongside new rules."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "MITRE ATT&CK Sigma Detection Pack",
        "difficulty": "Intermediate",
        "description": "Write 3 tuned Sigma rules covering process creation and PowerShell abuse with false-positive filters.",
        "skills": [
          "Sigma YAML",
          "Detection Engineering",
          "MITRE ATT&CK"
        ],
        "requirements": [
          "Include tags, falsepositives, and filter_ exclusions."
        ],
        "setup": "pip install sigma-cli",
        "plan": [
          "Choose 3 ATT&CK techniques.",
          "Write YAML rules.",
          "Validate with sigma check."
        ],
        "starterCode": "tags:\n  - attack.execution\n  - attack.t1059.001",
        "explanation": "sigma check catches schema typos before deploying to production SIEMs.",
        "expectedResult": "Valid portable Sigma rule pack.",
        "extensions": [
          "Add GitHub Actions CI check running sigma check."
        ]
      }
    ]
  },
  "kql": {
    "id": "kql",
    "title": "Kusto Query Language",
    "category": "Cybersecurity",
    "difficulty": "Intermediate",
    "intro": "KQL (Kusto Query Language) is Microsoft's fast pipe-based read-only query language used across Sentinel SIEM, Defender XDR, and Azure Monitor.",
    "prerequisites": [
      "Basic table/SQL concepts"
    ],
    "outcomes": [
      "Filter telemetry efficiently using where and ago(24h)",
      "Aggregate alerts with summarize count() by ...",
      "Project, sort, and join security tables"
    ],
    "modules": [
      {
        "title": "1. KQL Fundamentals & Pipe Syntax",
        "summary": "Query telemetry top-to-bottom using table | operator pipelines.",
        "lessons": [
          {
            "title": "KQL Fundamentals & Pipe Syntax",
            "overview": "Query telemetry top-to-bottom using table | operator pipelines.",
            "why": "KQL Fundamentals & Pipe Syntax is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Readable left-to-right flow makes iterative hunting intuitive.",
            "steps": [
              "Start with the core goal: Query telemetry top-to-bottom using table | operator pipelines.",
              "Study the standard syntax pattern (`SecurityEvent`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns 5 sample rows from SecurityEvent.`).",
              "Avoid common pitfalls (Forgetting the leading pipe '|' on each new operator line), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SecurityEvent",
            "examples": [
              {
                "title": "KQL Fundamentals & Pipe Syntax — Simple Example",
                "lang": "KQL",
                "code": "SecurityEvent\n| take 5",
                "output": "Returns 5 sample rows from SecurityEvent.",
                "lineByLine": [
                  "Line 1 (`SecurityEvent`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`| take 5`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Readable left-to-right flow makes iterative hunting intuitive."
                ]
              }
            ],
            "useCases": [
              "Applying KQL Fundamentals & Pipe Syntax in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Forgetting the leading pipe '|' on each new operator line. Fix: Use '| take 10' when exploring an unfamiliar table's columns."
            ],
            "bestPractices": [
              "Use '| take 10' when exploring an unfamiliar table's columns."
            ],
            "recap": "KQL Fundamentals & Pipe Syntax lets you query telemetry top-to-bottom using table | operator pipelines in Kusto Query Language. Key rule to remember: Use '| take 10' when exploring an unfamiliar table's columns.",
            "practice": "Operator returning N arbitrary sample rows?",
            "solution": "take (or limit)"
          }
        ],
        "practicalTask": {
          "title": "KQL Fundamentals & Pipe Syntax Practice",
          "goal": "Experiment with KQL Fundamentals & Pipe Syntax in KQL.",
          "steps": [
            "Read the lesson overview and trace how KQL Fundamentals & Pipe Syntax behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SecurityEvent\n| take 5",
          "expected": "Returns 5 sample rows from SecurityEvent."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (KQL Fundamentals & Pipe Syntax), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use '| take 10' when exploring an unfamiliar table's columns.",
              "Forgetting the leading pipe '|' on each new operator line.",
              "Skip testing edge cases and assume defaults handle KQL Fundamentals & Pipe Syntax",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use '| take 10' when exploring an unfamiliar table's columns."
          }
        ]
      },
      {
        "title": "2. Filtering Time & Rows with where",
        "summary": "Filter TimeGenerated first and combine ==, !=, and, or.",
        "lessons": [
          {
            "title": "Filtering Time & Rows with where",
            "overview": "Filter TimeGenerated first and combine ==, !=, and, or.",
            "why": "Filtering Time & Rows with where is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Filtering time first skips 99% of cold storage shards!",
            "steps": [
              "Start with the core goal: Filter TimeGenerated first and combine ==, !=, and, or.",
              "Study the standard syntax pattern (`SigninLogs`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Scans only the last 24 hours of failed sign-ins.`).",
              "Avoid common pitfalls (Using '=' instead of '==' for equality in KQL), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SigninLogs",
            "examples": [
              {
                "title": "Filtering Time & Rows with where — Simple Example",
                "lang": "KQL",
                "code": "SigninLogs\n| where TimeGenerated > ago(24h)\n| where ResultType != \"0\"",
                "output": "Scans only the last 24 hours of failed sign-ins.",
                "lineByLine": [
                  "Line 1 (`SigninLogs`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`| where TimeGenerated > ago(24h)`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`| where ResultType != \"0\"`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Filtering time first skips 99% of cold storage shards!"
                ]
              }
            ],
            "useCases": [
              "Applying Filtering Time & Rows with where in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using '=' instead of '==' for equality in KQL."
            ],
            "bestPractices": [
              "Remember '==' is case-sensitive while '=~' is case-insensitive."
            ],
            "recap": "Filtering Time & Rows with where lets you filter timegenerated first and combine ==, !=, and, or in Kusto Query Language. Key rule to remember: Remember '==' is case-sensitive while '=~' is case-insensitive.",
            "practice": "Case-insensitive equality operator in KQL?",
            "solution": "=~"
          }
        ],
        "practicalTask": {
          "title": "Filtering Time & Rows with where Practice",
          "goal": "Experiment with Filtering Time & Rows with where in KQL.",
          "steps": [
            "Read the lesson overview and trace how Filtering Time & Rows with where behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SigninLogs\n| where TimeGenerated > ago(24h)\n| where ResultType != \"0\"",
          "expected": "Scans only the last 24 hours of failed sign-ins."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Filtering Time & Rows with where), which practice should you follow to avoid common mistakes?",
            "options": [
              "Remember '==' is case-sensitive while '=~' is case-insensitive.",
              "Using '=' instead of '==' for equality in KQL.",
              "Skip testing edge cases and assume defaults handle Filtering Time & Rows with where",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Remember '==' is case-sensitive while '=~' is case-insensitive."
          }
        ]
      },
      {
        "title": "3. Fast String Operators (has vs contains)",
        "summary": "Choose indexed 'has' over slow substring 'contains' whenever possible.",
        "lessons": [
          {
            "title": "Fast String Operators (has vs contains)",
            "overview": "Choose indexed 'has' over slow substring 'contains' whenever possible.",
            "why": "Fast String Operators (has vs contains) is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 'has' indexes whole 3+ char tokens; 'contains' scans every character.",
            "steps": [
              "Start with the core goal: Choose indexed 'has' over slow substring 'contains' whenever possible.",
              "Study the standard syntax pattern (`DeviceProcessEvents`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Finds powershell.exe orders of magnitude faster using term indexes.`).",
              "Avoid common pitfalls (Writing `where CommandLine contains \"exe\"` across 30 days of logs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "DeviceProcessEvents",
            "examples": [
              {
                "title": "Fast String Operators (has vs contains) — Simple Example",
                "lang": "KQL",
                "code": "DeviceProcessEvents\n| where FileName has \"powershell\"",
                "output": "Finds powershell.exe orders of magnitude faster using term indexes.",
                "lineByLine": [
                  "Line 1 (`DeviceProcessEvents`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`| where FileName has \"powershell\"`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 'has' indexes whole 3+ char tokens; 'contains' scans every character."
                ]
              }
            ],
            "useCases": [
              "Applying Fast String Operators (has vs contains) in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Writing `where CommandLine contains \"exe\"` across 30 days of logs. Fix: Use has, has_any, startswith, and endswith before falling back to contains."
            ],
            "bestPractices": [
              "Use has, has_any, startswith, and endswith before falling back to contains."
            ],
            "recap": "Fast String Operators (has vs contains) lets you choose indexed 'has' over slow substring 'contains' whenever possible in Kusto Query Language. Key rule to remember: Use has, has_any, startswith, and endswith before falling back to contains.",
            "practice": "Why is 'has' much faster than 'contains' in KQL?",
            "solution": "'has' uses the inverted term index on token boundaries."
          }
        ],
        "practicalTask": {
          "title": "Fast String Operators (has vs contains) Practice",
          "goal": "Experiment with Fast String Operators (has vs contains) in KQL.",
          "steps": [
            "Read the lesson overview and trace how Fast String Operators (has vs contains) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "DeviceProcessEvents\n| where FileName has \"powershell\"",
          "expected": "Finds powershell.exe orders of magnitude faster using term indexes."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Fast String Operators (has vs contains)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use has, has_any, startswith, and endswith before falling back to contains.",
              "Writing `where CommandLine contains \"exe\"` across 30 days of logs.",
              "Skip testing edge cases and assume defaults handle Fast String Operators (has vs contains)",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use has, has_any, startswith, and endswith before falling back to contains."
          }
        ]
      },
      {
        "title": "4. Selecting & Renaming Columns (project)",
        "summary": "Keep only relevant columns or drop noise with project-away.",
        "lessons": [
          {
            "title": "Selecting & Renaming Columns (project)",
            "overview": "Keep only relevant columns or drop noise with project-away.",
            "why": "Selecting & Renaming Columns (project) is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Smaller result sets render faster and export cleanly.",
            "steps": [
              "Start with the core goal: Keep only relevant columns or drop noise with project-away.",
              "Study the standard syntax pattern (`SecurityEvent`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns a clean 4-column table.`).",
              "Avoid common pitfalls (Leaving 80 noisy raw columns in analyst workbooks), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SecurityEvent",
            "examples": [
              {
                "title": "Selecting & Renaming Columns (project) — Simple Example",
                "lang": "KQL",
                "code": "SecurityEvent\n| project TimeGenerated, Account, Computer, EventID",
                "output": "Returns a clean 4-column table.",
                "lineByLine": [
                  "Line 1 (`SecurityEvent`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`| project TimeGenerated, Account, Computer, EventID`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Smaller result sets render faster and export cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Selecting & Renaming Columns (project) in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Leaving 80 noisy raw columns in analyst workbooks. Fix: Use project-rename to clarify cryptic fields."
            ],
            "bestPractices": [
              "Use project-rename to clarify cryptic fields."
            ],
            "recap": "Selecting & Renaming Columns (project) lets you keep only relevant columns or drop noise with project-away in Kusto Query Language. Key rule to remember: Use project-rename to clarify cryptic fields.",
            "practice": "Drop column RawData while keeping everything else?",
            "solution": "| project-away RawData"
          }
        ],
        "practicalTask": {
          "title": "Selecting & Renaming Columns (project) Practice",
          "goal": "Experiment with Selecting & Renaming Columns (project) in KQL.",
          "steps": [
            "Read the lesson overview and trace how Selecting & Renaming Columns (project) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SecurityEvent\n| project TimeGenerated, Account, Computer, EventID",
          "expected": "Returns a clean 4-column table."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Selecting & Renaming Columns (project)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use project-rename to clarify cryptic fields.",
              "Leaving 80 noisy raw columns in analyst workbooks.",
              "Skip testing edge cases and assume defaults handle Selecting & Renaming Columns (project)",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use project-rename to clarify cryptic fields."
          }
        ]
      },
      {
        "title": "5. Creating Calculated Columns (extend)",
        "summary": "Compute new fields or extract substrings with extend.",
        "lessons": [
          {
            "title": "Creating Calculated Columns (extend)",
            "overview": "Compute new fields or extract substrings with extend.",
            "why": "Creating Calculated Columns (extend) is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: extend leaves existing columns intact while appending derived ones.",
            "steps": [
              "Start with the core goal: Compute new fields or extract substrings with extend.",
              "Study the standard syntax pattern (`SigninLogs`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Adds a clean Domain column for grouping.`).",
              "Avoid common pitfalls (Trying to use a variable without declaring it via let or extend), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SigninLogs",
            "examples": [
              {
                "title": "Creating Calculated Columns (extend) — Simple Example",
                "lang": "KQL",
                "code": "SigninLogs\n| extend Domain = tostring(split(UserPrincipalName, \"@\")[1])\n| project UserPrincipalName, Domain",
                "output": "Adds a clean Domain column for grouping.",
                "lineByLine": [
                  "Line 1 (`SigninLogs`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`| extend Domain = tostring(split(UserPrincipalName, \"@\")[1])`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`| project UserPrincipalName, Domain`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: extend leaves existing columns intact while appending derived ones."
                ]
              }
            ],
            "useCases": [
              "Applying Creating Calculated Columns (extend) in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Trying to use a variable without declaring it via let or extend."
            ],
            "bestPractices": [
              "Combine extend with iff(cond, trueVal, falseVal) for quick labels."
            ],
            "recap": "Creating Calculated Columns (extend) lets you compute new fields or extract substrings with extend in Kusto Query Language. Key rule to remember: Combine extend with iff(cond, trueVal, falseVal) for quick labels.",
            "practice": "Conditional inline helper in KQL?",
            "solution": "iff(condition, a, b)"
          }
        ],
        "practicalTask": {
          "title": "Creating Calculated Columns (extend) Practice",
          "goal": "Experiment with Creating Calculated Columns (extend) in KQL.",
          "steps": [
            "Read the lesson overview and trace how Creating Calculated Columns (extend) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SigninLogs\n| extend Domain = tostring(split(UserPrincipalName, \"@\")[1])\n| project UserPrincipalName, Domain",
          "expected": "Adds a clean Domain column for grouping."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Creating Calculated Columns (extend)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Combine extend with iff(cond, trueVal, falseVal) for quick labels.",
              "Trying to use a variable without declaring it via let or extend.",
              "Skip testing edge cases and assume defaults handle Creating Calculated Columns (extend)",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Combine extend with iff(cond, trueVal, falseVal) for quick labels."
          }
        ]
      },
      {
        "title": "6. Sorting & Top-N Ranking (sort / top)",
        "summary": "Order findings and pull top offenders cleanly.",
        "lessons": [
          {
            "title": "Sorting & Top-N Ranking (sort / top)",
            "overview": "Order findings and pull top offenders cleanly.",
            "why": "Sorting & Top-N Ranking (sort / top) is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 'top N by col desc' combines sort + take cleanly.",
            "steps": [
              "Start with the core goal: Order findings and pull top offenders cleanly.",
              "Study the standard syntax pattern (`SecurityEvent`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns top 10 IPs ranked highest failures first.`).",
              "Avoid common pitfalls (Sorting 10 million raw rows before summarizing), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SecurityEvent",
            "examples": [
              {
                "title": "Sorting & Top-N Ranking (sort / top) — Simple Example",
                "lang": "KQL",
                "code": "SecurityEvent\n| summarize Failures = count() by IpAddress\n| top 10 by Failures desc",
                "output": "Returns top 10 IPs ranked highest failures first.",
                "lineByLine": [
                  "Line 1 (`SecurityEvent`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`| summarize Failures = count() by IpAddress`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`| top 10 by Failures desc`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 'top N by col desc' combines sort + take cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Sorting & Top-N Ranking (sort / top) in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Sorting 10 million raw rows before summarizing. Fix: Always summarize or filter BEFORE sorting."
            ],
            "bestPractices": [
              "Always summarize or filter BEFORE sorting."
            ],
            "recap": "Sorting & Top-N Ranking (sort / top) lets you order findings and pull top offenders cleanly in Kusto Query Language. Key rule to remember: Always summarize or filter BEFORE sorting.",
            "practice": "Keyword returning top 5 rows sorted by Count?",
            "solution": "| top 5 by Count desc"
          }
        ],
        "practicalTask": {
          "title": "Sorting & Top-N Ranking (sort / top) Practice",
          "goal": "Experiment with Sorting & Top-N Ranking (sort / top) in KQL.",
          "steps": [
            "Read the lesson overview and trace how Sorting & Top-N Ranking (sort / top) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SecurityEvent\n| summarize Failures = count() by IpAddress\n| top 10 by Failures desc",
          "expected": "Returns top 10 IPs ranked highest failures first."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Sorting & Top-N Ranking (sort / top)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always summarize or filter BEFORE sorting.",
              "Sorting 10 million raw rows before summarizing.",
              "Skip testing edge cases and assume defaults handle Sorting & Top-N Ranking (sort / top)",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always summarize or filter BEFORE sorting."
          }
        ]
      },
      {
        "title": "7. Aggregations with summarize",
        "summary": "Count, average, make_set, and arg_max over security events.",
        "lessons": [
          {
            "title": "where, summarize, project & ago()",
            "overview": "KQL starts with a table name (SecurityEvent, DeviceProcessEvents) and pipes (|) through filters, aggregations, and projections.",
            "why": "Putting TimeGenerated > ago(24h) and exact == filters first makes massive SIEM hunts fast.",
            "steps": [
              "Start with TableName.",
              "Filter time first: | where TimeGenerated > ago(24h).",
              "Aggregate with | summarize Failures = count() by Account, IpAddress."
            ],
            "syntax": "SecurityEvent\n| where TimeGenerated > ago(1d) and EventID == 4625\n| summarize Attempts=count() by IpAddress\n| top 10 by Attempts desc",
            "examples": [
              {
                "title": "Detecting Failed Logon Bursts in KQL",
                "lang": "KQL",
                "code": "SigninLogs\n| where TimeGenerated >= ago(24h)\n| where ResultType != \"0\"\n| summarize FailedCount = count(), Apps = make_set(AppDisplayName) by UserPrincipalName, IPAddress\n| where FailedCount >= 5\n| sort by FailedCount desc",
                "output": "Returns users & IPs with 5+ failed sign-ins in the last 24 hours along with targeted apps.",
                "lineByLine": [
                  "make_set() collects distinct app names per user/IP.",
                  "Filtering FailedCount >= 5 after summarize acts like SQL HAVING."
                ]
              }
            ],
            "useCases": [
              "Microsoft Sentinel threat hunting",
              "Azure Application Insights latency debugging",
              "Defender XDR endpoint hunts"
            ],
            "commonErrors": [
              "Using '=' instead of '==' for equality, or using 'contains' before 'has' (has is indexed and much faster!)."
            ],
            "bestPractices": [
              "Filter time range first and prefer case-insensitive == / =~ / has over substring contains."
            ],
            "recap": "KQL pipes telemetry top-to-bottom from raw tables through where, summarize, and sort.",
            "practice": "Write a KQL query counting DeviceProcessEvents over the last 12 hours grouped by FileName.",
            "solution": "DeviceProcessEvents | where Timestamp > ago(12h) | summarize count() by FileName | sort by count_ desc"
          }
        ],
        "practicalTask": {
          "title": "Aggregations with summarize Mini-Task",
          "goal": "Practice Aggregations with summarize in KQL.",
          "steps": [
            "Read the lesson overview and trace how where, summarize, project & ago() behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SigninLogs\n| where TimeGenerated >= ago(24h)\n| where ResultType != \"0\"\n| summarize FailedCount = count(), Apps = make_set(AppDisplayName) by UserPrincipalName, IPAddress\n| where FailedCount >= 5\n| sort by FailedCount desc",
          "expected": "Returns users & IPs with 5+ failed sign-ins in the last 24 hours along with targeted apps."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Aggregations with summarize), which practice should you follow to avoid common mistakes?",
            "options": [
              "Filter time range first and prefer case-insensitive == / =~ / has over substring contains.",
              "Using '=' instead of '==' for equality, or using 'contains' before 'has' (has is indexed and much faster!).",
              "Skip testing edge cases and assume defaults handle Aggregations with summarize",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Filter time range first and prefer case-insensitive == / =~ / has over substring contains."
          }
        ]
      },
      {
        "title": "8. Time Buckets & Timecharts (bin)",
        "summary": "Group events into hourly/daily intervals with bin(TimeGenerated, 1h).",
        "lessons": [
          {
            "title": "Time Buckets & Timecharts (bin)",
            "overview": "Group events into hourly/daily intervals with bin(TimeGenerated, 1h).",
            "why": "Time Buckets & Timecharts (bin) is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Spikes stand out immediately on timecharts vs flat averages.",
            "steps": [
              "Start with the core goal: Group events into hourly/daily intervals with bin(TimeGenerated, 1h).",
              "Study the standard syntax pattern (`SigninLogs`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Plots hourly login spikes visually over 7 days.`).",
              "Avoid common pitfalls (Using raw unbinned TimeGenerated inside summarize), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SigninLogs",
            "examples": [
              {
                "title": "Time Buckets & Timecharts (bin) — Simple Example",
                "lang": "KQL",
                "code": "SigninLogs\n| where TimeGenerated > ago(7d)\n| summarize Logins = count() by bin(TimeGenerated, 1h)\n| render timechart",
                "output": "Plots hourly login spikes visually over 7 days.",
                "lineByLine": [
                  "Line 1 (`SigninLogs`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`| where TimeGenerated > ago(7d)`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`| summarize Logins = count() by bin(TimeGenerated, 1h)`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`| render timechart`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Spikes stand out immediately on timecharts vs flat averages."
                ]
              }
            ],
            "useCases": [
              "Applying Time Buckets & Timecharts (bin) in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using raw unbinned TimeGenerated inside summarize. Fix: Use bin(TimeGenerated, 1d) for weekly/monthly trends."
            ],
            "bestPractices": [
              "Use bin(TimeGenerated, 1d) for weekly/monthly trends."
            ],
            "recap": "Time Buckets & Timecharts (bin) lets you group events into hourly/daily intervals with bin(timegenerated, 1h) in Kusto Query Language. Key rule to remember: Use bin(TimeGenerated, 1d) for weekly/monthly trends.",
            "practice": "Bucket timestamps into 15-minute intervals.",
            "solution": "bin(TimeGenerated, 15m)"
          }
        ],
        "practicalTask": {
          "title": "Time Buckets & Timecharts (bin) Practice",
          "goal": "Experiment with Time Buckets & Timecharts (bin) in KQL.",
          "steps": [
            "Read the lesson overview and trace how Time Buckets & Timecharts (bin) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SigninLogs\n| where TimeGenerated > ago(7d)\n| summarize Logins = count() by bin(TimeGenerated, 1h)\n| render timechart",
          "expected": "Plots hourly login spikes visually over 7 days."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Time Buckets & Timecharts (bin)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use bin(TimeGenerated, 1d) for weekly/monthly trends.",
              "Using raw unbinned TimeGenerated inside summarize.",
              "Skip testing edge cases and assume defaults handle Time Buckets & Timecharts (bin)",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use bin(TimeGenerated, 1d) for weekly/monthly trends."
          }
        ]
      },
      {
        "title": "9. let Statements & Reusable Variables",
        "summary": "Store thresholds, IP lists, and sub-tables cleanly using let.",
        "lessons": [
          {
            "title": "let Statements & Reusable Variables",
            "overview": "Store thresholds, IP lists, and sub-tables cleanly using let.",
            "why": "let Statements & Reusable Variables is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Makes long hunting queries modular and easy to tweak at the top.",
            "steps": [
              "Start with the core goal: Store thresholds, IP lists, and sub-tables cleanly using let.",
              "Study the standard syntax pattern (`let lookback = 24h;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Filters against reusable dynamic IP watchlist cleanly.`).",
              "Avoid common pitfalls (Forgetting the semicolon ';' at the end of a let statement), then try the Practice Exercise below before moving on."
            ],
            "syntax": "let lookback = 24h;",
            "examples": [
              {
                "title": "let Statements & Reusable Variables — Simple Example",
                "lang": "KQL",
                "code": "let lookback = 24h;\nlet watchlist = dynamic([\"10.0.0.5\", \"10.0.0.9\"]);\nSecurityEvent | where TimeGenerated > ago(lookback) and IpAddress in (watchlist)",
                "output": "Filters against reusable dynamic IP watchlist cleanly.",
                "lineByLine": [
                  "Line 1 (`let lookback = 24h;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let watchlist = dynamic([\"10.0.0.5\", \"10.0.0.9\"]);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`SecurityEvent | where TimeGenerated > ago(lookback) and IpAddress in (watchlist)`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Makes long hunting queries modular and easy to tweak at the top."
                ]
              }
            ],
            "useCases": [
              "Applying let Statements & Reusable Variables in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Forgetting the semicolon ';' at the end of a let statement. Fix: Use dynamic([...]) for inline lists in KQL."
            ],
            "bestPractices": [
              "Use dynamic([...]) for inline lists in KQL."
            ],
            "recap": "let Statements & Reusable Variables lets you store thresholds, ip lists, and sub-tables cleanly using let in Kusto Query Language. Key rule to remember: Use dynamic([...]) for inline lists in KQL.",
            "practice": "Declare a KQL variable threshold = 5.",
            "solution": "let threshold = 5;"
          }
        ],
        "practicalTask": {
          "title": "let Statements & Reusable Variables Practice",
          "goal": "Experiment with let Statements & Reusable Variables in KQL.",
          "steps": [
            "Read the lesson overview and trace how let Statements & Reusable Variables behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "let lookback = 24h;\nlet watchlist = dynamic([\"10.0.0.5\", \"10.0.0.9\"]);\nSecurityEvent | where TimeGenerated > ago(lookback) and IpAddress in (watchlist)",
          "expected": "Filters against reusable dynamic IP watchlist cleanly."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (let Statements & Reusable Variables), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use dynamic([...]) for inline lists in KQL.",
              "Forgetting the semicolon ';' at the end of a let statement.",
              "Skip testing edge cases and assume defaults handle let Statements & Reusable Variables",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use dynamic([...]) for inline lists in KQL."
          }
        ]
      },
      {
        "title": "10. Parsing JSON & Dynamic Fields (parse_json / mv-expand)",
        "summary": "Extract nested keys and expand JSON arrays into rows.",
        "lessons": [
          {
            "title": "Parsing JSON & Dynamic Fields (parse_json / mv-expand)",
            "overview": "Extract nested keys and expand JSON arrays into rows.",
            "why": "Parsing JSON & Dynamic Fields (parse_json / mv-expand) is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: mv-expand lets you filter or summarize array elements like normal columns.",
            "steps": [
              "Start with the core goal: Extract nested keys and expand JSON arrays into rows.",
              "Study the standard syntax pattern (`let raw = datatable(msg:string)['{\"user\":\"asha\",\"roles\":[\"dev\",\"sec\"]}'];`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Expands array into 2 rows: (asha, dev) and (asha, sec).`).",
              "Avoid common pitfalls (Trying to access dot-paths on a string column before calling parse_json()), then try the Practice Exercise below before moving on."
            ],
            "syntax": "let raw = datatable(msg:string)['{\"user\":\"asha\",\"roles\":[\"dev\",\"sec\"]}'];",
            "examples": [
              {
                "title": "Parsing JSON & Dynamic Fields (parse_json / mv-expand) — Simple Example",
                "lang": "KQL",
                "code": "let raw = datatable(msg:string)['{\"user\":\"asha\",\"roles\":[\"dev\",\"sec\"]}'];\nraw | extend obj = parse_json(msg) | project user = obj.user, roles = obj.roles | mv-expand roles",
                "output": "Expands array into 2 rows: (asha, dev) and (asha, sec).",
                "lineByLine": [
                  "Line 1 (`let raw = datatable(msg:string)['{\"user\":\"asha\",\"roles\":[\"dev\",\"sec\"]}'];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`raw | extend obj = parse_json(msg) | project user = obj.user, roles = obj.roles | mv-expand roles`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: mv-expand lets you filter or summarize array elements like normal columns."
                ]
              }
            ],
            "useCases": [
              "Applying Parsing JSON & Dynamic Fields (parse_json / mv-expand) in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Trying to access dot-paths on a string column before calling parse_json(). Fix: Cast extracted fields with tostring() / toint() for clean joins."
            ],
            "bestPractices": [
              "Cast extracted fields with tostring() / toint() for clean joins."
            ],
            "recap": "Parsing JSON & Dynamic Fields (parse_json / mv-expand) lets you extract nested keys and expand json arrays into rows in Kusto Query Language. Key rule to remember: Cast extracted fields with tostring() / toint() for clean joins.",
            "practice": "Function parsing a JSON string into dynamic object?",
            "solution": "parse_json(col)"
          }
        ],
        "practicalTask": {
          "title": "Parsing JSON & Dynamic Fields (parse_json / mv-expand) Practice",
          "goal": "Experiment with Parsing JSON & Dynamic Fields (parse_json / mv-expand) in KQL.",
          "steps": [
            "Read the lesson overview and trace how Parsing JSON & Dynamic Fields (parse_json / mv-expand) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "let raw = datatable(msg:string)['{\"user\":\"asha\",\"roles\":[\"dev\",\"sec\"]}'];\nraw | extend obj = parse_json(msg) | project user = obj.user, roles = obj.roles | mv-expand roles",
          "expected": "Expands array into 2 rows: (asha, dev) and (asha, sec)."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Parsing JSON & Dynamic Fields (parse_json / mv-expand)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Cast extracted fields with tostring() / toint() for clean joins.",
              "Trying to access dot-paths on a string column before calling parse_json().",
              "Skip testing edge cases and assume defaults handle Parsing JSON & Dynamic Fields (parse_json / mv-expand)",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Cast extracted fields with tostring() / toint() for clean joins."
          }
        ]
      },
      {
        "title": "11. Joining & Enriching Tables (join / lookup)",
        "summary": "Correlate sign-ins with threat intel or device tables.",
        "lessons": [
          {
            "title": "Joining & Enriching Tables (join / lookup)",
            "overview": "Correlate sign-ins with threat intel or device tables.",
            "why": "Joining & Enriching Tables (join / lookup) is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Remember KQL default join kind is innerunique (NOT inner!).",
            "steps": [
              "Start with the core goal: Correlate sign-ins with threat intel or device tables.",
              "Study the standard syntax pattern (`TableA | lookup kind=leftouter TableB on UserId`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Enriches TableA rows without dropping unmatched entries.`).",
              "Avoid common pitfalls (Using default `join` expecting standard SQL inner join (innerunique deduplicates left keys!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "TableA | lookup kind=leftouter TableB on UserId",
            "examples": [
              {
                "title": "Joining & Enriching Tables (join / lookup) — Simple Example",
                "lang": "KQL",
                "code": "TableA | lookup kind=leftouter TableB on UserId",
                "output": "Enriches TableA rows without dropping unmatched entries.",
                "lineByLine": [
                  "Line 1 (`TableA | lookup kind=leftouter TableB on UserId`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Remember KQL default join kind is innerunique (NOT inner!)."
                ]
              }
            ],
            "useCases": [
              "Applying Joining & Enriching Tables (join / lookup) in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using default `join` expecting standard SQL inner join (innerunique deduplicates left keys!). Fix: Explicitly specify kind=inner or kind=leftouter (or use lookup) and put the smaller table on the right!"
            ],
            "bestPractices": [
              "Explicitly specify kind=inner or kind=leftouter (or use lookup) and put the smaller table on the right!"
            ],
            "recap": "Joining & Enriching Tables (join / lookup) lets you correlate sign-ins with threat intel or device tables in Kusto Query Language. Key rule to remember: Explicitly specify kind=inner or kind=leftouter (or use lookup) and put the smaller table on the right!",
            "practice": "Why specify kind=inner explicitly in KQL join?",
            "solution": "Default KQL join is innerunique, which drops duplicate left-side keys."
          }
        ],
        "practicalTask": {
          "title": "Joining & Enriching Tables (join / lookup) Practice",
          "goal": "Experiment with Joining & Enriching Tables (join / lookup) in KQL.",
          "steps": [
            "Read the lesson overview and trace how Joining & Enriching Tables (join / lookup) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "TableA | lookup kind=leftouter TableB on UserId",
          "expected": "Enriches TableA rows without dropping unmatched entries."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Joining & Enriching Tables (join / lookup)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Explicitly specify kind=inner or kind=leftouter (or use lookup) and put the smaller table on the right!",
              "Using default `join` expecting standard SQL inner join (innerunique deduplicates left keys!).",
              "Skip testing edge cases and assume defaults handle Joining & Enriching Tables (join / lookup)",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Explicitly specify kind=inner or kind=leftouter (or use lookup) and put the smaller table on the right!"
          }
        ]
      },
      {
        "title": "12. Combining Tables Vertically (union)",
        "summary": "Search across multiple tables simultaneously with union.",
        "lessons": [
          {
            "title": "Combining Tables Vertically (union)",
            "overview": "Search across multiple tables simultaneously with union.",
            "why": "Combining Tables Vertically (union) is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: isfuzzy=true avoids failing if one optional table has no workspace data yet.",
            "steps": [
              "Start with the core goal: Search across multiple tables simultaneously with union.",
              "Study the standard syntax pattern (`union isfuzzy=true SecurityEvent, Syslog`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Searches both Windows and Linux tables in one query.`).",
              "Avoid common pitfalls (Running unbounded `union *` across every table with no time filter), then try the Practice Exercise below before moving on."
            ],
            "syntax": "union isfuzzy=true SecurityEvent, Syslog",
            "examples": [
              {
                "title": "Combining Tables Vertically (union) — Simple Example",
                "lang": "KQL",
                "code": "union isfuzzy=true SecurityEvent, Syslog\n| where TimeGenerated > ago(1h)\n| take 20",
                "output": "Searches both Windows and Linux tables in one query.",
                "lineByLine": [
                  "Line 1 (`union isfuzzy=true SecurityEvent, Syslog`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`| where TimeGenerated > ago(1h)`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`| take 20`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: isfuzzy=true avoids failing if one optional table has no workspace data yet."
                ]
              }
            ],
            "useCases": [
              "Applying Combining Tables Vertically (union) in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Running unbounded `union *` across every table with no time filter. Fix: Always bound time and list specific table names."
            ],
            "bestPractices": [
              "Always bound time and list specific table names."
            ],
            "recap": "Combining Tables Vertically (union) lets you search across multiple tables simultaneously with union in Kusto Query Language. Key rule to remember: Always bound time and list specific table names.",
            "practice": "Flag ignoring missing tables in union?",
            "solution": "isfuzzy=true"
          }
        ],
        "practicalTask": {
          "title": "Combining Tables Vertically (union) Practice",
          "goal": "Experiment with Combining Tables Vertically (union) in KQL.",
          "steps": [
            "Read the lesson overview and trace how Combining Tables Vertically (union) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "union isfuzzy=true SecurityEvent, Syslog\n| where TimeGenerated > ago(1h)\n| take 20",
          "expected": "Searches both Windows and Linux tables in one query."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Combining Tables Vertically (union)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always bound time and list specific table names.",
              "Running unbounded `union *` across every table with no time filter.",
              "Skip testing edge cases and assume defaults handle Combining Tables Vertically (union)",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always bound time and list specific table names."
          }
        ]
      },
      {
        "title": "13. Detecting Anomalies & Rare Processes",
        "summary": "Use arg_max, dcount, and percentiles to spot outliers.",
        "lessons": [
          {
            "title": "Detecting Anomalies & Rare Processes",
            "overview": "Use arg_max, dcount, and percentiles to spot outliers.",
            "why": "Detecting Anomalies & Rare Processes is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Attackers often drop unique binaries seen on just 1–2 hosts.",
            "steps": [
              "Start with the core goal: Use arg_max, dcount, and percentiles to spot outliers.",
              "Study the standard syntax pattern (`DeviceProcessEvents`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Surfaces rare binaries running on only a single machine.`).",
              "Avoid common pitfalls (Using count() instead of dcount(DeviceName) (1 noisy script on 1 host could run 500 times!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "DeviceProcessEvents",
            "examples": [
              {
                "title": "Detecting Anomalies & Rare Processes — Simple Example",
                "lang": "KQL",
                "code": "DeviceProcessEvents\n| summarize HostCount = dcount(DeviceName), Sample = any(ProcessCommandLine) by FileName\n| where HostCount == 1",
                "output": "Surfaces rare binaries running on only a single machine.",
                "lineByLine": [
                  "Line 1 (`DeviceProcessEvents`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`| summarize HostCount = dcount(DeviceName), Sample = any(ProcessCommandLine) by FileName`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`| where HostCount == 1`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Attackers often drop unique binaries seen on just 1–2 hosts."
                ]
              }
            ],
            "useCases": [
              "Applying Detecting Anomalies & Rare Processes in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using count() instead of dcount(DeviceName) (1 noisy script on 1 host could run 500 times!)."
            ],
            "bestPractices": [
              "Combine dcount(DeviceName) with prevalence baselines."
            ],
            "recap": "Detecting Anomalies & Rare Processes lets you use arg_max, dcount, and percentiles to spot outliers in Kusto Query Language. Key rule to remember: Combine dcount(DeviceName) with prevalence baselines.",
            "practice": "Function returning approximate distinct count fast?",
            "solution": "dcount(col)"
          }
        ],
        "practicalTask": {
          "title": "Detecting Anomalies & Rare Processes Practice",
          "goal": "Experiment with Detecting Anomalies & Rare Processes in KQL.",
          "steps": [
            "Read the lesson overview and trace how Detecting Anomalies & Rare Processes behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "DeviceProcessEvents\n| summarize HostCount = dcount(DeviceName), Sample = any(ProcessCommandLine) by FileName\n| where HostCount == 1",
          "expected": "Surfaces rare binaries running on only a single machine."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Detecting Anomalies & Rare Processes), which practice should you follow to avoid common mistakes?",
            "options": [
              "Combine dcount(DeviceName) with prevalence baselines.",
              "Using count() instead of dcount(DeviceName) (1 noisy script on 1 host could run 500 times!).",
              "Skip testing edge cases and assume defaults handle Detecting Anomalies & Rare Processes",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Combine dcount(DeviceName) with prevalence baselines."
          }
        ]
      },
      {
        "title": "14. Parsing Unstructured Text (parse & extract)",
        "summary": "Pull structured fields out of raw log lines cleanly.",
        "lessons": [
          {
            "title": "Parsing Unstructured Text (parse & extract)",
            "overview": "Pull structured fields out of raw log lines cleanly.",
            "why": "Parsing Unstructured Text (parse & extract) is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 'parse' is easier to read and often faster than complex regex extract().",
            "steps": [
              "Start with the core goal: Pull structured fields out of raw log lines cleanly.",
              "Study the standard syntax pattern (`let t = datatable(line:string)['user=asha ip=10.1.2.3'];`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Produces clean User ('asha') and Ip ('10.1.2.3') columns.`).",
              "Avoid common pitfalls (Overusing heavy regex extract() when simple literal delimiters work), then try the Practice Exercise below before moving on."
            ],
            "syntax": "let t = datatable(line:string)['user=asha ip=10.1.2.3'];",
            "examples": [
              {
                "title": "Parsing Unstructured Text (parse & extract) — Simple Example",
                "lang": "KQL",
                "code": "let t = datatable(line:string)['user=asha ip=10.1.2.3'];\nt | parse line with \"user=\" User \" ip=\" Ip",
                "output": "Produces clean User ('asha') and Ip ('10.1.2.3') columns.",
                "lineByLine": [
                  "Line 1 (`let t = datatable(line:string)['user=asha ip=10.1.2.3'];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`t | parse line with \"user=\" User \" ip=\" Ip`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 'parse' is easier to read and often faster than complex regex extract()."
                ]
              }
            ],
            "useCases": [
              "Applying Parsing Unstructured Text (parse & extract) in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Overusing heavy regex extract() when simple literal delimiters work. Fix: Use parse-where to drop lines that don't match the pattern."
            ],
            "bestPractices": [
              "Use parse-where to drop lines that don't match the pattern."
            ],
            "recap": "Parsing Unstructured Text (parse & extract) lets you pull structured fields out of raw log lines cleanly in Kusto Query Language. Key rule to remember: Use parse-where to drop lines that don't match the pattern.",
            "practice": "Simple KQL operator extracting fields between literal markers?",
            "solution": "parse"
          }
        ],
        "practicalTask": {
          "title": "Parsing Unstructured Text (parse & extract) Practice",
          "goal": "Experiment with Parsing Unstructured Text (parse & extract) in KQL.",
          "steps": [
            "Read the lesson overview and trace how Parsing Unstructured Text (parse & extract) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "let t = datatable(line:string)['user=asha ip=10.1.2.3'];\nt | parse line with \"user=\" User \" ip=\" Ip",
          "expected": "Produces clean User ('asha') and Ip ('10.1.2.3') columns."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (Parsing Unstructured Text (parse & extract)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use parse-where to drop lines that don't match the pattern.",
              "Overusing heavy regex extract() when simple literal delimiters work.",
              "Skip testing edge cases and assume defaults handle Parsing Unstructured Text (parse & extract)",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use parse-where to drop lines that don't match the pattern."
          }
        ]
      },
      {
        "title": "15. External Data & Threat Intel Matching",
        "summary": "Match live logs against IOC feeds and optimize query cost.",
        "lessons": [
          {
            "title": "External Data & Threat Intel Matching",
            "overview": "Match live logs against IOC feeds and optimize query cost.",
            "why": "External Data & Threat Intel Matching is an essential building block in Kusto Query Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Pre-filtering time + small lookup tables keeps Sentinel analytics rules fast and within budget.",
            "steps": [
              "Start with the core goal: Match live logs against IOC feeds and optimize query cost.",
              "Study the standard syntax pattern (`let bad_ips = dynamic([\"203.0.113.5\"]);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Flags outbound connections to known bad indicator IPs.`).",
              "Avoid common pitfalls (Joining huge 30-day tables on unindexed extracted strings in scheduled rules), then try the Practice Exercise below before moving on."
            ],
            "syntax": "let bad_ips = dynamic([\"203.0.113.5\"]);",
            "examples": [
              {
                "title": "External Data & Threat Intel Matching — Simple Example",
                "lang": "KQL",
                "code": "let bad_ips = dynamic([\"203.0.113.5\"]);\nDeviceNetworkEvents | where RemoteIP in (bad_ips)",
                "output": "Flags outbound connections to known bad indicator IPs.",
                "lineByLine": [
                  "Line 1 (`let bad_ips = dynamic([\"203.0.113.5\"]);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`DeviceNetworkEvents | where RemoteIP in (bad_ips)`): Executes a core KQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Pre-filtering time + small lookup tables keeps Sentinel analytics rules fast and within budget."
                ]
              }
            ],
            "useCases": [
              "Applying External Data & Threat Intel Matching in day-to-day Kusto Query Language development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Joining huge 30-day tables on unindexed extracted strings in scheduled rules. Fix: Test scheduled analytics queries over their exact lookback window before enabling."
            ],
            "bestPractices": [
              "Test scheduled analytics queries over their exact lookback window before enabling."
            ],
            "recap": "External Data & Threat Intel Matching lets you match live logs against ioc feeds and optimize query cost in Kusto Query Language. Key rule to remember: Test scheduled analytics queries over their exact lookback window before enabling.",
            "practice": "Always verify lookback >= frequency in scheduled alert rules to avoid blind spots.",
            "solution": "Keep scheduled rule lookback slightly >= run frequency."
          }
        ],
        "practicalTask": {
          "title": "External Data & Threat Intel Matching Practice",
          "goal": "Experiment with External Data & Threat Intel Matching in KQL.",
          "steps": [
            "Read the lesson overview and trace how External Data & Threat Intel Matching behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "let bad_ips = dynamic([\"203.0.113.5\"]);\nDeviceNetworkEvents | where RemoteIP in (bad_ips)",
          "expected": "Flags outbound connections to known bad indicator IPs."
        },
        "quiz": [
          {
            "q": "In Kusto Query Language (External Data & Threat Intel Matching), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test scheduled analytics queries over their exact lookback window before enabling.",
              "Joining huge 30-day tables on unindexed extracted strings in scheduled rules.",
              "Skip testing edge cases and assume defaults handle External Data & Threat Intel Matching",
              "Copy code blindly without checking Kusto Query Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test scheduled analytics queries over their exact lookback window before enabling."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "SOC Hunting Workbook Queries in KQL",
        "difficulty": "Intermediate",
        "description": "Author 4 production-style KQL hunting queries for brute-force, rare process launches, and anomalous sign-in locations.",
        "skills": [
          "KQL",
          "summarize",
          "make_set",
          "bin()"
        ],
        "requirements": [
          "Time-bucketed trend query using bin(TimeGenerated, 1h)."
        ],
        "setup": "Test free in Microsoft Azure Data Explorer / KQL Playground.",
        "plan": [
          "Write base time filter.",
          "Group by bin(TimeGenerated, 1h).",
          "Order anomalies."
        ],
        "starterCode": "| summarize Events = count() by bin(TimeGenerated, 1h)",
        "explanation": "bin() buckets timestamps cleanly for timechart visualizations.",
        "expectedResult": "4 analyst-ready KQL hunt queries.",
        "extensions": [
          "Join IP matches against ThreatIntelligenceIndicator."
        ]
      }
    ]
  },
  "regex": {
    "id": "regex",
    "title": "Regular Expressions",
    "category": "Cybersecurity",
    "difficulty": "Beginner",
    "intro": "Regular Expressions (Regex) are concise pattern strings used across Python, JS, grep, and security tools to validate inputs, extract IOCs, and search logs.",
    "prerequisites": [
      "None"
    ],
    "outcomes": [
      "Use character classes (\\d, \\w, [A-Z]), anchors (^, $), and quantifiers (+, *, {n})",
      "Extract fields cleanly with capture groups (...)",
      "Avoid catastrophic backtracking (ReDoS)"
    ],
    "modules": [
      {
        "title": "1. What is Regex & Literal Matching",
        "summary": "Search text patterns concisely across editors, logs, and code.",
        "lessons": [
          {
            "title": "What is Regex & Literal Matching",
            "overview": "Search text patterns concisely across editors, logs, and code.",
            "why": "What is Regex & Literal Matching is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Regex engines scan strings left-to-right checking literal and pattern rules.",
            "steps": [
              "Start with the core goal: Search text patterns concisely across editors, logs, and code.",
              "Study the standard syntax pattern (`console.log(/tech/.test('techspace'));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Forgetting regex is case-sensitive unless the /i flag is set), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log(/tech/.test('techspace'));",
            "examples": [
              {
                "title": "What is Regex & Literal Matching — Simple Example",
                "lang": "Regular Expressions",
                "code": "console.log(/tech/.test('techspace'));",
                "output": "true",
                "lineByLine": [
                  "Line 1 (`console.log(/tech/.test('techspace'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Regex engines scan strings left-to-right checking literal and pattern rules."
                ]
              }
            ],
            "useCases": [
              "Applying What is Regex & Literal Matching in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Forgetting regex is case-sensitive unless the /i flag is set. Fix: Use simple string methods (.includes/.startsWith) when no pattern matching is needed."
            ],
            "bestPractices": [
              "Use simple string methods (.includes/.startsWith) when no pattern matching is needed."
            ],
            "recap": "What is Regex & Literal Matching lets you search text patterns concisely across editors, logs, and code in Regular Expressions. Key rule to remember: Use simple string methods (.includes/.startsWith) when no pattern matching is needed.",
            "practice": "Flag making regex case-insensitive?",
            "solution": "i (e.g., /tech/i)"
          }
        ],
        "practicalTask": {
          "title": "What is Regex & Literal Matching Practice",
          "goal": "Experiment with What is Regex & Literal Matching in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how What is Regex & Literal Matching behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log(/tech/.test('techspace'));",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (What is Regex & Literal Matching), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use simple string methods (.includes/.startsWith) when no pattern matching is needed.",
              "Forgetting regex is case-sensitive unless the /i flag is set.",
              "Skip testing edge cases and assume defaults handle What is Regex & Literal Matching",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use simple string methods (.includes/.startsWith) when no pattern matching is needed."
          }
        ]
      },
      {
        "title": "2. Character Classes (\\d, \\w, \\s, [abc])",
        "summary": "Match digits, word chars, whitespace, and custom sets.",
        "lessons": [
          {
            "title": "Character Classes (\\d, \\w, \\s, [abc])",
            "overview": "Match digits, word chars, whitespace, and custom sets.",
            "why": "Character Classes (\\d, \\w, \\s, [abc]) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: \\d matches 0-9, \\w matches letters/digits/_, \\s matches spaces/tabs.",
            "steps": [
              "Start with the core goal: Match digits, word chars, whitespace, and custom sets.",
              "Study the standard syntax pattern (`console.log('Room 404'.match(/\\d+/)[0]);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`404`).",
              "Avoid common pitfalls (Using . (any char) when you actually meant literal dot \\.), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Room 404'.match(/\\d+/)[0]);",
            "examples": [
              {
                "title": "Character Classes (\\d, \\w, \\s, [abc]) — Simple Example",
                "lang": "Regular Expressions",
                "code": "console.log('Room 404'.match(/\\d+/)[0]);",
                "output": "404",
                "lineByLine": [
                  "Line 1 (`console.log('Room 404'.match(/\\d+/)[0]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: \\d matches 0-9, \\w matches letters/digits/_, \\s matches spaces/tabs."
                ]
              }
            ],
            "useCases": [
              "Applying Character Classes (\\d, \\w, \\s, [abc]) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using . (any char) when you actually meant literal dot \\.. Fix: Negate sets with [^...] like [^,]+ to match up to the next comma."
            ],
            "bestPractices": [
              "Negate sets with [^...] like [^,]+ to match up to the next comma."
            ],
            "recap": "Character Classes (\\d, \\w, \\s, [abc]) lets you match digits, word chars, whitespace, and custom sets in Regular Expressions. Key rule to remember: Negate sets with [^...] like [^,]+ to match up to the next comma.",
            "practice": "Escape a literal dot '.' inside regex.",
            "solution": "\\."
          }
        ],
        "practicalTask": {
          "title": "Character Classes (\\d, \\w, \\s, [abc]) Practice",
          "goal": "Experiment with Character Classes (\\d, \\w, \\s, [abc]) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Character Classes (\\d, \\w, \\s, [abc]) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Room 404'.match(/\\d+/)[0]);",
          "expected": "404"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Character Classes (\\d, \\w, \\s, [abc])), which practice should you follow to avoid common mistakes?",
            "options": [
              "Negate sets with [^...] like [^,]+ to match up to the next comma.",
              "Using . (any char) when you actually meant literal dot \\..",
              "Skip testing edge cases and assume defaults handle Character Classes (\\d, \\w, \\s, [abc])",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Negate sets with [^...] like [^,]+ to match up to the next comma."
          }
        ]
      },
      {
        "title": "3. Anchors (^, $, \\b) & Boundaries",
        "summary": "Pin matches to string start, end, and word boundaries.",
        "lessons": [
          {
            "title": "Character Classes, Anchors & Groups",
            "overview": "Regex pairs literal characters with metacharacters: \\d (digit), \\w (word char), + (1 or more), ^ (start), $ (end).",
            "why": "Validating emails/IDs or pulling timestamps and IPs out of messy logs takes 1 line instead of 40 lines of string splitting.",
            "steps": [
              "Anchor validation patterns with ^ and $.",
              "Use raw strings r'...' in Python so backslashes aren't eaten.",
              "Use non-greedy .*? when matching shortest spans."
            ],
            "syntax": "^[a-zA-Z0-9_-]{3,16}$   // username 3-16 chars",
            "examples": [
              {
                "title": "Extracting Key=Value Pairs in JavaScript",
                "lang": "JavaScript",
                "code": "const log = 'user=asha status=200 ip=10.0.0.5';\nconst matches = [...log.matchAll(/(\\w+)=([\\w.]+)/g)];\nfor (const [, k, v] of matches) {\n  console.log(k, '->', v);\n}",
                "output": "user -> asha\nstatus -> 200\nip -> 10.0.0.5",
                "lineByLine": [
                  "Line 1 (`const log = 'user=asha status=200 ip=10.0.0.5';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const matches = [...log.matchAll(/(\\w+)=([\\w.]+)/g)];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`for (const [, k, v] of matches) {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`console.log(k, '->', v);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core JavaScript step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: (\\w+) captures the key; ([\\w.]+) captures alphanumeric values and IP dots."
                ]
              }
            ],
            "useCases": [
              "Form input validation",
              "SIEM log parsing & IOC extraction",
              "Code refactoring search/replace"
            ],
            "commonErrors": [
              "Forgetting ^ and $ in validation, allowing 'abc123!!!' to pass /[a-z0-9]+/. Fix: Never nest ambiguous quantifiers like (a+)+ on untrusted input (causes ReDoS slowdown)."
            ],
            "bestPractices": [
              "Never nest ambiguous quantifiers like (a+)+ on untrusted input (causes ReDoS slowdown)."
            ],
            "recap": "Anchor validation patterns with ^...$ and keep quantifiers simple and unambiguous.",
            "practice": "Write a regex matching dates formatted YYYY-MM-DD.",
            "solution": "^\\d{4}-\\d{2}-\\d{2}$"
          }
        ],
        "practicalTask": {
          "title": "Anchors (^, $, \\b) & Boundaries Mini-Task",
          "goal": "Practice Anchors (^, $, \\b) & Boundaries in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Character Classes, Anchors & Groups behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const log = 'user=asha status=200 ip=10.0.0.5';\nconst matches = [...log.matchAll(/(\\w+)=([\\w.]+)/g)];\nfor (const [, k, v] of matches) {\n  console.log(k, '->', v);\n}",
          "expected": "user -> asha\nstatus -> 200\nip -> 10.0.0.5"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Anchors (^, $, \\b) & Boundaries), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never nest ambiguous quantifiers like (a+)+ on untrusted input (causes ReDoS slowdown).",
              "Forgetting ^ and $ in validation, allowing 'abc123!!!' to pass /[a-z0-9]+/.",
              "Skip testing edge cases and assume defaults handle Anchors (^, $, \\b) & Boundaries",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never nest ambiguous quantifiers like (a+)+ on untrusted input (causes ReDoS slowdown)."
          }
        ]
      },
      {
        "title": "4. Quantifiers (*, +, ?, {m,n})",
        "summary": "Control repetition counts accurately.",
        "lessons": [
          {
            "title": "Quantifiers (*, +, ?, {m,n})",
            "overview": "Control repetition counts accurately.",
            "why": "Quantifiers (*, +, ?, {m,n}) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: + means 1+, * means 0+, ? means 0 or 1, {m,n} bounds exact counts.",
            "steps": [
              "Start with the core goal: Control repetition counts accurately.",
              "Study the standard syntax pattern (`console.log(/^\\d{4}$/.test('2026'), /^\\d{4}$/.test('26'));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true false`).",
              "Avoid common pitfalls (Using * when you require at least 1 character (+)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log(/^\\d{4}$/.test('2026'), /^\\d{4}$/.test('26'));",
            "examples": [
              {
                "title": "Quantifiers (*, +, ?, {m,n}) — Simple Example",
                "lang": "Regular Expressions",
                "code": "console.log(/^\\d{4}$/.test('2026'), /^\\d{4}$/.test('26'));",
                "output": "true false",
                "lineByLine": [
                  "Line 1 (`console.log(/^\\d{4}$/.test('2026'), /^\\d{4}$/.test('26'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: + means 1+, * means 0+, ? means 0 or 1, {m,n} bounds exact counts."
                ]
              }
            ],
            "useCases": [
              "Applying Quantifiers (*, +, ?, {m,n}) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using * when you require at least 1 character (+). Fix: Use {min,max} to limit username/ZIP lengths cleanly."
            ],
            "bestPractices": [
              "Use {min,max} to limit username/ZIP lengths cleanly."
            ],
            "recap": "Quantifiers (*, +, ?, {m,n}) lets you control repetition counts accurately in Regular Expressions. Key rule to remember: Use {min,max} to limit username/ZIP lengths cleanly.",
            "practice": "Match 2 or 3 digits.",
            "solution": "\\d{2,3}"
          }
        ],
        "practicalTask": {
          "title": "Quantifiers (*, +, ?, {m,n}) Practice",
          "goal": "Experiment with Quantifiers (*, +, ?, {m,n}) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Quantifiers (*, +, ?, {m,n}) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log(/^\\d{4}$/.test('2026'), /^\\d{4}$/.test('26'));",
          "expected": "true false"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Quantifiers (*, +, ?, {m,n})), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use {min,max} to limit username/ZIP lengths cleanly.",
              "Using * when you require at least 1 character (+).",
              "Skip testing edge cases and assume defaults handle Quantifiers (*, +, ?, {m,n})",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use {min,max} to limit username/ZIP lengths cleanly."
          }
        ]
      },
      {
        "title": "5. Greedy vs Lazy Quantifiers (* vs *?)",
        "summary": "Stop .* from swallowing too much text across closing quotes/tags.",
        "lessons": [
          {
            "title": "Greedy vs Lazy Quantifiers (* vs *?)",
            "overview": "Stop .* from swallowing too much text across closing quotes/tags.",
            "why": "Greedy vs Lazy Quantifiers (* vs *?) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Greedy .* matches to the last quote; lazy .*? stops at the first closing quote!",
            "steps": [
              "Start with the core goal: Stop .* from swallowing too much text across closing quotes/tags.",
              "Study the standard syntax pattern (`const s = '\"one\" and \"two\"';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`\"one\"`).",
              "Avoid common pitfalls (Using \"(.*)\" to extract quoted strings (matches from first quote to final quote on the line!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const s = '\"one\" and \"two\"';",
            "examples": [
              {
                "title": "Greedy vs Lazy Quantifiers (* vs *?) — Simple Example",
                "lang": "Regular Expressions",
                "code": "const s = '\"one\" and \"two\"';\nconsole.log(s.match(/\".*?\"/)[0]);",
                "output": "\"one\"",
                "lineByLine": [
                  "Line 1 (`const s = '\"one\" and \"two\"';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(s.match(/\".*?\"/)[0]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Greedy .* matches to the last quote; lazy .*? stops at the first closing quote!"
                ]
              }
            ],
            "useCases": [
              "Applying Greedy vs Lazy Quantifiers (* vs *?) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using \"(.*)\" to extract quoted strings (matches from first quote to final quote on the line!). Fix: Prefer negated class \"([^\"]*)\" which is even faster and safer than .*?."
            ],
            "bestPractices": [
              "Prefer negated class \"([^\"]*)\" which is even faster and safer than .*?."
            ],
            "recap": "Greedy vs Lazy Quantifiers (* vs *?) lets you stop .* from swallowing too much text across closing quotes/tags in Regular Expressions. Key rule to remember: Prefer negated class \"([^\"]*)\" which is even faster and safer than .*?.",
            "practice": "Make + quantifier non-greedy (lazy).",
            "solution": "+?"
          }
        ],
        "practicalTask": {
          "title": "Greedy vs Lazy Quantifiers (* vs *?) Practice",
          "goal": "Experiment with Greedy vs Lazy Quantifiers (* vs *?) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Greedy vs Lazy Quantifiers (* vs *?) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const s = '\"one\" and \"two\"';\nconsole.log(s.match(/\".*?\"/)[0]);",
          "expected": "\"one\""
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Greedy vs Lazy Quantifiers (* vs *?)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer negated class \"([^\"]*)\" which is even faster and safer than .*?.",
              "Using \"(.*)\" to extract quoted strings (matches from first quote to final quote on the line!).",
              "Skip testing edge cases and assume defaults handle Greedy vs Lazy Quantifiers (* vs *?)",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer negated class \"([^\"]*)\" which is even faster and safer than .*?."
          }
        ]
      },
      {
        "title": "6. Alternation (|) & Grouping ( )",
        "summary": "Combine alternatives cleanly inside parentheses.",
        "lessons": [
          {
            "title": "Alternation (|) & Grouping ( )",
            "overview": "Combine alternatives cleanly inside parentheses.",
            "why": "Alternation (|) & Grouping ( ) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Without parentheses, /^cat|dog$/ matches 'cat...' OR '...dog'!",
            "steps": [
              "Start with the core goal: Combine alternatives cleanly inside parentheses.",
              "Study the standard syntax pattern (`console.log(/^(cat|dog)$/.test('dog'));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Writing /^cat|dog$/ forgetting grouping parentheses), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log(/^(cat|dog)$/.test('dog'));",
            "examples": [
              {
                "title": "Alternation (|) & Grouping ( ) — Simple Example",
                "lang": "Regular Expressions",
                "code": "console.log(/^(cat|dog)$/.test('dog'));",
                "output": "true",
                "lineByLine": [
                  "Line 1 (`console.log(/^(cat|dog)$/.test('dog'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Without parentheses, /^cat|dog$/ matches 'cat...' OR '...dog'!"
                ]
              }
            ],
            "useCases": [
              "Applying Alternation (|) & Grouping ( ) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Writing /^cat|dog$/ forgetting grouping parentheses. Fix: Wrap every alternation inside (...) or (?:...)."
            ],
            "bestPractices": [
              "Wrap every alternation inside (...) or (?:...)."
            ],
            "recap": "Alternation (|) & Grouping ( ) lets you combine alternatives cleanly inside parentheses in Regular Expressions. Key rule to remember: Wrap every alternation inside (...) or (?:...).",
            "practice": "Match 'http' or 'https' cleanly.",
            "solution": "https?"
          }
        ],
        "practicalTask": {
          "title": "Alternation (|) & Grouping ( ) Practice",
          "goal": "Experiment with Alternation (|) & Grouping ( ) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Alternation (|) & Grouping ( ) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log(/^(cat|dog)$/.test('dog'));",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Alternation (|) & Grouping ( )), which practice should you follow to avoid common mistakes?",
            "options": [
              "Wrap every alternation inside (...) or (?:...).",
              "Writing /^cat|dog$/ forgetting grouping parentheses.",
              "Skip testing edge cases and assume defaults handle Alternation (|) & Grouping ( )",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Wrap every alternation inside (...) or (?:...)."
          }
        ]
      },
      {
        "title": "7. Capture Groups & Backreferences",
        "summary": "Extract sub-matches and reference earlier captured text.",
        "lessons": [
          {
            "title": "Capture Groups & Backreferences",
            "overview": "Extract sub-matches and reference earlier captured text.",
            "why": "Capture Groups & Backreferences is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Parentheses (...) capture values into match groups 1, 2, 3.",
            "steps": [
              "Start with the core goal: Extract sub-matches and reference earlier captured text.",
              "Study the standard syntax pattern (`const m = '2026-12-17'.match(/(\\d{4})-(\\d{2})-(\\d{2})/);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`2026 12 17`).",
              "Avoid common pitfalls (Confusing group 0 (whole match) with group 1 (first parentheses)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const m = '2026-12-17'.match(/(\\d{4})-(\\d{2})-(\\d{2})/);",
            "examples": [
              {
                "title": "Capture Groups & Backreferences — Simple Example",
                "lang": "Regular Expressions",
                "code": "const m = '2026-12-17'.match(/(\\d{4})-(\\d{2})-(\\d{2})/);\nconsole.log(m[1], m[2], m[3]);",
                "output": "2026 12 17",
                "lineByLine": [
                  "Line 1 (`const m = '2026-12-17'.match(/(\\d{4})-(\\d{2})-(\\d{2})/);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(m[1], m[2], m[3]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Parentheses (...) capture values into match groups 1, 2, 3."
                ]
              }
            ],
            "useCases": [
              "Applying Capture Groups & Backreferences in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Confusing group 0 (whole match) with group 1 (first parentheses). Fix: Use non-capturing (?:...) when grouping purely for precedence."
            ],
            "bestPractices": [
              "Use non-capturing (?:...) when grouping purely for precedence."
            ],
            "recap": "Capture Groups & Backreferences lets you extract sub-matches and reference earlier captured text in Regular Expressions. Key rule to remember: Use non-capturing (?:...) when grouping purely for precedence.",
            "practice": "Syntax for a non-capturing group?",
            "solution": "(?:pattern)"
          }
        ],
        "practicalTask": {
          "title": "Capture Groups & Backreferences Practice",
          "goal": "Experiment with Capture Groups & Backreferences in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Capture Groups & Backreferences behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const m = '2026-12-17'.match(/(\\d{4})-(\\d{2})-(\\d{2})/);\nconsole.log(m[1], m[2], m[3]);",
          "expected": "2026 12 17"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Capture Groups & Backreferences), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use non-capturing (?:...) when grouping purely for precedence.",
              "Confusing group 0 (whole match) with group 1 (first parentheses).",
              "Skip testing edge cases and assume defaults handle Capture Groups & Backreferences",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use non-capturing (?:...) when grouping purely for precedence."
          }
        ]
      },
      {
        "title": "8. Named Capture Groups (?<name>...)",
        "summary": "Make regex extraction self-documenting in JS and Python.",
        "lessons": [
          {
            "title": "Named Capture Groups (?<name>...)",
            "overview": "Make regex extraction self-documenting in JS and Python.",
            "why": "Named Capture Groups (?<name>...) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Named groups stay readable even if you add another group earlier in the regex.",
            "steps": [
              "Start with the core goal: Make regex extraction self-documenting in JS and Python.",
              "Study the standard syntax pattern (`const m = 'id=42'.match(/id=(?<id>\\d+)/);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`42`).",
              "Avoid common pitfalls (Forgetting Python uses (?P<name>...) while JS uses (?<name>...)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const m = 'id=42'.match(/id=(?<id>\\d+)/);",
            "examples": [
              {
                "title": "Named Capture Groups (?<name>...) — Simple Example",
                "lang": "Regular Expressions",
                "code": "const m = 'id=42'.match(/id=(?<id>\\d+)/);\nconsole.log(m.groups.id);",
                "output": "42",
                "lineByLine": [
                  "Line 1 (`const m = 'id=42'.match(/id=(?<id>\\d+)/);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(m.groups.id);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Named groups stay readable even if you add another group earlier in the regex."
                ]
              }
            ],
            "useCases": [
              "Applying Named Capture Groups (?<name>...) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Forgetting Python uses (?P<name>...) while JS uses (?<name>...). Fix: Use named groups on complex log parsers."
            ],
            "bestPractices": [
              "Use named groups on complex log parsers."
            ],
            "recap": "Named Capture Groups (?<name>...) lets you make regex extraction self-documenting in js and python in Regular Expressions. Key rule to remember: Use named groups on complex log parsers.",
            "practice": "Access named group 'year' in JS match m.",
            "solution": "m.groups.year"
          }
        ],
        "practicalTask": {
          "title": "Named Capture Groups (?<name>...) Practice",
          "goal": "Experiment with Named Capture Groups (?<name>...) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Named Capture Groups (?<name>...) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const m = 'id=42'.match(/id=(?<id>\\d+)/);\nconsole.log(m.groups.id);",
          "expected": "42"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Named Capture Groups (?<name>...)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use named groups on complex log parsers.",
              "Forgetting Python uses (?P<name>...) while JS uses (?<name>...).",
              "Skip testing edge cases and assume defaults handle Named Capture Groups (?<name>...)",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use named groups on complex log parsers."
          }
        ]
      },
      {
        "title": "9. Lookahead & Lookbehind Assertions",
        "summary": "Assert surrounding context without consuming those characters.",
        "lessons": [
          {
            "title": "Lookahead & Lookbehind Assertions",
            "overview": "Assert surrounding context without consuming those characters.",
            "why": "Lookahead & Lookbehind Assertions is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Positive lookbehind (?<=\\$) checks '$' precedes digits without including '$' in the match.",
            "steps": [
              "Start with the core goal: Assert surrounding context without consuming those characters.",
              "Study the standard syntax pattern (`console.log('$120'.match(/(?<=\\$)\\d+/)[0]);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`120`).",
              "Avoid common pitfalls (Assuming lookbehind works identically in very old IE browsers (modern JS ES2018+ & Python support it)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('$120'.match(/(?<=\\$)\\d+/)[0]);",
            "examples": [
              {
                "title": "Lookahead & Lookbehind Assertions — Simple Example",
                "lang": "Regular Expressions",
                "code": "console.log('$120'.match(/(?<=\\$)\\d+/)[0]);",
                "output": "120",
                "lineByLine": [
                  "Line 1 (`console.log('$120'.match(/(?<=\\$)\\d+/)[0]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Positive lookbehind (?<=\\$) checks '$' precedes digits without including '$' in the match."
                ]
              }
            ],
            "useCases": [
              "Applying Lookahead & Lookbehind Assertions in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Assuming lookbehind works identically in very old IE browsers (modern JS ES2018+ & Python support it). Fix: Use negative lookahead (?!...) to exclude specific words cleanly."
            ],
            "bestPractices": [
              "Use negative lookahead (?!...) to exclude specific words cleanly."
            ],
            "recap": "Lookahead & Lookbehind Assertions lets you assert surrounding context without consuming those characters in Regular Expressions. Key rule to remember: Use negative lookahead (?!...) to exclude specific words cleanly.",
            "practice": "Match 'foo' only if NOT followed by 'bar'.",
            "solution": "foo(?!bar)"
          }
        ],
        "practicalTask": {
          "title": "Lookahead & Lookbehind Assertions Practice",
          "goal": "Experiment with Lookahead & Lookbehind Assertions in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Lookahead & Lookbehind Assertions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('$120'.match(/(?<=\\$)\\d+/)[0]);",
          "expected": "120"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Lookahead & Lookbehind Assertions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use negative lookahead (?!...) to exclude specific words cleanly.",
              "Assuming lookbehind works identically in very old IE browsers (modern JS ES2018+ & Python support it).",
              "Skip testing edge cases and assume defaults handle Lookahead & Lookbehind Assertions",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use negative lookahead (?!...) to exclude specific words cleanly."
          }
        ]
      },
      {
        "title": "10. Multiline & DotAll Flags (m, s, g)",
        "summary": "Make ^/$ match line boundaries and '.' match newlines.",
        "lessons": [
          {
            "title": "Multiline & DotAll Flags (m, s, g)",
            "overview": "Make ^/$ match line boundaries and '.' match newlines.",
            "why": "Multiline & DotAll Flags (m, s, g) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: /m lets ^ and $ match start/end of every line; /s lets '.' match \\n.",
            "steps": [
              "Start with the core goal: Make ^/$ match line boundaries and '.' match newlines.",
              "Study the standard syntax pattern (`console.log('a\\nb'.match(/^b$/m)[0]);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`b`).",
              "Avoid common pitfalls (Calling /g regex.test() repeatedly in a loop (lastIndex advances and flips true/false!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('a\\nb'.match(/^b$/m)[0]);",
            "examples": [
              {
                "title": "Multiline & DotAll Flags (m, s, g) — Simple Example",
                "lang": "Regular Expressions",
                "code": "console.log('a\\nb'.match(/^b$/m)[0]);",
                "output": "b",
                "lineByLine": [
                  "Line 1 (`console.log('a\\nb'.match(/^b$/m)[0]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: /m lets ^ and $ match start/end of every line; /s lets '.' match \\n."
                ]
              }
            ],
            "useCases": [
              "Applying Multiline & DotAll Flags (m, s, g) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Calling /g regex.test() repeatedly in a loop (lastIndex advances and flips true/false!). Fix: Never put /g on a regex passed repeatedly to .test()."
            ],
            "bestPractices": [
              "Never put /g on a regex passed repeatedly to .test()."
            ],
            "recap": "Multiline & DotAll Flags (m, s, g) lets you make ^/$ match line boundaries and '.' match newlines in Regular Expressions. Key rule to remember: Never put /g on a regex passed repeatedly to .test().",
            "practice": "Why does /abc/g.test('abc') return false on the second call?",
            "solution": "The /g flag mutates regex.lastIndex after each match."
          }
        ],
        "practicalTask": {
          "title": "Multiline & DotAll Flags (m, s, g) Practice",
          "goal": "Experiment with Multiline & DotAll Flags (m, s, g) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Multiline & DotAll Flags (m, s, g) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('a\\nb'.match(/^b$/m)[0]);",
          "expected": "b"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Multiline & DotAll Flags (m, s, g)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never put /g on a regex passed repeatedly to .test().",
              "Calling /g regex.test() repeatedly in a loop (lastIndex advances and flips true/false!).",
              "Skip testing edge cases and assume defaults handle Multiline & DotAll Flags (m, s, g)",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never put /g on a regex passed repeatedly to .test()."
          }
        ]
      },
      {
        "title": "11. Regex in Python (re module)",
        "summary": "Use raw strings r'...' with re.search, findall, sub, and compile.",
        "lessons": [
          {
            "title": "Regex in Python (re module)",
            "overview": "Use raw strings r'...' with re.search, findall, sub, and compile.",
            "why": "Regex in Python (re module) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Raw strings r'...' prevent Python from interpreting \\b or \\d as string escapes.",
            "steps": [
              "Start with the core goal: Use raw strings r'...' with re.search, findall, sub, and compile.",
              "Study the standard syntax pattern (`import re`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`['12', '34']`).",
              "Avoid common pitfalls (Using re.match() expecting it to search anywhere (re.match only checks index 0—use re.search()!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import re",
            "examples": [
              {
                "title": "Regex in Python (re module) — Simple Example",
                "lang": "Regular Expressions",
                "code": "import re\nprint(re.findall(r'\\d+', 'a12 b34'))",
                "output": "['12', '34']",
                "lineByLine": [
                  "Line 1 (`import re`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`print(re.findall(r'\\d+', 'a12 b34'))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Raw strings r'...' prevent Python from interpreting \\b or \\d as string escapes."
                ]
              }
            ],
            "useCases": [
              "Applying Regex in Python (re module) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using re.match() expecting it to search anywhere (re.match only checks index 0—use re.search()!)."
            ],
            "bestPractices": [
              "Compile frequently reused patterns with re.compile()."
            ],
            "recap": "Regex in Python (re module) lets you use raw strings r'...' with re.search, findall, sub, and compile in Regular Expressions. Key rule to remember: Compile frequently reused patterns with re.compile().",
            "practice": "Difference between re.match and re.search in Python?",
            "solution": "re.match checks only the start of the string; re.search scans anywhere."
          }
        ],
        "practicalTask": {
          "title": "Regex in Python (re module) Practice",
          "goal": "Experiment with Regex in Python (re module) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Regex in Python (re module) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import re\nprint(re.findall(r'\\d+', 'a12 b34'))",
          "expected": "['12', '34']"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Regex in Python (re module)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Compile frequently reused patterns with re.compile().",
              "Using re.match() expecting it to search anywhere (re.match only checks index 0—use re.search()!).",
              "Skip testing edge cases and assume defaults handle Regex in Python (re module)",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Compile frequently reused patterns with re.compile()."
          }
        ]
      },
      {
        "title": "12. Regex in JavaScript (matchAll & replace)",
        "summary": "Use matchAll with /g and clean replacement callbacks.",
        "lessons": [
          {
            "title": "Regex in JavaScript (matchAll & replace)",
            "overview": "Use matchAll with /g and clean replacement callbacks.",
            "why": "Regex in JavaScript (matchAll & replace) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: matchAll returns all capture groups across every global match cleanly.",
            "steps": [
              "Start with the core goal: Use matchAll with /g and clean replacement callbacks.",
              "Study the standard syntax pattern (`console.log('a1 b2'.replace(/\\d/g, d => Number(d) * 10));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`a10 b20`).",
              "Avoid common pitfalls (Using string .match(/.../g) expecting capture groups (global match drops capture groups—use matchAll!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('a1 b2'.replace(/\\d/g, d => Number(d) * 10));",
            "examples": [
              {
                "title": "Regex in JavaScript (matchAll & replace) — Simple Example",
                "lang": "Regular Expressions",
                "code": "console.log('a1 b2'.replace(/\\d/g, d => Number(d) * 10));",
                "output": "a10 b20",
                "lineByLine": [
                  "Line 1 (`console.log('a1 b2'.replace(/\\d/g, d => Number(d) * 10));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: matchAll returns all capture groups across every global match cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Regex in JavaScript (matchAll & replace) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using string .match(/.../g) expecting capture groups (global match drops capture groups—use matchAll!)."
            ],
            "bestPractices": [
              "Use replaceAll or global regex /.../g cleanly."
            ],
            "recap": "Regex in JavaScript (matchAll & replace) lets you use matchall with /g and clean replacement callbacks in Regular Expressions. Key rule to remember: Use replaceAll or global regex /.../g cleanly.",
            "practice": "Method returning iterator of global matches WITH capture groups?",
            "solution": "str.matchAll(/pattern/g)"
          }
        ],
        "practicalTask": {
          "title": "Regex in JavaScript (matchAll & replace) Practice",
          "goal": "Experiment with Regex in JavaScript (matchAll & replace) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Regex in JavaScript (matchAll & replace) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('a1 b2'.replace(/\\d/g, d => Number(d) * 10));",
          "expected": "a10 b20"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Regex in JavaScript (matchAll & replace)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use replaceAll or global regex /.../g cleanly.",
              "Using string .match(/.../g) expecting capture groups (global match drops capture groups—use matchAll!).",
              "Skip testing edge cases and assume defaults handle Regex in JavaScript (matchAll & replace)",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use replaceAll or global regex /.../g cleanly."
          }
        ]
      },
      {
        "title": "13. Input Validation Patterns (Dates, Slugs, Passwords)",
        "summary": "Validate practical formats cleanly without rejecting valid emails!",
        "lessons": [
          {
            "title": "Input Validation Patterns (Dates, Slugs, Passwords)",
            "overview": "Validate practical formats cleanly without rejecting valid emails!",
            "why": "Input Validation Patterns (Dates, Slugs, Passwords) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Simple strict slug/date regexes prevent path traversal and messy URLs.",
            "steps": [
              "Start with the core goal: Validate practical formats cleanly without rejecting valid emails!.",
              "Study the standard syntax pattern (`const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Writing giant 500-char 'email regexes' that reject valid domains like user+tag@sub.co.uk), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;",
            "examples": [
              {
                "title": "Input Validation Patterns (Dates, Slugs, Passwords) — Simple Example",
                "lang": "Regular Expressions",
                "code": "const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;\nconsole.log(slug.test('tech-space-2026'));",
                "output": "true",
                "lineByLine": [
                  "Line 1 (`const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(slug.test('tech-space-2026'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Simple strict slug/date regexes prevent path traversal and messy URLs."
                ]
              }
            ],
            "useCases": [
              "Applying Input Validation Patterns (Dates, Slugs, Passwords) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Writing giant 500-char 'email regexes' that reject valid domains like user+tag@sub.co.uk. Fix: Keep email regex simple (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/) and verify via confirmation email."
            ],
            "bestPractices": [
              "Keep email regex simple (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/) and verify via confirmation email."
            ],
            "recap": "Input Validation Patterns (Dates, Slugs, Passwords) lets you validate practical formats cleanly without rejecting valid emails! in Regular Expressions. Key rule to remember: Keep email regex simple (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/) and verify via confirmation email.",
            "practice": "Test if string s is strictly 6 hex digits.",
            "solution": "/^[0-9a-fA-F]{6}$/.test(s)"
          }
        ],
        "practicalTask": {
          "title": "Input Validation Patterns (Dates, Slugs, Passwords) Practice",
          "goal": "Experiment with Input Validation Patterns (Dates, Slugs, Passwords) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Input Validation Patterns (Dates, Slugs, Passwords) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;\nconsole.log(slug.test('tech-space-2026'));",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Input Validation Patterns (Dates, Slugs, Passwords)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep email regex simple (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/) and verify via confirmation email.",
              "Writing giant 500-char 'email regexes' that reject valid domains like user+tag@sub.co.uk.",
              "Skip testing edge cases and assume defaults handle Input Validation Patterns (Dates, Slugs, Passwords)",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep email regex simple (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/) and verify via confirmation email."
          }
        ]
      },
      {
        "title": "14. Avoiding Catastrophic Backtracking (ReDoS)",
        "summary": "Keep quantifiers unambiguous so malicious inputs never hang CPU.",
        "lessons": [
          {
            "title": "Avoiding Catastrophic Backtracking (ReDoS)",
            "overview": "Keep quantifiers unambiguous so malicious inputs never hang CPU.",
            "why": "Avoiding Catastrophic Backtracking (ReDoS) is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Nested ambiguous quantifiers cause exponential backtracking on failing strings.",
            "steps": [
              "Start with the core goal: Keep quantifiers unambiguous so malicious inputs never hang CPU.",
              "Study the standard syntax pattern (`// BAD:  /^(a+)+$/  -> hangs on 'aaaaaaaaaaaaaaaaaaaaaaaa!'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Linear O(n) safe regex`).",
              "Avoid common pitfalls (Running nested (.*)* patterns on untrusted public form inputs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// BAD:  /^(a+)+$/  -> hangs on 'aaaaaaaaaaaaaaaaaaaaaaaa!'",
            "examples": [
              {
                "title": "Avoiding Catastrophic Backtracking (ReDoS) — Simple Example",
                "lang": "Regular Expressions",
                "code": "// BAD:  /^(a+)+$/  -> hangs on 'aaaaaaaaaaaaaaaaaaaaaaaa!'\n// GOOD: /^a+$/      -> linear O(n) time!",
                "output": "Linear O(n) safe regex",
                "lineByLine": [
                  "Line 1 (Comment): BAD:  /^(a+)+$/  -> hangs on 'aaaaaaaaaaaaaaaaaaaaaaaa!'",
                  "Line 2 (Comment): GOOD: /^a+$/      -> linear O(n) time!",
                  "Key takeaway: Nested ambiguous quantifiers cause exponential backtracking on failing strings."
                ]
              }
            ],
            "useCases": [
              "Applying Avoiding Catastrophic Backtracking (ReDoS) in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Running nested (.*)* patterns on untrusted public form inputs. Fix: Keep character classes disjoint and avoid nested +/* groups."
            ],
            "bestPractices": [
              "Keep character classes disjoint and avoid nested +/* groups."
            ],
            "recap": "Avoiding Catastrophic Backtracking (ReDoS) lets you keep quantifiers unambiguous so malicious inputs never hang cpu in Regular Expressions. Key rule to remember: Keep character classes disjoint and avoid nested +/* groups.",
            "practice": "What is ReDoS?",
            "solution": "Regular Expression Denial of Service caused by exponential backtracking."
          }
        ],
        "practicalTask": {
          "title": "Avoiding Catastrophic Backtracking (ReDoS) Practice",
          "goal": "Experiment with Avoiding Catastrophic Backtracking (ReDoS) in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how Avoiding Catastrophic Backtracking (ReDoS) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// BAD:  /^(a+)+$/  -> hangs on 'aaaaaaaaaaaaaaaaaaaaaaaa!'\n// GOOD: /^a+$/      -> linear O(n) time!",
          "expected": "Linear O(n) safe regex"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (Avoiding Catastrophic Backtracking (ReDoS)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep character classes disjoint and avoid nested +/* groups.",
              "Running nested (.*)* patterns on untrusted public form inputs.",
              "Skip testing edge cases and assume defaults handle Avoiding Catastrophic Backtracking (ReDoS)",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep character classes disjoint and avoid nested +/* groups."
          }
        ]
      },
      {
        "title": "15. When NOT to Use Regex",
        "summary": "Use real parsers for HTML, JSON, XML, and CSV!",
        "lessons": [
          {
            "title": "When NOT to Use Regex",
            "overview": "Use real parsers for HTML, JSON, XML, and CSV!",
            "why": "When NOT to Use Regex is an essential building block in Regular Expressions. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Nested balanced structures (HTML tags, JSON objects) break regex cleanly—use real parsers.",
            "steps": [
              "Start with the core goal: Use real parsers for HTML, JSON, XML, and CSV!.",
              "Study the standard syntax pattern (`console.log('Use DOMParser/JSON.parse for HTML/JSON; regex for flat tokens!');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Use DOMParser/JSON.parse for HTML/JSON; regex for flat tokens!`).",
              "Avoid common pitfalls (Trying to strip <script> tags with regex for security (use DOMPurify / HTML escaping!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Use DOMParser/JSON.parse for HTML/JSON; regex for flat tokens!');",
            "examples": [
              {
                "title": "When NOT to Use Regex — Simple Example",
                "lang": "Regular Expressions",
                "code": "console.log('Use DOMParser/JSON.parse for HTML/JSON; regex for flat tokens!');",
                "output": "Use DOMParser/JSON.parse for HTML/JSON; regex for flat tokens!",
                "lineByLine": [
                  "Line 1 (`console.log('Use DOMParser/JSON.parse for HTML/JSON; regex for flat tokens!');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Nested balanced structures (HTML tags, JSON objects) break regex cleanly—use real parsers."
                ]
              }
            ],
            "useCases": [
              "Applying When NOT to Use Regex in day-to-day Regular Expressions development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Trying to strip <script> tags with regex for security (use DOMPurify / HTML escaping!)."
            ],
            "bestPractices": [
              "Combine regex tokenization with proper parsers where structured nesting exists."
            ],
            "recap": "When NOT to Use Regex lets you use real parsers for html, json, xml, and csv! in Regular Expressions. Key rule to remember: Combine regex tokenization with proper parsers where structured nesting exists.",
            "practice": "Best tool to parse HTML or XML safely?",
            "solution": "A real DOM/XML parser (not regex)."
          }
        ],
        "practicalTask": {
          "title": "When NOT to Use Regex Practice",
          "goal": "Experiment with When NOT to Use Regex in Regular Expressions.",
          "steps": [
            "Read the lesson overview and trace how When NOT to Use Regex behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Use DOMParser/JSON.parse for HTML/JSON; regex for flat tokens!');",
          "expected": "Use DOMParser/JSON.parse for HTML/JSON; regex for flat tokens!"
        },
        "quiz": [
          {
            "q": "In Regular Expressions (When NOT to Use Regex), which practice should you follow to avoid common mistakes?",
            "options": [
              "Combine regex tokenization with proper parsers where structured nesting exists.",
              "Trying to strip <script> tags with regex for security (use DOMPurify / HTML escaping!).",
              "Skip testing edge cases and assume defaults handle When NOT to Use Regex",
              "Copy code blindly without checking Regular Expressions output or types"
            ],
            "answer": 0,
            "explain": "Correct! Combine regex tokenization with proper parsers where structured nesting exists."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "IOC & Log Pattern Extractor",
        "difficulty": "Beginner",
        "description": "Build a JS/Python utility extracting IPv4 addresses, domains, and SHA256 hashes from raw security reports.",
        "skills": [
          "Regex",
          "Capture Groups",
          "Set Deduplication"
        ],
        "requirements": [
          "Deduplicate extracted indicators.",
          "Use word boundaries \\b."
        ],
        "setup": "Runs directly in Techspace Playground.",
        "plan": [
          "Write patterns for IPv4 and SHA256 ([a-fA-F0-9]{64}).",
          "Run matchAll.",
          "Return sorted unique list."
        ],
        "starterCode": "const sha256 = /\\b[a-fA-F0-9]{64}\\b/g;",
        "explanation": "Word boundaries \\b ensure 65-char hex strings don't falsely match as 64-char hashes.",
        "expectedResult": "Clean IOC parser.",
        "extensions": [
          "Defang extracted URLs (http -> hxxp) for safe sharing."
        ]
      }
    ]
  },
  "network-security": {
    "id": "network-security",
    "title": "Network Security & Ethical Hacking",
    "category": "Cybersecurity",
    "difficulty": "Intermediate",
    "intro": "Learn defensive network architecture, TCP/IP fundamentals, TLS encryption, OWASP Top 10 web risks, and ethical vulnerability assessment.",
    "prerequisites": [
      "Basic networking & web familiarity"
    ],
    "outcomes": [
      "Explain TCP 3-way handshake, DNS, TLS, and firewalls",
      "Prevent OWASP Top 10 flaws (SQLi, XSS, Broken Access Control)",
      "Conduct authorized defensive security audits ethically"
    ],
    "modules": [
      {
        "title": "1. CIA Triad & Defense in Depth",
        "summary": "Apply Confidentiality, Integrity, Availability across layered controls.",
        "lessons": [
          {
            "title": "CIA Triad & Defense in Depth",
            "overview": "Apply Confidentiality, Integrity, Availability across layered controls.",
            "why": "CIA Triad & Defense in Depth is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Defense in depth means no single firewall or check is your only safeguard.",
            "steps": [
              "Start with the core goal: Apply Confidentiality, Integrity, Availability across layered controls.",
              "Study the standard syntax pattern (`console.log('CIA: Confidentiality, Integrity, Availability');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`CIA: Confidentiality, Integrity, Availability`).",
              "Avoid common pitfalls (Relying only on perimeter firewalls while leaving internal APIs unauthenticated), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('CIA: Confidentiality, Integrity, Availability');",
            "examples": [
              {
                "title": "CIA Triad & Defense in Depth — Simple Example",
                "lang": "Network Security",
                "code": "console.log('CIA: Confidentiality, Integrity, Availability');",
                "output": "CIA: Confidentiality, Integrity, Availability",
                "lineByLine": [
                  "Line 1 (`console.log('CIA: Confidentiality, Integrity, Availability');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Defense in depth means no single firewall or check is your only safeguard."
                ]
              }
            ],
            "useCases": [
              "Applying CIA Triad & Defense in Depth in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Relying only on perimeter firewalls while leaving internal APIs unauthenticated. Fix: Apply least privilege at network, host, app, and DB layers."
            ],
            "bestPractices": [
              "Apply least privilege at network, host, app, and DB layers."
            ],
            "recap": "CIA Triad & Defense in Depth lets you apply confidentiality, integrity, availability across layered controls in Network Security & Ethical Hacking. Key rule to remember: Apply least privilege at network, host, app, and DB layers.",
            "practice": "Three pillars of the CIA triad?",
            "solution": "Confidentiality, Integrity, Availability"
          }
        ],
        "practicalTask": {
          "title": "CIA Triad & Defense in Depth Practice",
          "goal": "Experiment with CIA Triad & Defense in Depth in Network Security.",
          "steps": [
            "Read the lesson overview and trace how CIA Triad & Defense in Depth behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('CIA: Confidentiality, Integrity, Availability');",
          "expected": "CIA: Confidentiality, Integrity, Availability"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (CIA Triad & Defense in Depth), which practice should you follow to avoid common mistakes?",
            "options": [
              "Apply least privilege at network, host, app, and DB layers.",
              "Relying only on perimeter firewalls while leaving internal APIs unauthenticated.",
              "Skip testing edge cases and assume defaults handle CIA Triad & Defense in Depth",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Apply least privilege at network, host, app, and DB layers."
          }
        ]
      },
      {
        "title": "2. TCP/IP, Ports & The 3-Way Handshake",
        "summary": "Understand IP addressing, subnets, common ports (22, 80, 443), and SYN/SYN-ACK/ACK.",
        "lessons": [
          {
            "title": "TCP/IP, Ports & The 3-Way Handshake",
            "overview": "Understand IP addressing, subnets, common ports (22, 80, 443), and SYN/SYN-ACK/ACK.",
            "why": "TCP/IP, Ports & The 3-Way Handshake is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Knowing standard ports lets you spot unexpected exposed services fast.",
            "steps": [
              "Start with the core goal: Understand IP addressing, subnets, common ports (22, 80, 443), and SYN/SYN-ACK/ACK.",
              "Study the standard syntax pattern (`console.log('SSH:22 | HTTP:80 | HTTPS:443 | Postgres:5432');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`SSH:22 | HTTP:80 | HTTPS:443 | Postgres:5432`).",
              "Avoid common pitfalls (Exposing database ports (5432/27017/6379) directly to 0.0.0.0/0 public internet), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('SSH:22 | HTTP:80 | HTTPS:443 | Postgres:5432');",
            "examples": [
              {
                "title": "TCP/IP, Ports & The 3-Way Handshake — Simple Example",
                "lang": "Network Security",
                "code": "console.log('SSH:22 | HTTP:80 | HTTPS:443 | Postgres:5432');",
                "output": "SSH:22 | HTTP:80 | HTTPS:443 | Postgres:5432",
                "lineByLine": [
                  "Line 1 (`console.log('SSH:22 | HTTP:80 | HTTPS:443 | Postgres:5432');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Knowing standard ports lets you spot unexpected exposed services fast."
                ]
              }
            ],
            "useCases": [
              "Applying TCP/IP, Ports & The 3-Way Handshake in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Exposing database ports (5432/27017/6379) directly to 0.0.0.0/0 public internet. Fix: Bind internal databases strictly to localhost or private VPC subnets."
            ],
            "bestPractices": [
              "Bind internal databases strictly to localhost or private VPC subnets."
            ],
            "recap": "TCP/IP, Ports & The 3-Way Handshake lets you understand ip addressing, subnets, common ports (22, 80, 443), and syn/syn-ack/ack in Network Security & Ethical Hacking. Key rule to remember: Bind internal databases strictly to localhost or private VPC subnets.",
            "practice": "Three packets of a TCP connection handshake?",
            "solution": "SYN -> SYN-ACK -> ACK"
          }
        ],
        "practicalTask": {
          "title": "TCP/IP, Ports & The 3-Way Handshake Practice",
          "goal": "Experiment with TCP/IP, Ports & The 3-Way Handshake in Network Security.",
          "steps": [
            "Read the lesson overview and trace how TCP/IP, Ports & The 3-Way Handshake behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('SSH:22 | HTTP:80 | HTTPS:443 | Postgres:5432');",
          "expected": "SSH:22 | HTTP:80 | HTTPS:443 | Postgres:5432"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (TCP/IP, Ports & The 3-Way Handshake), which practice should you follow to avoid common mistakes?",
            "options": [
              "Bind internal databases strictly to localhost or private VPC subnets.",
              "Exposing database ports (5432/27017/6379) directly to 0.0.0.0/0 public internet.",
              "Skip testing edge cases and assume defaults handle TCP/IP, Ports & The 3-Way Handshake",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Bind internal databases strictly to localhost or private VPC subnets."
          }
        ]
      },
      {
        "title": "3. DNS Security & Spoofing Risks",
        "summary": "Understand A/AAAA/MX/TXT records, DNSSEC, and SPF/DMARC.",
        "lessons": [
          {
            "title": "DNS Security & Spoofing Risks",
            "overview": "Understand A/AAAA/MX/TXT records, DNSSEC, and SPF/DMARC.",
            "why": "DNS Security & Spoofing Risks is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: DNS translates names to IPs; misconfigured DNS enables phishing or hijacking.",
            "steps": [
              "Start with the core goal: Understand A/AAAA/MX/TXT records, DNSSEC, and SPF/DMARC.",
              "Study the standard syntax pattern (`console.log('SPF + DKIM + DMARC protect domains against email spoofing');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`SPF + DKIM + DMARC protect domains against email spoofing`).",
              "Avoid common pitfalls (Leaving dangling CNAME records pointing to unclaimed cloud buckets/apps (subdomain takeover!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('SPF + DKIM + DMARC protect domains against email spoofing');",
            "examples": [
              {
                "title": "DNS Security & Spoofing Risks — Simple Example",
                "lang": "Network Security",
                "code": "console.log('SPF + DKIM + DMARC protect domains against email spoofing');",
                "output": "SPF + DKIM + DMARC protect domains against email spoofing",
                "lineByLine": [
                  "Line 1 (`console.log('SPF + DKIM + DMARC protect domains against email spoofing');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: DNS translates names to IPs; misconfigured DNS enables phishing or hijacking."
                ]
              }
            ],
            "useCases": [
              "Applying DNS Security & Spoofing Risks in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Leaving dangling CNAME records pointing to unclaimed cloud buckets/apps (subdomain takeover!). Fix: Clean up DNS CNAME records immediately when deleting cloud hosts."
            ],
            "bestPractices": [
              "Clean up DNS CNAME records immediately when deleting cloud hosts."
            ],
            "recap": "DNS Security & Spoofing Risks lets you understand a/aaaa/mx/txt records, dnssec, and spf/dmarc in Network Security & Ethical Hacking. Key rule to remember: Clean up DNS CNAME records immediately when deleting cloud hosts.",
            "practice": "Three DNS records defending email domains against spoofing?",
            "solution": "SPF, DKIM, DMARC"
          }
        ],
        "practicalTask": {
          "title": "DNS Security & Spoofing Risks Practice",
          "goal": "Experiment with DNS Security & Spoofing Risks in Network Security.",
          "steps": [
            "Read the lesson overview and trace how DNS Security & Spoofing Risks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('SPF + DKIM + DMARC protect domains against email spoofing');",
          "expected": "SPF + DKIM + DMARC protect domains against email spoofing"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (DNS Security & Spoofing Risks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Clean up DNS CNAME records immediately when deleting cloud hosts.",
              "Leaving dangling CNAME records pointing to unclaimed cloud buckets/apps (subdomain takeover!).",
              "Skip testing edge cases and assume defaults handle DNS Security & Spoofing Risks",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Clean up DNS CNAME records immediately when deleting cloud hosts."
          }
        ]
      },
      {
        "title": "4. HTTPS, TLS & Certificates",
        "summary": "Encrypt traffic in transit and verify server identity via TLS.",
        "lessons": [
          {
            "title": "HTTPS, TLS & Certificates",
            "overview": "Encrypt traffic in transit and verify server identity via TLS.",
            "why": "HTTPS, TLS & Certificates is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Without HTTPS, anyone on public Wi-Fi can read or tamper with packets.",
            "steps": [
              "Start with the core goal: Encrypt traffic in transit and verify server identity via TLS.",
              "Study the standard syntax pattern (`console.log('TLS encrypts traffic + verifies server via CA certificate');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`TLS encrypts traffic + verifies server via CA certificate`).",
              "Avoid common pitfalls (Disabling TLS verification (verify=False / NODE_TLS_REJECT_UNAUTHORIZED=0) in prod), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('TLS encrypts traffic + verifies server via CA certificate');",
            "examples": [
              {
                "title": "HTTPS, TLS & Certificates — Simple Example",
                "lang": "Network Security",
                "code": "console.log('TLS encrypts traffic + verifies server via CA certificate');",
                "output": "TLS encrypts traffic + verifies server via CA certificate",
                "lineByLine": [
                  "Line 1 (`console.log('TLS encrypts traffic + verifies server via CA certificate');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Without HTTPS, anyone on public Wi-Fi can read or tamper with packets."
                ]
              }
            ],
            "useCases": [
              "Applying HTTPS, TLS & Certificates in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Disabling TLS verification (verify=False / NODE_TLS_REJECT_UNAUTHORIZED=0) in prod. Fix: Use free automated TLS via Let's Encrypt / cloud load balancers + HSTS."
            ],
            "bestPractices": [
              "Use free automated TLS via Let's Encrypt / cloud load balancers + HSTS."
            ],
            "recap": "HTTPS, TLS & Certificates lets you encrypt traffic in transit and verify server identity via tls in Network Security & Ethical Hacking. Key rule to remember: Use free automated TLS via Let's Encrypt / cloud load balancers + HSTS.",
            "practice": "Why enable HSTS (Strict-Transport-Security)?",
            "solution": "Forces browsers to connect strictly over HTTPS."
          }
        ],
        "practicalTask": {
          "title": "HTTPS, TLS & Certificates Practice",
          "goal": "Experiment with HTTPS, TLS & Certificates in Network Security.",
          "steps": [
            "Read the lesson overview and trace how HTTPS, TLS & Certificates behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('TLS encrypts traffic + verifies server via CA certificate');",
          "expected": "TLS encrypts traffic + verifies server via CA certificate"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (HTTPS, TLS & Certificates), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use free automated TLS via Let's Encrypt / cloud load balancers + HSTS.",
              "Disabling TLS verification (verify=False / NODE_TLS_REJECT_UNAUTHORIZED=0) in prod.",
              "Skip testing edge cases and assume defaults handle HTTPS, TLS & Certificates",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use free automated TLS via Let's Encrypt / cloud load balancers + HSTS."
          }
        ]
      },
      {
        "title": "5. Firewalls, NAT & Network Segmentation",
        "summary": "Restrict inbound traffic to explicit allowlists with UFW/Security Groups.",
        "lessons": [
          {
            "title": "Firewalls, NAT & Network Segmentation",
            "overview": "Restrict inbound traffic to explicit allowlists with UFW/Security Groups.",
            "why": "Firewalls, NAT & Network Segmentation is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Segmentation stops lateral movement if one web server is compromised.",
            "steps": [
              "Start with the core goal: Restrict inbound traffic to explicit allowlists with UFW/Security Groups.",
              "Study the standard syntax pattern (`console.log('Default-deny inbound; allow only 443/80 + restricted SSH');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Default-deny inbound; allow only 443/80 + restricted SSH`).",
              "Avoid common pitfalls (Opening SSH port 22 to 0.0.0.0/0 with password auth enabled), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Default-deny inbound; allow only 443/80 + restricted SSH');",
            "examples": [
              {
                "title": "Firewalls, NAT & Network Segmentation — Simple Example",
                "lang": "Network Security",
                "code": "console.log('Default-deny inbound; allow only 443/80 + restricted SSH');",
                "output": "Default-deny inbound; allow only 443/80 + restricted SSH",
                "lineByLine": [
                  "Line 1 (`console.log('Default-deny inbound; allow only 443/80 + restricted SSH');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Segmentation stops lateral movement if one web server is compromised."
                ]
              }
            ],
            "useCases": [
              "Applying Firewalls, NAT & Network Segmentation in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Opening SSH port 22 to 0.0.0.0/0 with password auth enabled. Fix: Restrict admin/SSH access to VPN/bastion IPs and SSH keys."
            ],
            "bestPractices": [
              "Restrict admin/SSH access to VPN/bastion IPs and SSH keys."
            ],
            "recap": "Firewalls, NAT & Network Segmentation lets you restrict inbound traffic to explicit allowlists with ufw/security groups in Network Security & Ethical Hacking. Key rule to remember: Restrict admin/SSH access to VPN/bastion IPs and SSH keys.",
            "practice": "Default inbound policy for secure firewalls?",
            "solution": "Deny all by default, allow only required ports."
          }
        ],
        "practicalTask": {
          "title": "Firewalls, NAT & Network Segmentation Practice",
          "goal": "Experiment with Firewalls, NAT & Network Segmentation in Network Security.",
          "steps": [
            "Read the lesson overview and trace how Firewalls, NAT & Network Segmentation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Default-deny inbound; allow only 443/80 + restricted SSH');",
          "expected": "Default-deny inbound; allow only 443/80 + restricted SSH"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (Firewalls, NAT & Network Segmentation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Restrict admin/SSH access to VPN/bastion IPs and SSH keys.",
              "Opening SSH port 22 to 0.0.0.0/0 with password auth enabled.",
              "Skip testing edge cases and assume defaults handle Firewalls, NAT & Network Segmentation",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Restrict admin/SSH access to VPN/bastion IPs and SSH keys."
          }
        ]
      },
      {
        "title": "6. Hashing vs Encryption vs Encoding",
        "summary": "Choose SHA-256, Argon2/bcrypt, AES-GCM, and Base64 accurately.",
        "lessons": [
          {
            "title": "Hashing vs Encryption vs Encoding",
            "overview": "Choose SHA-256, Argon2/bcrypt, AES-GCM, and Base64 accurately.",
            "why": "Hashing vs Encryption vs Encoding is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Base64 reverses trivially; passwords need slow salted hashes (Argon2/bcrypt), not SHA-256.",
            "steps": [
              "Start with the core goal: Choose SHA-256, Argon2/bcrypt, AES-GCM, and Base64 accurately.",
              "Study the standard syntax pattern (`console.log('Base64 = encoding (NOT security!) | SHA256 = hash | AES = encryption');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Base64 = encoding (NOT security!) | SHA256 = hash | AES = encryption`).",
              "Avoid common pitfalls (Using Base64 or unsalted MD5/SHA1 to 'hide' secrets or passwords), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Base64 = encoding (NOT security!) | SHA256 = hash | AES = encryption');",
            "examples": [
              {
                "title": "Hashing vs Encryption vs Encoding — Simple Example",
                "lang": "Network Security",
                "code": "console.log('Base64 = encoding (NOT security!) | SHA256 = hash | AES = encryption');",
                "output": "Base64 = encoding (NOT security!) | SHA256 = hash | AES = encryption",
                "lineByLine": [
                  "Line 1 (`console.log('Base64 = encoding (NOT security!) | SHA256 = hash | AES = encryption');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Base64 reverses trivially; passwords need slow salted hashes (Argon2/bcrypt), not SHA-256."
                ]
              }
            ],
            "useCases": [
              "Applying Hashing vs Encryption vs Encoding in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using Base64 or unsalted MD5/SHA1 to 'hide' secrets or passwords. Fix: Use Argon2id or bcrypt for passwords, AES-256-GCM for encrypted data."
            ],
            "bestPractices": [
              "Use Argon2id or bcrypt for passwords, AES-256-GCM for encrypted data."
            ],
            "recap": "Hashing vs Encryption vs Encoding lets you choose sha-256, argon2/bcrypt, aes-gcm, and base64 accurately in Network Security & Ethical Hacking. Key rule to remember: Use Argon2id or bcrypt for passwords, AES-256-GCM for encrypted data.",
            "practice": "Is Base64 encryption?",
            "solution": "No—it is reversible encoding with zero secrecy."
          }
        ],
        "practicalTask": {
          "title": "Hashing vs Encryption vs Encoding Practice",
          "goal": "Experiment with Hashing vs Encryption vs Encoding in Network Security.",
          "steps": [
            "Read the lesson overview and trace how Hashing vs Encryption vs Encoding behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Base64 = encoding (NOT security!) | SHA256 = hash | AES = encryption');",
          "expected": "Base64 = encoding (NOT security!) | SHA256 = hash | AES = encryption"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (Hashing vs Encryption vs Encoding), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Argon2id or bcrypt for passwords, AES-256-GCM for encrypted data.",
              "Using Base64 or unsalted MD5/SHA1 to 'hide' secrets or passwords.",
              "Skip testing edge cases and assume defaults handle Hashing vs Encryption vs Encoding",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Argon2id or bcrypt for passwords, AES-256-GCM for encrypted data."
          }
        ]
      },
      {
        "title": "7. Authentication, MFA & Session Security",
        "summary": "Protect logins with rate limiting, MFA, and HttpOnly Secure cookies.",
        "lessons": [
          {
            "title": "Authentication, MFA & Session Security",
            "overview": "Protect logins with rate limiting, MFA, and HttpOnly Secure cookies.",
            "why": "Authentication, MFA & Session Security is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Even if XSS strikes, HttpOnly cookies cannot be read by document.cookie.",
            "steps": [
              "Start with the core goal: Protect logins with rate limiting, MFA, and HttpOnly Secure cookies.",
              "Study the standard syntax pattern (`// Cookie: Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`HttpOnly blocks JavaScript document.cookie theft`).",
              "Avoid common pitfalls (Storing long-lived admin tokens in readable localStorage with no expiry), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Cookie: Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax",
            "examples": [
              {
                "title": "Authentication, MFA & Session Security — Simple Example",
                "lang": "Network Security",
                "code": "// Cookie: Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax\nconsole.log('HttpOnly blocks JavaScript document.cookie theft');",
                "output": "HttpOnly blocks JavaScript document.cookie theft",
                "lineByLine": [
                  "Line 1 (Comment): Cookie: Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax",
                  "Line 2 (`console.log('HttpOnly blocks JavaScript document.cookie theft');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Even if XSS strikes, HttpOnly cookies cannot be read by document.cookie."
                ]
              }
            ],
            "useCases": [
              "Applying Authentication, MFA & Session Security in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Storing long-lived admin tokens in readable localStorage with no expiry. Fix: Add MFA on all admin/cloud/GitHub accounts."
            ],
            "bestPractices": [
              "Add MFA on all admin/cloud/GitHub accounts."
            ],
            "recap": "Authentication, MFA & Session Security lets you protect logins with rate limiting, mfa, and httponly secure cookies in Network Security & Ethical Hacking. Key rule to remember: Add MFA on all admin/cloud/GitHub accounts.",
            "practice": "Cookie flag blocking JS access via document.cookie?",
            "solution": "HttpOnly"
          }
        ],
        "practicalTask": {
          "title": "Authentication, MFA & Session Security Practice",
          "goal": "Experiment with Authentication, MFA & Session Security in Network Security.",
          "steps": [
            "Read the lesson overview and trace how Authentication, MFA & Session Security behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Cookie: Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax\nconsole.log('HttpOnly blocks JavaScript document.cookie theft');",
          "expected": "HttpOnly blocks JavaScript document.cookie theft"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (Authentication, MFA & Session Security), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add MFA on all admin/cloud/GitHub accounts.",
              "Storing long-lived admin tokens in readable localStorage with no expiry.",
              "Skip testing edge cases and assume defaults handle Authentication, MFA & Session Security",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add MFA on all admin/cloud/GitHub accounts."
          }
        ]
      },
      {
        "title": "8. OWASP Top 10: Access Control & Auth",
        "summary": "Prevent IDOR/BOLA by enforcing server-side resource ownership.",
        "lessons": [
          {
            "title": "Defending Against XSS, SQLi & Broken Access Control",
            "overview": "Most real breaches exploit missing authorization checks, unsanitized SQL concatenation, or unescaped HTML rendering (XSS).",
            "why": "Every full-stack developer and security engineer must build defense-in-depth directly into code and network perimeters.",
            "steps": [
              "Always verify authorization (does user A own resource X?) on the server.",
              "Use parameterized SQL queries.",
              "Escape untrusted text (textContent, not innerHTML) and enforce HTTPS/TLS."
            ],
            "syntax": "// Safe DOM rendering\nel.textContent = userInput; // NEVER el.innerHTML = userInput",
            "examples": [
              {
                "title": "Fixing Broken Object Level Authorization (BOLA)",
                "lang": "JavaScript (Defense)",
                "code": "// Vulnerable:\n// app.get('/api/notes/:id', (req, res) => Note.findById(req.params.id));\n\n// Secure: enforce ownership in the query\napp.get('/api/notes/:id', requireAuth, async (req, res) => {\n  const note = await Note.findOne({ _id: req.params.id, ownerId: req.user.id });\n  if (!note) return res.status(404).json({ error: 'Not found' });\n  res.json(note);\n});",
                "output": "Users can never read another user's private note by guessing numeric/UUID IDs.",
                "lineByLine": [
                  "Line 1 (Comment): Vulnerable:",
                  "Line 2 (Comment): app.get('/api/notes/:id', (req, res) => Note.findById(req.params.id));",
                  "Line 3 (Comment): Secure: enforce ownership in the query",
                  "Line 4 (`app.get('/api/notes/:id', requireAuth, async (req, res) => {`): Executes a core JavaScript (Defense) step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`const note = await Note.findOne({ _id: req.params.id, ownerId: req.user.id });`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 6 (`if (!note) return res.status(404).json({ error: 'Not found' });`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Key takeaway: Scoping queries by ownerId: req.user.id closes IDOR/BOLA vulnerabilities cleanly."
                ]
              }
            ],
            "useCases": [
              "Web app security reviews",
              "Authorized penetration testing labs",
              "Hardening APIs"
            ],
            "commonErrors": [
              "Hiding admin buttons only in frontend React/JS without checking roles on the backend API. Fix: Only test systems you own or have explicit written authorization to test."
            ],
            "bestPractices": [
              "Only test systems you own or have explicit written authorization to test."
            ],
            "recap": "Enforce server-side authorization, parameterized queries, output escaping, and least privilege.",
            "practice": "Why is textContent safer than innerHTML when displaying user comments?",
            "solution": "textContent treats <script> tags as plain literal text instead of executing HTML/JS."
          }
        ],
        "practicalTask": {
          "title": "OWASP Top 10: Access Control & Auth Mini-Task",
          "goal": "Practice OWASP Top 10: Access Control & Auth in Network Security.",
          "steps": [
            "Read the lesson overview and trace how Defending Against XSS, SQLi & Broken Access Control behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Vulnerable:\n// app.get('/api/notes/:id', (req, res) => Note.findById(req.params.id));\n\n// Secure: enforce ownership in the query\napp.get('/api/notes/:id', requireAuth, async (req, res) => {\n  const note = await Note.findOne({ _id: req.params.id, ownerId: req.user.id });\n  if (!note) return res.status(404).json({ error: 'Not found' });\n  res.json(note);\n});",
          "expected": "Users can never read another user's private note by guessing numeric/UUID IDs."
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (OWASP Top 10: Access Control & Auth), which practice should you follow to avoid common mistakes?",
            "options": [
              "Only test systems you own or have explicit written authorization to test.",
              "Hiding admin buttons only in frontend React/JS without checking roles on the backend API.",
              "Skip testing edge cases and assume defaults handle OWASP Top 10: Access Control & Auth",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Only test systems you own or have explicit written authorization to test."
          }
        ]
      },
      {
        "title": "9. OWASP Top 10: Injection (SQLi & Command Injection)",
        "summary": "Separate code from data using parameterized queries and execFile arrays.",
        "lessons": [
          {
            "title": "OWASP Top 10: Injection (SQLi & Command Injection)",
            "overview": "Separate code from data using parameterized queries and execFile arrays.",
            "why": "OWASP Top 10: Injection (SQLi & Command Injection) is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Injection happens whenever untrusted input alters SQL or shell syntax.",
            "steps": [
              "Start with the core goal: Separate code from data using parameterized queries and execFile arrays.",
              "Study the standard syntax pattern (`// Always use ? / $1 SQL placeholders—never string concatenation!`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Zero SQL injection regardless of special characters in input`).",
              "Avoid common pitfalls (Blacklisting quotes ' or words like SELECT instead of parameterizing), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Always use ? / $1 SQL placeholders—never string concatenation!",
            "examples": [
              {
                "title": "OWASP Top 10: Injection (SQLi & Command Injection) — Simple Example",
                "lang": "Network Security",
                "code": "// Always use ? / $1 SQL placeholders—never string concatenation!",
                "output": "Zero SQL injection regardless of special characters in input",
                "lineByLine": [
                  "Line 1 (Comment): Always use ? / $1 SQL placeholders—never string concatenation!",
                  "Key takeaway: Injection happens whenever untrusted input alters SQL or shell syntax."
                ]
              }
            ],
            "useCases": [
              "Applying OWASP Top 10: Injection (SQLi & Command Injection) in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Blacklisting quotes ' or words like SELECT instead of parameterizing."
            ],
            "bestPractices": [
              "Apply the same rule to OS commands: never pass user strings to shell=True."
            ],
            "recap": "OWASP Top 10: Injection (SQLi & Command Injection) lets you separate code from data using parameterized queries and execfile arrays in Network Security & Ethical Hacking. Key rule to remember: Apply the same rule to OS commands: never pass user strings to shell=True.",
            "practice": "Only reliable defense against SQL injection?",
            "solution": "Parameterized queries / prepared statements."
          }
        ],
        "practicalTask": {
          "title": "OWASP Top 10: Injection (SQLi & Command Injection) Practice",
          "goal": "Experiment with OWASP Top 10: Injection (SQLi & Command Injection) in Network Security.",
          "steps": [
            "Read the lesson overview and trace how OWASP Top 10: Injection (SQLi & Command Injection) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Always use ? / $1 SQL placeholders—never string concatenation!",
          "expected": "Zero SQL injection regardless of special characters in input"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (OWASP Top 10: Injection (SQLi & Command Injection)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Apply the same rule to OS commands: never pass user strings to shell=True.",
              "Blacklisting quotes ' or words like SELECT instead of parameterizing.",
              "Skip testing edge cases and assume defaults handle OWASP Top 10: Injection (SQLi & Command Injection)",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Apply the same rule to OS commands: never pass user strings to shell=True."
          }
        ]
      },
      {
        "title": "10. OWASP Top 10: XSS & Content Security Policy",
        "summary": "Escape outputs by context and deploy CSP headers.",
        "lessons": [
          {
            "title": "OWASP Top 10: XSS & Content Security Policy",
            "overview": "Escape outputs by context and deploy CSP headers.",
            "why": "OWASP Top 10: XSS & Content Security Policy is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Context-aware output encoding stops reflected, stored, and DOM XSS.",
            "steps": [
              "Start with the core goal: Escape outputs by context and deploy CSP headers.",
              "Study the standard syntax pattern (`const safeText = '<script>alert(1)</script>';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays literal text safely without running script`).",
              "Avoid common pitfalls (Using innerHTML or React dangerouslySetInnerHTML with user strings), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const safeText = '<script>alert(1)</script>';",
            "examples": [
              {
                "title": "OWASP Top 10: XSS & Content Security Policy — Simple Example",
                "lang": "Network Security",
                "code": "const safeText = '<script>alert(1)</script>';\n// Render with el.textContent = safeText (never el.innerHTML!)",
                "output": "Displays literal text safely without running script",
                "lineByLine": [
                  "Line 1 (`const safeText = '<script>alert(1)</script>';`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (Comment): Render with el.textContent = safeText (never el.innerHTML!)",
                  "Key takeaway: Context-aware output encoding stops reflected, stored, and DOM XSS."
                ]
              }
            ],
            "useCases": [
              "Applying OWASP Top 10: XSS & Content Security Policy in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Using innerHTML or React dangerouslySetInnerHTML with user strings. Fix: Add Content-Security-Policy headers to block inline script execution."
            ],
            "bestPractices": [
              "Add Content-Security-Policy headers to block inline script execution."
            ],
            "recap": "OWASP Top 10: XSS & Content Security Policy lets you escape outputs by context and deploy csp headers in Network Security & Ethical Hacking. Key rule to remember: Add Content-Security-Policy headers to block inline script execution.",
            "practice": "Header restricting where scripts can load and execute?",
            "solution": "Content-Security-Policy (CSP)"
          }
        ],
        "practicalTask": {
          "title": "OWASP Top 10: XSS & Content Security Policy Practice",
          "goal": "Experiment with OWASP Top 10: XSS & Content Security Policy in Network Security.",
          "steps": [
            "Read the lesson overview and trace how OWASP Top 10: XSS & Content Security Policy behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const safeText = '<script>alert(1)</script>';\n// Render with el.textContent = safeText (never el.innerHTML!)",
          "expected": "Displays literal text safely without running script"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (OWASP Top 10: XSS & Content Security Policy), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add Content-Security-Policy headers to block inline script execution.",
              "Using innerHTML or React dangerouslySetInnerHTML with user strings.",
              "Skip testing edge cases and assume defaults handle OWASP Top 10: XSS & Content Security Policy",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add Content-Security-Policy headers to block inline script execution."
          }
        ]
      },
      {
        "title": "11. CSRF & CORS Misconfigurations",
        "summary": "Defend state-changing endpoints against forged cross-site requests.",
        "lessons": [
          {
            "title": "CSRF & CORS Misconfigurations",
            "overview": "Defend state-changing endpoints against forged cross-site requests.",
            "why": "CSRF & CORS Misconfigurations is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prevents malicious sites from triggering bank/account transfers via your open session.",
            "steps": [
              "Start with the core goal: Defend state-changing endpoints against forged cross-site requests.",
              "Study the standard syntax pattern (`console.log('SameSite=Lax/Strict cookies + CSRF tokens + strict CORS origins');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`SameSite=Lax/Strict cookies + CSRF tokens + strict CORS origins`).",
              "Avoid common pitfalls (Returning Access-Control-Allow-Origin: * with Access-Control-Allow-Credentials: true), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('SameSite=Lax/Strict cookies + CSRF tokens + strict CORS origins');",
            "examples": [
              {
                "title": "CSRF & CORS Misconfigurations — Simple Example",
                "lang": "Network Security",
                "code": "console.log('SameSite=Lax/Strict cookies + CSRF tokens + strict CORS origins');",
                "output": "SameSite=Lax/Strict cookies + CSRF tokens + strict CORS origins",
                "lineByLine": [
                  "Line 1 (`console.log('SameSite=Lax/Strict cookies + CSRF tokens + strict CORS origins');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Prevents malicious sites from triggering bank/account transfers via your open session."
                ]
              }
            ],
            "useCases": [
              "Applying CSRF & CORS Misconfigurations in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Returning Access-Control-Allow-Origin: * with Access-Control-Allow-Credentials: true. Fix: Never mutate state via GET requests."
            ],
            "bestPractices": [
              "Never mutate state via GET requests."
            ],
            "recap": "CSRF & CORS Misconfigurations lets you defend state-changing endpoints against forged cross-site requests in Network Security & Ethical Hacking. Key rule to remember: Never mutate state via GET requests.",
            "practice": "Cookie attribute mitigating CSRF by default in modern browsers?",
            "solution": "SameSite=Lax / Strict"
          }
        ],
        "practicalTask": {
          "title": "CSRF & CORS Misconfigurations Practice",
          "goal": "Experiment with CSRF & CORS Misconfigurations in Network Security.",
          "steps": [
            "Read the lesson overview and trace how CSRF & CORS Misconfigurations behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('SameSite=Lax/Strict cookies + CSRF tokens + strict CORS origins');",
          "expected": "SameSite=Lax/Strict cookies + CSRF tokens + strict CORS origins"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (CSRF & CORS Misconfigurations), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never mutate state via GET requests.",
              "Returning Access-Control-Allow-Origin: * with Access-Control-Allow-Credentials: true.",
              "Skip testing edge cases and assume defaults handle CSRF & CORS Misconfigurations",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never mutate state via GET requests."
          }
        ]
      },
      {
        "title": "12. Packet Inspection & Diagnostics (Wireshark / tcpdump)",
        "summary": "Read DNS, TCP, and TLS handshakes in packet captures.",
        "lessons": [
          {
            "title": "Packet Inspection & Diagnostics (Wireshark / tcpdump)",
            "overview": "Read DNS, TCP, and TLS handshakes in packet captures.",
            "why": "Packet Inspection & Diagnostics (Wireshark / tcpdump) is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Packet captures prove whether traffic is truly encrypted or misrouted.",
            "steps": [
              "Start with the core goal: Read DNS, TCP, and TLS handshakes in packet captures.",
              "Study the standard syntax pattern (`# tcpdump -i any port 443 -c 10`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Inspect headers/handshakes safely on authorized networks`).",
              "Avoid common pitfalls (Capturing traffic on networks you don't own or lack written permission for), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# tcpdump -i any port 443 -c 10",
            "examples": [
              {
                "title": "Packet Inspection & Diagnostics (Wireshark / tcpdump) — Simple Example",
                "lang": "Network Security",
                "code": "# tcpdump -i any port 443 -c 10\nconsole.log('Inspect headers/handshakes safely on authorized networks')",
                "output": "Inspect headers/handshakes safely on authorized networks",
                "lineByLine": [
                  "Line 1 (Comment): tcpdump -i any port 443 -c 10",
                  "Line 2 (`console.log('Inspect headers/handshakes safely on authorized networks')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Packet captures prove whether traffic is truly encrypted or misrouted."
                ]
              }
            ],
            "useCases": [
              "Applying Packet Inspection & Diagnostics (Wireshark / tcpdump) in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Capturing traffic on networks you don't own or lack written permission for. Fix: Use Wireshark display filters like `tcp.port == 443 && ip.addr == ...`."
            ],
            "bestPractices": [
              "Use Wireshark display filters like `tcp.port == 443 && ip.addr == ...`."
            ],
            "recap": "Packet Inspection & Diagnostics (Wireshark / tcpdump) lets you read dns, tcp, and tls handshakes in packet captures in Network Security & Ethical Hacking. Key rule to remember: Use Wireshark display filters like `tcp.port == 443 && ip.addr == ...`.",
            "practice": "CLI packet capture tool built into Linux?",
            "solution": "tcpdump"
          }
        ],
        "practicalTask": {
          "title": "Packet Inspection & Diagnostics (Wireshark / tcpdump) Practice",
          "goal": "Experiment with Packet Inspection & Diagnostics (Wireshark / tcpdump) in Network Security.",
          "steps": [
            "Read the lesson overview and trace how Packet Inspection & Diagnostics (Wireshark / tcpdump) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# tcpdump -i any port 443 -c 10\nconsole.log('Inspect headers/handshakes safely on authorized networks')",
          "expected": "Inspect headers/handshakes safely on authorized networks"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (Packet Inspection & Diagnostics (Wireshark / tcpdump)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Wireshark display filters like `tcp.port == 443 && ip.addr == ...`.",
              "Capturing traffic on networks you don't own or lack written permission for.",
              "Skip testing edge cases and assume defaults handle Packet Inspection & Diagnostics (Wireshark / tcpdump)",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Wireshark display filters like `tcp.port == 443 && ip.addr == ...`."
          }
        ]
      },
      {
        "title": "13. Vulnerability Scanning & Dependency Hygiene",
        "summary": "Keep dependencies patched with npm audit / pip-audit / Dependabot.",
        "lessons": [
          {
            "title": "Vulnerability Scanning & Dependency Hygiene",
            "overview": "Keep dependencies patched with npm audit / pip-audit / Dependabot.",
            "why": "Vulnerability Scanning & Dependency Hygiene is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Most modern breaches exploit known unpatched libraries, not zero-days.",
            "steps": [
              "Start with the core goal: Keep dependencies patched with npm audit / pip-audit / Dependabot.",
              "Study the standard syntax pattern (`# npm audit --omit=dev`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Patch known CVEs in third-party packages early`).",
              "Avoid common pitfalls (Ignoring hundreds of critical CVE alerts in package-lock.json), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# npm audit --omit=dev",
            "examples": [
              {
                "title": "Vulnerability Scanning & Dependency Hygiene — Simple Example",
                "lang": "Network Security",
                "code": "# npm audit --omit=dev\nconsole.log('Patch known CVEs in third-party packages early')",
                "output": "Patch known CVEs in third-party packages early",
                "lineByLine": [
                  "Line 1 (Comment): npm audit --omit=dev",
                  "Line 2 (`console.log('Patch known CVEs in third-party packages early')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Most modern breaches exploit known unpatched libraries, not zero-days."
                ]
              }
            ],
            "useCases": [
              "Applying Vulnerability Scanning & Dependency Hygiene in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Ignoring hundreds of critical CVE alerts in package-lock.json. Fix: Enable GitHub Dependabot alerts and secret scanning on every repo."
            ],
            "bestPractices": [
              "Enable GitHub Dependabot alerts and secret scanning on every repo."
            ],
            "recap": "Vulnerability Scanning & Dependency Hygiene lets you keep dependencies patched with npm audit / pip-audit / dependabot in Network Security & Ethical Hacking. Key rule to remember: Enable GitHub Dependabot alerts and secret scanning on every repo.",
            "practice": "Command auditing Node dependencies for known CVEs?",
            "solution": "npm audit"
          }
        ],
        "practicalTask": {
          "title": "Vulnerability Scanning & Dependency Hygiene Practice",
          "goal": "Experiment with Vulnerability Scanning & Dependency Hygiene in Network Security.",
          "steps": [
            "Read the lesson overview and trace how Vulnerability Scanning & Dependency Hygiene behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# npm audit --omit=dev\nconsole.log('Patch known CVEs in third-party packages early')",
          "expected": "Patch known CVEs in third-party packages early"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (Vulnerability Scanning & Dependency Hygiene), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable GitHub Dependabot alerts and secret scanning on every repo.",
              "Ignoring hundreds of critical CVE alerts in package-lock.json.",
              "Skip testing edge cases and assume defaults handle Vulnerability Scanning & Dependency Hygiene",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable GitHub Dependabot alerts and secret scanning on every repo."
          }
        ]
      },
      {
        "title": "14. Secret Management & Zero-Key Frontends",
        "summary": "Keep API keys, DB passwords, and tokens strictly off frontend repos.",
        "lessons": [
          {
            "title": "Secret Management & Zero-Key Frontends",
            "overview": "Keep API keys, DB passwords, and tokens strictly off frontend repos.",
            "why": "Secret Management & Zero-Key Frontends is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Anyone can open DevTools or git history to steal keys committed once.",
            "steps": [
              "Start with the core goal: Keep API keys, DB passwords, and tokens strictly off frontend repos.",
              "Study the standard syntax pattern (`console.log('Use server .env + .gitignore + backend proxy for API keys');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Use server .env + .gitignore + backend proxy for API keys`).",
              "Avoid common pitfalls (Hardcoding GEMINI_API_KEY or AWS keys inside browser JavaScript), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Use server .env + .gitignore + backend proxy for API keys');",
            "examples": [
              {
                "title": "Secret Management & Zero-Key Frontends — Simple Example",
                "lang": "Network Security",
                "code": "console.log('Use server .env + .gitignore + backend proxy for API keys');",
                "output": "Use server .env + .gitignore + backend proxy for API keys",
                "lineByLine": [
                  "Line 1 (`console.log('Use server .env + .gitignore + backend proxy for API keys');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Anyone can open DevTools or git history to steal keys committed once."
                ]
              }
            ],
            "useCases": [
              "Applying Secret Management & Zero-Key Frontends in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Hardcoding GEMINI_API_KEY or AWS keys inside browser JavaScript. Fix: Rotate any key immediately if ever committed to Git."
            ],
            "bestPractices": [
              "Rotate any key immediately if ever committed to Git."
            ],
            "recap": "Secret Management & Zero-Key Frontends lets you keep api keys, db passwords, and tokens strictly off frontend repos in Network Security & Ethical Hacking. Key rule to remember: Rotate any key immediately if ever committed to Git.",
            "practice": "If a secret is accidentally pushed to GitHub, what must you do?",
            "solution": "Revoke/rotate the key immediately (deleting in a new commit isn't enough!)."
          }
        ],
        "practicalTask": {
          "title": "Secret Management & Zero-Key Frontends Practice",
          "goal": "Experiment with Secret Management & Zero-Key Frontends in Network Security.",
          "steps": [
            "Read the lesson overview and trace how Secret Management & Zero-Key Frontends behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Use server .env + .gitignore + backend proxy for API keys');",
          "expected": "Use server .env + .gitignore + backend proxy for API keys"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (Secret Management & Zero-Key Frontends), which practice should you follow to avoid common mistakes?",
            "options": [
              "Rotate any key immediately if ever committed to Git.",
              "Hardcoding GEMINI_API_KEY or AWS keys inside browser JavaScript.",
              "Skip testing edge cases and assume defaults handle Secret Management & Zero-Key Frontends",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Rotate any key immediately if ever committed to Git."
          }
        ]
      },
      {
        "title": "15. Authorized Ethical Hacking & Incident Response",
        "summary": "Follow responsible disclosure, lab isolation, and IR containment steps.",
        "lessons": [
          {
            "title": "Authorized Ethical Hacking & Incident Response",
            "overview": "Follow responsible disclosure, lab isolation, and IR containment steps.",
            "why": "Authorized Ethical Hacking & Incident Response is an essential building block in Network Security & Ethical Hacking. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Security engineers work strictly within legal authorization scopes (own labs, bug bounties, written contracts).",
            "steps": [
              "Start with the core goal: Follow responsible disclosure, lab isolation, and IR containment steps.",
              "Study the standard syntax pattern (`console.log('Identify -> Contain -> Eradicate -> Recover -> Lessons Learned');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Identify -> Contain -> Eradicate -> Recover -> Lessons Learned`).",
              "Avoid common pitfalls (Scanning or probing external websites without explicit written authorization), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Identify -> Contain -> Eradicate -> Recover -> Lessons Learned');",
            "examples": [
              {
                "title": "Authorized Ethical Hacking & Incident Response — Simple Example",
                "lang": "Network Security",
                "code": "console.log('Identify -> Contain -> Eradicate -> Recover -> Lessons Learned');",
                "output": "Identify -> Contain -> Eradicate -> Recover -> Lessons Learned",
                "lineByLine": [
                  "Line 1 (`console.log('Identify -> Contain -> Eradicate -> Recover -> Lessons Learned');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Security engineers work strictly within legal authorization scopes (own labs, bug bounties, written contracts)."
                ]
              }
            ],
            "useCases": [
              "Applying Authorized Ethical Hacking & Incident Response in day-to-day Network Security & Ethical Hacking development",
              "Writing precise detection rules and audit queries that catch suspicious activity with low false positives",
              "Hardening application configurations, authentication checks, and network boundaries proactively"
            ],
            "commonErrors": [
              "Scanning or probing external websites without explicit written authorization. Fix: Practice ethically on local VMs, Hack The Box, TryHackMe, and OWASP Juice Shop."
            ],
            "bestPractices": [
              "Practice ethically on local VMs, Hack The Box, TryHackMe, and OWASP Juice Shop."
            ],
            "recap": "Authorized Ethical Hacking & Incident Response lets you follow responsible disclosure, lab isolation, and ir containment steps in Network Security & Ethical Hacking. Key rule to remember: Practice ethically on local VMs, Hack The Box, TryHackMe, and OWASP Juice Shop.",
            "practice": "First technical containment priority during an active host compromise?",
            "solution": "Isolate the affected host/credentials while preserving forensic logs."
          }
        ],
        "practicalTask": {
          "title": "Authorized Ethical Hacking & Incident Response Practice",
          "goal": "Experiment with Authorized Ethical Hacking & Incident Response in Network Security.",
          "steps": [
            "Read the lesson overview and trace how Authorized Ethical Hacking & Incident Response behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Identify -> Contain -> Eradicate -> Recover -> Lessons Learned');",
          "expected": "Identify -> Contain -> Eradicate -> Recover -> Lessons Learned"
        },
        "quiz": [
          {
            "q": "In Network Security & Ethical Hacking (Authorized Ethical Hacking & Incident Response), which practice should you follow to avoid common mistakes?",
            "options": [
              "Practice ethically on local VMs, Hack The Box, TryHackMe, and OWASP Juice Shop.",
              "Scanning or probing external websites without explicit written authorization.",
              "Skip testing edge cases and assume defaults handle Authorized Ethical Hacking & Incident Response",
              "Copy code blindly without checking Network Security & Ethical Hacking output or types"
            ],
            "answer": 0,
            "explain": "Correct! Practice ethically on local VMs, Hack The Box, TryHackMe, and OWASP Juice Shop."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "OWASP Hardening Checklist & Express Audit",
        "difficulty": "Intermediate",
        "description": "Audit a sample Express app for XSS, missing rate-limits, CORS wildcards, and add Helmet + validation fixes.",
        "skills": [
          "OWASP Top 10",
          "Helmet",
          "Rate Limiting",
          "Input Validation"
        ],
        "requirements": [
          "Fix 4 seeded vulnerabilities.",
          "Document each fix clearly."
        ],
        "setup": "Node.js Express local lab.",
        "plan": [
          "Add helmet().",
          "Restrict CORS origin.",
          "Add express-rate-limit."
        ],
        "starterCode": "import helmet from 'helmet'; app.use(helmet());",
        "explanation": "Helmet sets defensive HTTP headers automatically.",
        "expectedResult": "Hardened local API ready for security review.",
        "extensions": [
          "Add CSP report-only directive."
        ]
      }
    ]
  },
  "yaml": {
    "id": "yaml",
    "title": "YAML",
    "category": "DevOps",
    "difficulty": "Beginner",
    "intro": "YAML (YAML Ain't Markup Language) is the human-readable configuration standard for Docker Compose, Kubernetes, GitHub Actions, and Ansible.",
    "prerequisites": [
      "None"
    ],
    "outcomes": [
      "Use strict 2-space indentation (never tabs)",
      "Write mappings, lists, multi-line strings (| and >), and anchors",
      "Avoid classic YAML gotchas like 'NO' -> false"
    ],
    "modules": [
      {
        "title": "1. What is YAML & Human-Readable Config",
        "summary": "Understand why Docker, Kubernetes, and CI/CD standardize on YAML.",
        "lessons": [
          {
            "title": "What is YAML & Human-Readable Config",
            "overview": "Understand why Docker, Kubernetes, and CI/CD standardize on YAML.",
            "why": "What is YAML & Human-Readable Config is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Supports comments (#) and clean indentation without noisy braces.",
            "steps": [
              "Start with the core goal: Understand why Docker, Kubernetes, and CI/CD standardize on YAML.",
              "Study the standard syntax pattern (`app: Techspace`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Parses to { app: 'Techspace', version: 2, active: true }`).",
              "Avoid common pitfalls (Using tabs instead of spaces anywhere in a YAML file), then try the Practice Exercise below before moving on."
            ],
            "syntax": "app: Techspace",
            "examples": [
              {
                "title": "What is YAML & Human-Readable Config — Simple Example",
                "lang": "YAML",
                "code": "app: Techspace\nversion: 2\nactive: true",
                "output": "Parses to { app: 'Techspace', version: 2, active: true }",
                "lineByLine": [
                  "Line 1 (`app: Techspace`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`version: 2`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`active: true`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Supports comments (#) and clean indentation without noisy braces."
                ]
              }
            ],
            "useCases": [
              "Applying What is YAML & Human-Readable Config in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Using tabs instead of spaces anywhere in a YAML file."
            ],
            "bestPractices": [
              "Configure your editor to insert 2 spaces when pressing Tab in .yml/.yaml files."
            ],
            "recap": "What is YAML & Human-Readable Config lets you understand why docker, kubernetes, and ci/cd standardize on yaml in YAML. Key rule to remember: Configure your editor to insert 2 spaces when pressing Tab in .yml/.yaml files.",
            "practice": "Comment character in YAML?",
            "solution": "#"
          }
        ],
        "practicalTask": {
          "title": "What is YAML & Human-Readable Config Practice",
          "goal": "Experiment with What is YAML & Human-Readable Config in YAML.",
          "steps": [
            "Read the lesson overview and trace how What is YAML & Human-Readable Config behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "app: Techspace\nversion: 2\nactive: true",
          "expected": "Parses to { app: 'Techspace', version: 2, active: true }"
        },
        "quiz": [
          {
            "q": "In YAML (What is YAML & Human-Readable Config), which practice should you follow to avoid common mistakes?",
            "options": [
              "Configure your editor to insert 2 spaces when pressing Tab in .yml/.yaml files.",
              "Using tabs instead of spaces anywhere in a YAML file.",
              "Skip testing edge cases and assume defaults handle What is YAML & Human-Readable Config",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Configure your editor to insert 2 spaces when pressing Tab in .yml/.yaml files."
          }
        ]
      },
      {
        "title": "2. Scalars, Strings & Quoting Gotchas",
        "summary": "Avoid YAML's Norway problem ('NO' -> false) and base-60 ports!",
        "lessons": [
          {
            "title": "Scalars, Strings & Quoting Gotchas",
            "overview": "Avoid YAML's Norway problem ('NO' -> false) and base-60 ports!",
            "why": "Scalars, Strings & Quoting Gotchas is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Unquoted 'yes', 'no', 'on', 'off', and '0123' are parsed surprisingly in YAML 1.1.",
            "steps": [
              "Start with the core goal: Avoid YAML's Norway problem ('NO' -> false) and base-60 ports!.",
              "Study the standard syntax pattern (`port: \"8080:80\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Preserves exact strings without converting 'NO' to boolean false!`).",
              "Avoid common pitfalls (Writing `country: NO` or `ports: [80:80]` unquoted), then try the Practice Exercise below before moving on."
            ],
            "syntax": "port: \"8080:80\"",
            "examples": [
              {
                "title": "Scalars, Strings & Quoting Gotchas — Simple Example",
                "lang": "YAML",
                "code": "port: \"8080:80\"\ncountry: \"NO\"\nversion: \"01.0\"",
                "output": "Preserves exact strings without converting 'NO' to boolean false!",
                "lineByLine": [
                  "Line 1 (`port: \"8080:80\"`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`country: \"NO\"`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`version: \"01.0\"`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Unquoted 'yes', 'no', 'on', 'off', and '0123' are parsed surprisingly in YAML 1.1."
                ]
              }
            ],
            "useCases": [
              "Applying Scalars, Strings & Quoting Gotchas in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Writing `country: NO` or `ports: [80:80]` unquoted. Fix: Quote strings containing colons, leading zeros, or boolean-like words."
            ],
            "bestPractices": [
              "Quote strings containing colons, leading zeros, or boolean-like words."
            ],
            "recap": "Scalars, Strings & Quoting Gotchas lets you avoid yaml's norway problem ('no' -> false) and base-60 ports! in YAML. Key rule to remember: Quote strings containing colons, leading zeros, or boolean-like words.",
            "practice": "Why quote \"8080:80\" in Docker Compose YAML?",
            "solution": "Prevents YAML 1.1 parsers from treating colons as sexagesimal numbers."
          }
        ],
        "practicalTask": {
          "title": "Scalars, Strings & Quoting Gotchas Practice",
          "goal": "Experiment with Scalars, Strings & Quoting Gotchas in YAML.",
          "steps": [
            "Read the lesson overview and trace how Scalars, Strings & Quoting Gotchas behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "port: \"8080:80\"\ncountry: \"NO\"\nversion: \"01.0\"",
          "expected": "Preserves exact strings without converting 'NO' to boolean false!"
        },
        "quiz": [
          {
            "q": "In YAML (Scalars, Strings & Quoting Gotchas), which practice should you follow to avoid common mistakes?",
            "options": [
              "Quote strings containing colons, leading zeros, or boolean-like words.",
              "Writing `country: NO` or `ports: [80:80]` unquoted.",
              "Skip testing edge cases and assume defaults handle Scalars, Strings & Quoting Gotchas",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Quote strings containing colons, leading zeros, or boolean-like words."
          }
        ]
      },
      {
        "title": "3. Mappings (Key-Value Objects) & Nesting",
        "summary": "Nest structured settings consistently with 2-space indents.",
        "lessons": [
          {
            "title": "Mappings (Key-Value Objects) & Nesting",
            "overview": "Nest structured settings consistently with 2-space indents.",
            "why": "Mappings (Key-Value Objects) & Nesting is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Nested maps keep config hierarchical and readable.",
            "steps": [
              "Start with the core goal: Nest structured settings consistently with 2-space indents.",
              "Study the standard syntax pattern (`server:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Parses to { server: { host: '0.0.0.0', port: 3001 } }`).",
              "Avoid common pitfalls (Missing the space after colon (`port:3001` becomes a single string key!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "server:",
            "examples": [
              {
                "title": "Mappings (Key-Value Objects) & Nesting — Simple Example",
                "lang": "YAML",
                "code": "server:\n  host: 0.0.0.0\n  port: 3001",
                "output": "Parses to { server: { host: '0.0.0.0', port: 3001 } }",
                "lineByLine": [
                  "Line 1 (`server:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`host: 0.0.0.0`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`port: 3001`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Nested maps keep config hierarchical and readable."
                ]
              }
            ],
            "useCases": [
              "Applying Mappings (Key-Value Objects) & Nesting in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Missing the space after colon (`port:3001` becomes a single string key!). Fix: Always place one space after ':' in key: value."
            ],
            "bestPractices": [
              "Always place one space after ':' in key: value."
            ],
            "recap": "Mappings (Key-Value Objects) & Nesting lets you nest structured settings consistently with 2-space indents in YAML. Key rule to remember: Always place one space after ':' in key: value.",
            "practice": "How many spaces per indent level is standard in YAML?",
            "solution": "2 spaces"
          }
        ],
        "practicalTask": {
          "title": "Mappings (Key-Value Objects) & Nesting Practice",
          "goal": "Experiment with Mappings (Key-Value Objects) & Nesting in YAML.",
          "steps": [
            "Read the lesson overview and trace how Mappings (Key-Value Objects) & Nesting behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "server:\n  host: 0.0.0.0\n  port: 3001",
          "expected": "Parses to { server: { host: '0.0.0.0', port: 3001 } }"
        },
        "quiz": [
          {
            "q": "In YAML (Mappings (Key-Value Objects) & Nesting), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always place one space after ':' in key: value.",
              "Missing the space after colon (`port:3001` becomes a single string key!).",
              "Skip testing edge cases and assume defaults handle Mappings (Key-Value Objects) & Nesting",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always place one space after ':' in key: value."
          }
        ]
      },
      {
        "title": "4. Sequences (Lists) in Block & Flow Styles",
        "summary": "Write vertical '- item' lists and compact inline [a, b] arrays.",
        "lessons": [
          {
            "title": "Sequences (Lists) in Block & Flow Styles",
            "overview": "Write vertical '- item' lists and compact inline [a, b] arrays.",
            "why": "Sequences (Lists) in Block & Flow Styles is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Use block '- item' lists for multi-line readability and clean Git diffs.",
            "steps": [
              "Start with the core goal: Write vertical '- item' lists and compact inline [a, b] arrays.",
              "Study the standard syntax pattern (`tags:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Both styles produce arrays cleanly.`).",
              "Avoid common pitfalls (Misaligning '-' items at inconsistent indentation), then try the Practice Exercise below before moving on."
            ],
            "syntax": "tags:",
            "examples": [
              {
                "title": "Sequences (Lists) in Block & Flow Styles — Simple Example",
                "lang": "YAML",
                "code": "tags:\n  - yaml\n  - devops\ninline_ports: [80, 443]",
                "output": "Both styles produce arrays cleanly.",
                "lineByLine": [
                  "Line 1 (`tags:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`- yaml`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`- devops`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`inline_ports: [80, 443]`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Use block '- item' lists for multi-line readability and clean Git diffs."
                ]
              }
            ],
            "useCases": [
              "Applying Sequences (Lists) in Block & Flow Styles in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Misaligning '-' items at inconsistent indentation. Fix: Put complex objects inside block lists for readability."
            ],
            "bestPractices": [
              "Put complex objects inside block lists for readability."
            ],
            "recap": "Sequences (Lists) in Block & Flow Styles lets you write vertical '- item' lists and compact inline [a, b] arrays in YAML. Key rule to remember: Put complex objects inside block lists for readability.",
            "practice": "Write a 2-item YAML list for 'dev' and 'prod'.",
            "solution": "envs:\n  - dev\n  - prod"
          }
        ],
        "practicalTask": {
          "title": "Sequences (Lists) in Block & Flow Styles Practice",
          "goal": "Experiment with Sequences (Lists) in Block & Flow Styles in YAML.",
          "steps": [
            "Read the lesson overview and trace how Sequences (Lists) in Block & Flow Styles behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "tags:\n  - yaml\n  - devops\ninline_ports: [80, 443]",
          "expected": "Both styles produce arrays cleanly."
        },
        "quiz": [
          {
            "q": "In YAML (Sequences (Lists) in Block & Flow Styles), which practice should you follow to avoid common mistakes?",
            "options": [
              "Put complex objects inside block lists for readability.",
              "Misaligning '-' items at inconsistent indentation.",
              "Skip testing edge cases and assume defaults handle Sequences (Lists) in Block & Flow Styles",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Put complex objects inside block lists for readability."
          }
        ]
      },
      {
        "title": "5. Multi-Line Strings (| Literal vs > Folded)",
        "summary": "Preserve newlines with '|' or fold paragraphs with '>'.",
        "lessons": [
          {
            "title": "Indentation, Lists & Multi-Line Strings",
            "overview": "YAML uses spaces for nesting, '-' for list items, and ':' + space for key-value pairs.",
            "why": "One stray tab or missing space after ':' breaks an entire Kubernetes deploy or GitHub Actions workflow.",
            "steps": [
              "Use 2 spaces per indent level—never TAB characters.",
              "Always put a space after ':'.",
              "Quote strings containing colons, leading zeros, or 'yes'/'no'."
            ],
            "syntax": "services:\n  web:\n    image: nginx:alpine\n    ports:\n      - \"8080:80\"",
            "examples": [
              {
                "title": "GitHub Actions Workflow in YAML",
                "lang": "YAML",
                "code": "name: Deploy Techspace\non:\n  push:\n    branches: [main]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Run check\n        run: |\n          echo \"Checking files...\"\n          ls -la",
                "output": "Valid GitHub Actions workflow triggered on every push to main.",
                "lineByLine": [
                  "Line 1 (`name: Deploy Techspace`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`on:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`push:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`branches: [main]`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`jobs:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`verify:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: '|' preserves newlines across multi-line shell commands."
                ]
              }
            ],
            "useCases": [
              "GitHub Actions CI/CD",
              "Docker Compose & Kubernetes",
              "Sigma & Ansible"
            ],
            "commonErrors": [
              "Mixing tabs and spaces, or forgetting quotes around \"80:80\" (which YAML 1.1 parses as base-60 time!). Fix: Validate YAML files with yamllint or python -c 'import yaml...'."
            ],
            "bestPractices": [
              "Validate YAML files with yamllint or python -c 'import yaml...'."
            ],
            "recap": "2-space indentation, quoted port strings, and '|' blocks make YAML clean and error-free.",
            "practice": "Fix this broken YAML: ports: [8080:80] and env: yes.",
            "solution": "ports:\n  - \"8080:80\"\nenv: \"yes\""
          }
        ],
        "practicalTask": {
          "title": "Multi-Line Strings (| Literal vs > Folded) Mini-Task",
          "goal": "Practice Multi-Line Strings (| Literal vs > Folded) in YAML.",
          "steps": [
            "Read the lesson overview and trace how Indentation, Lists & Multi-Line Strings behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "name: Deploy Techspace\non:\n  push:\n    branches: [main]\njobs:\n  verify:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Run check\n        run: |\n          echo \"Checking files...\"\n          ls -la",
          "expected": "Valid GitHub Actions workflow triggered on every push to main."
        },
        "quiz": [
          {
            "q": "In YAML (Multi-Line Strings (| Literal vs > Folded)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate YAML files with yamllint or python -c 'import yaml...'.",
              "Mixing tabs and spaces, or forgetting quotes around \"80:80\" (which YAML 1.1 parses as base-60 time!).",
              "Skip testing edge cases and assume defaults handle Multi-Line Strings (| Literal vs > Folded)",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate YAML files with yamllint or python -c 'import yaml...'."
          }
        ]
      },
      {
        "title": "6. Chomping Indicators (|- and |+)",
        "summary": "Control trailing newlines in multi-line YAML blocks cleanly.",
        "lessons": [
          {
            "title": "Chomping Indicators (|- and |+)",
            "overview": "Control trailing newlines in multi-line YAML blocks cleanly.",
            "why": "Chomping Indicators (|- and |+) is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: | keeps one final newline; |- strips it; |+ keeps all trailing blank lines.",
            "steps": [
              "Start with the core goal: Control trailing newlines in multi-line YAML blocks cleanly.",
              "Study the standard syntax pattern (`script: |-`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Strips trailing newline cleanly.`).",
              "Avoid common pitfalls (Leaving unintended trailing newlines inside base64 or secret strings), then try the Practice Exercise below before moving on."
            ],
            "syntax": "script: |-",
            "examples": [
              {
                "title": "Chomping Indicators (|- and |+) — Simple Example",
                "lang": "YAML",
                "code": "script: |-\n  echo line1\n  echo line2",
                "output": "Strips trailing newline cleanly.",
                "lineByLine": [
                  "Line 1 (`script: |-`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`echo line1`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`echo line2`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: | keeps one final newline; |- strips it; |+ keeps all trailing blank lines."
                ]
              }
            ],
            "useCases": [
              "Applying Chomping Indicators (|- and |+) in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Leaving unintended trailing newlines inside base64 or secret strings. Fix: Use |- when embedding exact token or single-command strings."
            ],
            "bestPractices": [
              "Use |- when embedding exact token or single-command strings."
            ],
            "recap": "Chomping Indicators (|- and |+) lets you control trailing newlines in multi-line yaml blocks cleanly in YAML. Key rule to remember: Use |- when embedding exact token or single-command strings.",
            "practice": "Indicator keeping newlines inside text while stripping final trailing newline?",
            "solution": "|-"
          }
        ],
        "practicalTask": {
          "title": "Chomping Indicators (|- and |+) Practice",
          "goal": "Experiment with Chomping Indicators (|- and |+) in YAML.",
          "steps": [
            "Read the lesson overview and trace how Chomping Indicators (|- and |+) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "script: |-\n  echo line1\n  echo line2",
          "expected": "Strips trailing newline cleanly."
        },
        "quiz": [
          {
            "q": "In YAML (Chomping Indicators (|- and |+)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use |- when embedding exact token or single-command strings.",
              "Leaving unintended trailing newlines inside base64 or secret strings.",
              "Skip testing edge cases and assume defaults handle Chomping Indicators (|- and |+)",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use |- when embedding exact token or single-command strings."
          }
        ]
      },
      {
        "title": "7. Anchors (&) and Aliases (*) for Reuse",
        "summary": "Reuse repeated config blocks cleanly without copy-pasting.",
        "lessons": [
          {
            "title": "Anchors (&) and Aliases (*) for Reuse",
            "overview": "Reuse repeated config blocks cleanly without copy-pasting.",
            "why": "Anchors (&) and Aliases (*) for Reuse is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keeps large CI/CD and Compose files DRY.",
            "steps": [
              "Start with the core goal: Reuse repeated config blocks cleanly without copy-pasting.",
              "Study the standard syntax pattern (`defaults: &base`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`service_a inherits timeout: 30 alongside port: 8000.`).",
              "Avoid common pitfalls (Overusing deep anchor overrides until nobody can trace the final config), then try the Practice Exercise below before moving on."
            ],
            "syntax": "defaults: &base",
            "examples": [
              {
                "title": "Anchors (&) and Aliases (*) for Reuse — Simple Example",
                "lang": "YAML",
                "code": "defaults: &base\n  timeout: 30\nservice_a:\n  <<: *base\n  port: 8000",
                "output": "service_a inherits timeout: 30 alongside port: 8000.",
                "lineByLine": [
                  "Line 1 (`defaults: &base`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`timeout: 30`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`service_a:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`<<: *base`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`port: 8000`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Keeps large CI/CD and Compose files DRY."
                ]
              }
            ],
            "useCases": [
              "Applying Anchors (&) and Aliases (*) for Reuse in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Overusing deep anchor overrides until nobody can trace the final config. Fix: Remember GitHub Actions restricts YAML anchors in some contexts—check docs!"
            ],
            "bestPractices": [
              "Remember GitHub Actions restricts YAML anchors in some contexts—check docs!"
            ],
            "recap": "Anchors (&) and Aliases (*) for Reuse lets you reuse repeated config blocks cleanly without copy-pasting in YAML. Key rule to remember: Remember GitHub Actions restricts YAML anchors in some contexts—check docs!",
            "practice": "Symbol defining a reusable YAML anchor vs referencing it?",
            "solution": "& defines, * references"
          }
        ],
        "practicalTask": {
          "title": "Anchors (&) and Aliases (*) for Reuse Practice",
          "goal": "Experiment with Anchors (&) and Aliases (*) for Reuse in YAML.",
          "steps": [
            "Read the lesson overview and trace how Anchors (&) and Aliases (*) for Reuse behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "defaults: &base\n  timeout: 30\nservice_a:\n  <<: *base\n  port: 8000",
          "expected": "service_a inherits timeout: 30 alongside port: 8000."
        },
        "quiz": [
          {
            "q": "In YAML (Anchors (&) and Aliases (*) for Reuse), which practice should you follow to avoid common mistakes?",
            "options": [
              "Remember GitHub Actions restricts YAML anchors in some contexts—check docs!",
              "Overusing deep anchor overrides until nobody can trace the final config.",
              "Skip testing edge cases and assume defaults handle Anchors (&) and Aliases (*) for Reuse",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Remember GitHub Actions restricts YAML anchors in some contexts—check docs!"
          }
        ]
      },
      {
        "title": "8. Multi-Document YAML Files (---)",
        "summary": "Separate multiple Kubernetes manifests in one file using ---.",
        "lessons": [
          {
            "title": "Multi-Document YAML Files (---)",
            "overview": "Separate multiple Kubernetes manifests in one file using ---.",
            "why": "Multi-Document YAML Files (---) is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Standard Kubernetes pattern for bundling Deployment + Service together.",
            "steps": [
              "Start with the core goal: Separate multiple Kubernetes manifests in one file using ---.",
              "Study the standard syntax pattern (`apiVersion: v1`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Parses cleanly as two separate YAML documents.`).",
              "Avoid common pitfalls (Forgetting '---' between manifests in one file), then try the Practice Exercise below before moving on."
            ],
            "syntax": "apiVersion: v1",
            "examples": [
              {
                "title": "Multi-Document YAML Files (---) — Simple Example",
                "lang": "YAML",
                "code": "apiVersion: v1\nkind: ConfigMap\n---\napiVersion: v1\nkind: Service",
                "output": "Parses cleanly as two separate YAML documents.",
                "lineByLine": [
                  "Line 1 (`apiVersion: v1`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`kind: ConfigMap`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (Comment): -",
                  "Line 4 (`apiVersion: v1`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`kind: Service`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Standard Kubernetes pattern for bundling Deployment + Service together."
                ]
              }
            ],
            "useCases": [
              "Applying Multi-Document YAML Files (---) in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Forgetting '---' between manifests in one file. Fix: End documents optionally with '...' if streaming."
            ],
            "bestPractices": [
              "End documents optionally with '...' if streaming."
            ],
            "recap": "Multi-Document YAML Files (---) lets you separate multiple kubernetes manifests in one file using --- in YAML. Key rule to remember: End documents optionally with '...' if streaming.",
            "practice": "Separator between multiple YAML documents in one file?",
            "solution": "---"
          }
        ],
        "practicalTask": {
          "title": "Multi-Document YAML Files (---) Practice",
          "goal": "Experiment with Multi-Document YAML Files (---) in YAML.",
          "steps": [
            "Read the lesson overview and trace how Multi-Document YAML Files (---) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "apiVersion: v1\nkind: ConfigMap\n---\napiVersion: v1\nkind: Service",
          "expected": "Parses cleanly as two separate YAML documents."
        },
        "quiz": [
          {
            "q": "In YAML (Multi-Document YAML Files (---)), which practice should you follow to avoid common mistakes?",
            "options": [
              "End documents optionally with '...' if streaming.",
              "Forgetting '---' between manifests in one file.",
              "Skip testing edge cases and assume defaults handle Multi-Document YAML Files (---)",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! End documents optionally with '...' if streaming."
          }
        ]
      },
      {
        "title": "9. YAML in Docker Compose",
        "summary": "Read and write clean services, volumes, and networks YAML.",
        "lessons": [
          {
            "title": "YAML in Docker Compose",
            "overview": "Read and write clean services, volumes, and networks YAML.",
            "why": "YAML in Docker Compose is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Top-level `version:` key is obsolete in modern Compose v2!",
            "steps": [
              "Start with the core goal: Read and write clean services, volumes, and networks YAML.",
              "Study the standard syntax pattern (`services:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Defines api container service cleanly.`).",
              "Avoid common pitfalls (Using outdated `version: '3'` warnings or unquoted ports), then try the Practice Exercise below before moving on."
            ],
            "syntax": "services:",
            "examples": [
              {
                "title": "YAML in Docker Compose — Simple Example",
                "lang": "YAML",
                "code": "services:\n  api:\n    build: .\n    ports:\n      - \"8000:8000\"",
                "output": "Defines api container service cleanly.",
                "lineByLine": [
                  "Line 1 (`services:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`api:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`build: .`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`ports:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`- \"8000:8000\"`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Top-level `version:` key is obsolete in modern Compose v2!"
                ]
              }
            ],
            "useCases": [
              "Applying YAML in Docker Compose in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Using outdated `version: '3'` warnings or unquoted ports. Fix: Keep secrets in .env referenced via ${VAR}, not hardcoded in compose.yaml."
            ],
            "bestPractices": [
              "Keep secrets in .env referenced via ${VAR}, not hardcoded in compose.yaml."
            ],
            "recap": "YAML in Docker Compose lets you read and write clean services, volumes, and networks yaml in YAML. Key rule to remember: Keep secrets in .env referenced via ${VAR}, not hardcoded in compose.yaml.",
            "practice": "Top-level key listing containers in compose.yaml?",
            "solution": "services:"
          }
        ],
        "practicalTask": {
          "title": "YAML in Docker Compose Practice",
          "goal": "Experiment with YAML in Docker Compose in YAML.",
          "steps": [
            "Read the lesson overview and trace how YAML in Docker Compose behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "services:\n  api:\n    build: .\n    ports:\n      - \"8000:8000\"",
          "expected": "Defines api container service cleanly."
        },
        "quiz": [
          {
            "q": "In YAML (YAML in Docker Compose), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep secrets in .env referenced via ${VAR}, not hardcoded in compose.yaml.",
              "Using outdated `version: '3'` warnings or unquoted ports.",
              "Skip testing edge cases and assume defaults handle YAML in Docker Compose",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep secrets in .env referenced via ${VAR}, not hardcoded in compose.yaml."
          }
        ]
      },
      {
        "title": "10. YAML in Kubernetes Manifests",
        "summary": "Structure apiVersion, kind, metadata, and spec cleanly.",
        "lessons": [
          {
            "title": "YAML in Kubernetes Manifests",
            "overview": "Structure apiVersion, kind, metadata, and spec cleanly.",
            "why": "YAML in Kubernetes Manifests is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Every K8s manifest shares those exact 4 top-level keys.",
            "steps": [
              "Start with the core goal: Structure apiVersion, kind, metadata, and spec cleanly.",
              "Study the standard syntax pattern (`apiVersion: v1`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Declares a Kubernetes Namespace cleanly.`).",
              "Avoid common pitfalls (Indenting spec: inside metadata: accidentally (spec sits at top level!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "apiVersion: v1",
            "examples": [
              {
                "title": "YAML in Kubernetes Manifests — Simple Example",
                "lang": "YAML",
                "code": "apiVersion: v1\nkind: Namespace\nmetadata:\n  name: techspace",
                "output": "Declares a Kubernetes Namespace cleanly.",
                "lineByLine": [
                  "Line 1 (`apiVersion: v1`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`kind: Namespace`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`metadata:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`name: techspace`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Every K8s manifest shares those exact 4 top-level keys."
                ]
              }
            ],
            "useCases": [
              "Applying YAML in Kubernetes Manifests in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Indenting spec: inside metadata: accidentally (spec sits at top level!). Fix: Run kubectl apply --dry-run=client -f file.yaml to validate locally."
            ],
            "bestPractices": [
              "Run kubectl apply --dry-run=client -f file.yaml to validate locally."
            ],
            "recap": "YAML in Kubernetes Manifests lets you structure apiversion, kind, metadata, and spec cleanly in YAML. Key rule to remember: Run kubectl apply --dry-run=client -f file.yaml to validate locally.",
            "practice": "Four standard top-level keys of Kubernetes YAML?",
            "solution": "apiVersion, kind, metadata, spec"
          }
        ],
        "practicalTask": {
          "title": "YAML in Kubernetes Manifests Practice",
          "goal": "Experiment with YAML in Kubernetes Manifests in YAML.",
          "steps": [
            "Read the lesson overview and trace how YAML in Kubernetes Manifests behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "apiVersion: v1\nkind: Namespace\nmetadata:\n  name: techspace",
          "expected": "Declares a Kubernetes Namespace cleanly."
        },
        "quiz": [
          {
            "q": "In YAML (YAML in Kubernetes Manifests), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run kubectl apply --dry-run=client -f file.yaml to validate locally.",
              "Indenting spec: inside metadata: accidentally (spec sits at top level!).",
              "Skip testing edge cases and assume defaults handle YAML in Kubernetes Manifests",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run kubectl apply --dry-run=client -f file.yaml to validate locally."
          }
        ]
      },
      {
        "title": "11. YAML in GitHub Actions CI/CD",
        "summary": "Automate tests and static checks on push/PR.",
        "lessons": [
          {
            "title": "YAML in GitHub Actions CI/CD",
            "overview": "Automate tests and static checks on push/PR.",
            "why": "YAML in GitHub Actions CI/CD is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Supports matrix testing across multiple Node/Python versions.",
            "steps": [
              "Start with the core goal: Automate tests and static checks on push/PR.",
              "Study the standard syntax pattern (`on: [push, pull_request]`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Runs CI checks on every commit and PR.`).",
              "Avoid common pitfalls (Writing `${{ ... }}` untrusted PR titles directly inside `run:` shell commands (script injection!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "on: [push, pull_request]",
            "examples": [
              {
                "title": "YAML in GitHub Actions CI/CD — Simple Example",
                "lang": "YAML",
                "code": "on: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest",
                "output": "Runs CI checks on every commit and PR.",
                "lineByLine": [
                  "Line 1 (`on: [push, pull_request]`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`jobs:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`test:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`runs-on: ubuntu-latest`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Supports matrix testing across multiple Node/Python versions."
                ]
              }
            ],
            "useCases": [
              "Applying YAML in GitHub Actions CI/CD in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Writing `${{ ... }}` untrusted PR titles directly inside `run:` shell commands (script injection!). Fix: Pass untrusted GitHub event fields via `env:` variables inside `run:`."
            ],
            "bestPractices": [
              "Pass untrusted GitHub event fields via `env:` variables inside `run:`."
            ],
            "recap": "YAML in GitHub Actions CI/CD lets you automate tests and static checks on push/pr in YAML. Key rule to remember: Pass untrusted GitHub event fields via `env:` variables inside `run:`.",
            "practice": "Folder where GitHub Actions YAML files live?",
            "solution": ".github/workflows/"
          }
        ],
        "practicalTask": {
          "title": "YAML in GitHub Actions CI/CD Practice",
          "goal": "Experiment with YAML in GitHub Actions CI/CD in YAML.",
          "steps": [
            "Read the lesson overview and trace how YAML in GitHub Actions CI/CD behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "on: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest",
          "expected": "Runs CI checks on every commit and PR."
        },
        "quiz": [
          {
            "q": "In YAML (YAML in GitHub Actions CI/CD), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pass untrusted GitHub event fields via `env:` variables inside `run:`.",
              "Writing `${{ ... }}` untrusted PR titles directly inside `run:` shell commands (script injection!).",
              "Skip testing edge cases and assume defaults handle YAML in GitHub Actions CI/CD",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pass untrusted GitHub event fields via `env:` variables inside `run:`."
          }
        ]
      },
      {
        "title": "12. YAML in Ansible & Sigma Rules",
        "summary": "Author idempotent server playbooks and threat detections.",
        "lessons": [
          {
            "title": "YAML in Ansible & Sigma Rules",
            "overview": "Author idempotent server playbooks and threat detections.",
            "why": "YAML in Ansible & Sigma Rules is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Both Ansible playbooks and Sigma detection rules use clean YAML.",
            "steps": [
              "Start with the core goal: Author idempotent server playbooks and threat detections.",
              "Study the standard syntax pattern (`- name: Ensure nginx installed`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Idempotently installs nginx if missing.`).",
              "Avoid common pitfalls (Using shell commands in Ansible when built-in idempotent modules exist), then try the Practice Exercise below before moving on."
            ],
            "syntax": "- name: Ensure nginx installed",
            "examples": [
              {
                "title": "YAML in Ansible & Sigma Rules — Simple Example",
                "lang": "YAML",
                "code": "- name: Ensure nginx installed\n  ansible.builtin.apt:\n    name: nginx\n    state: present",
                "output": "Idempotently installs nginx if missing.",
                "lineByLine": [
                  "Line 1 (`- name: Ensure nginx installed`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`ansible.builtin.apt:`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`name: nginx`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`state: present`): Executes a core YAML step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Both Ansible playbooks and Sigma detection rules use clean YAML."
                ]
              }
            ],
            "useCases": [
              "Applying YAML in Ansible & Sigma Rules in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Using shell commands in Ansible when built-in idempotent modules exist. Fix: Always name every Ansible task clearly."
            ],
            "bestPractices": [
              "Always name every Ansible task clearly."
            ],
            "recap": "YAML in Ansible & Sigma Rules lets you author idempotent server playbooks and threat detections in YAML. Key rule to remember: Always name every Ansible task clearly.",
            "practice": "What makes an Ansible YAML task idempotent?",
            "solution": "Running it 10 times produces the exact same safe end state."
          }
        ],
        "practicalTask": {
          "title": "YAML in Ansible & Sigma Rules Practice",
          "goal": "Experiment with YAML in Ansible & Sigma Rules in YAML.",
          "steps": [
            "Read the lesson overview and trace how YAML in Ansible & Sigma Rules behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "- name: Ensure nginx installed\n  ansible.builtin.apt:\n    name: nginx\n    state: present",
          "expected": "Idempotently installs nginx if missing."
        },
        "quiz": [
          {
            "q": "In YAML (YAML in Ansible & Sigma Rules), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always name every Ansible task clearly.",
              "Using shell commands in Ansible when built-in idempotent modules exist.",
              "Skip testing edge cases and assume defaults handle YAML in Ansible & Sigma Rules",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always name every Ansible task clearly."
          }
        ]
      },
      {
        "title": "13. Parsing & Emitting YAML Safely in Python/JS",
        "summary": "Use yaml.safe_load()—NEVER yaml.load() on untrusted YAML!",
        "lessons": [
          {
            "title": "Parsing & Emitting YAML Safely in Python/JS",
            "overview": "Use yaml.safe_load()—NEVER yaml.load() on untrusted YAML!",
            "why": "Parsing & Emitting YAML Safely in Python/JS is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Unsafe yaml.load() can execute arbitrary Python objects embedded in YAML tags.",
            "steps": [
              "Start with the core goal: Use yaml.safe_load()—NEVER yaml.load() on untrusted YAML!.",
              "Study the standard syntax pattern (`import yaml`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Blocks arbitrary Python code execution exploits!`).",
              "Avoid common pitfalls (Calling yaml.load(untrusted) without SafeLoader), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import yaml",
            "examples": [
              {
                "title": "Parsing & Emitting YAML Safely in Python/JS — Simple Example",
                "lang": "YAML",
                "code": "import yaml\n# data = yaml.safe_load(raw_text)  # NEVER yaml.load()!\nprint('Always use yaml.safe_load()')",
                "output": "Blocks arbitrary Python code execution exploits!",
                "lineByLine": [
                  "Line 1 (`import yaml`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (Comment): data = yaml.safe_load(raw_text)  # NEVER yaml.load()!",
                  "Line 3 (`print('Always use yaml.safe_load()')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Unsafe yaml.load() can execute arbitrary Python objects embedded in YAML tags."
                ]
              }
            ],
            "useCases": [
              "Applying Parsing & Emitting YAML Safely in Python/JS in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Calling yaml.load(untrusted) without SafeLoader. Fix: Use js-yaml in Node.js and PyYAML safe_load in Python."
            ],
            "bestPractices": [
              "Use js-yaml in Node.js and PyYAML safe_load in Python."
            ],
            "recap": "Parsing & Emitting YAML Safely in Python/JS lets you use yaml.safe_load()—never yaml.load() on untrusted yaml! in YAML. Key rule to remember: Use js-yaml in Node.js and PyYAML safe_load in Python.",
            "practice": "Safe PyYAML function for parsing untrusted YAML?",
            "solution": "yaml.safe_load()"
          }
        ],
        "practicalTask": {
          "title": "Parsing & Emitting YAML Safely in Python/JS Practice",
          "goal": "Experiment with Parsing & Emitting YAML Safely in Python/JS in YAML.",
          "steps": [
            "Read the lesson overview and trace how Parsing & Emitting YAML Safely in Python/JS behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import yaml\n# data = yaml.safe_load(raw_text)  # NEVER yaml.load()!\nprint('Always use yaml.safe_load()')",
          "expected": "Blocks arbitrary Python code execution exploits!"
        },
        "quiz": [
          {
            "q": "In YAML (Parsing & Emitting YAML Safely in Python/JS), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use js-yaml in Node.js and PyYAML safe_load in Python.",
              "Calling yaml.load(untrusted) without SafeLoader.",
              "Skip testing edge cases and assume defaults handle Parsing & Emitting YAML Safely in Python/JS",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use js-yaml in Node.js and PyYAML safe_load in Python."
          }
        ]
      },
      {
        "title": "14. Linting & Validating YAML (yamllint / Schemas)",
        "summary": "Catch duplicate keys, bad indentation, and line bloat early.",
        "lessons": [
          {
            "title": "Linting & Validating YAML (yamllint / Schemas)",
            "overview": "Catch duplicate keys, bad indentation, and line bloat early.",
            "why": "Linting & Validating YAML (yamllint / Schemas) is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Duplicate keys silently overwrite earlier keys in many parsers.",
            "steps": [
              "Start with the core goal: Catch duplicate keys, bad indentation, and line bloat early.",
              "Study the standard syntax pattern (`# yamllint .github/workflows/`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`YAML allows duplicate keys unless your linter catches them!`).",
              "Avoid common pitfalls (Manually debugging a 2-space alignment typo across 200 lines), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# yamllint .github/workflows/",
            "examples": [
              {
                "title": "Linting & Validating YAML (yamllint / Schemas) — Simple Example",
                "lang": "YAML",
                "code": "# yamllint .github/workflows/\nconsole.log('YAML allows duplicate keys unless your linter catches them!')",
                "output": "YAML allows duplicate keys unless your linter catches them!",
                "lineByLine": [
                  "Line 1 (Comment): yamllint .github/workflows/",
                  "Line 2 (`console.log('YAML allows duplicate keys unless your linter catches them!')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Duplicate keys silently overwrite earlier keys in many parsers."
                ]
              }
            ],
            "useCases": [
              "Applying Linting & Validating YAML (yamllint / Schemas) in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Manually debugging a 2-space alignment typo across 200 lines. Fix: Enable YAML schema validation (SchemaStore) in VS Code."
            ],
            "bestPractices": [
              "Enable YAML schema validation (SchemaStore) in VS Code."
            ],
            "recap": "Linting & Validating YAML (yamllint / Schemas) lets you catch duplicate keys, bad indentation, and line bloat early in YAML. Key rule to remember: Enable YAML schema validation (SchemaStore) in VS Code.",
            "practice": "Danger of duplicate keys in YAML?",
            "solution": "Later keys silently overwrite earlier keys without raising an error in basic parsers."
          }
        ],
        "practicalTask": {
          "title": "Linting & Validating YAML (yamllint / Schemas) Practice",
          "goal": "Experiment with Linting & Validating YAML (yamllint / Schemas) in YAML.",
          "steps": [
            "Read the lesson overview and trace how Linting & Validating YAML (yamllint / Schemas) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# yamllint .github/workflows/\nconsole.log('YAML allows duplicate keys unless your linter catches them!')",
          "expected": "YAML allows duplicate keys unless your linter catches them!"
        },
        "quiz": [
          {
            "q": "In YAML (Linting & Validating YAML (yamllint / Schemas)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable YAML schema validation (SchemaStore) in VS Code.",
              "Manually debugging a 2-space alignment typo across 200 lines.",
              "Skip testing edge cases and assume defaults handle Linting & Validating YAML (yamllint / Schemas)",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable YAML schema validation (SchemaStore) in VS Code."
          }
        ]
      },
      {
        "title": "15. YAML vs JSON vs TOML",
        "summary": "Pick TOML for app manifests (pyproject/Cargo), JSON for APIs, YAML for ops.",
        "lessons": [
          {
            "title": "YAML vs JSON vs TOML",
            "overview": "Pick TOML for app manifests (pyproject/Cargo), JSON for APIs, YAML for ops.",
            "why": "YAML vs JSON vs TOML is an essential building block in YAML. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Choosing the right config format avoids complexity.",
            "steps": [
              "Start with the core goal: Pick TOML for app manifests (pyproject/Cargo), JSON for APIs, YAML for ops.",
              "Study the standard syntax pattern (`console.log('JSON=APIs | TOML=Package Configs | YAML=CI/K8s/Compose');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`JSON=APIs | TOML=Package Configs | YAML=CI/K8s/Compose`).",
              "Avoid common pitfalls (Writing deeply nested 10-level YAML when simple TOML or JSON fits better), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('JSON=APIs | TOML=Package Configs | YAML=CI/K8s/Compose');",
            "examples": [
              {
                "title": "YAML vs JSON vs TOML — Simple Example",
                "lang": "YAML",
                "code": "console.log('JSON=APIs | TOML=Package Configs | YAML=CI/K8s/Compose');",
                "output": "JSON=APIs | TOML=Package Configs | YAML=CI/K8s/Compose",
                "lineByLine": [
                  "Line 1 (`console.log('JSON=APIs | TOML=Package Configs | YAML=CI/K8s/Compose');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Choosing the right config format avoids complexity."
                ]
              }
            ],
            "useCases": [
              "Applying YAML vs JSON vs TOML in day-to-day YAML development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Writing deeply nested 10-level YAML when simple TOML or JSON fits better. Fix: Keep YAML configs flat, commented, and validated in CI."
            ],
            "bestPractices": [
              "Keep YAML configs flat, commented, and validated in CI."
            ],
            "recap": "YAML vs JSON vs TOML lets you pick toml for app manifests (pyproject/cargo), json for apis, yaml for ops in YAML. Key rule to remember: Keep YAML configs flat, commented, and validated in CI.",
            "practice": "Which format is standard in Python pyproject.toml and Rust Cargo.toml?",
            "solution": "TOML"
          }
        ],
        "practicalTask": {
          "title": "YAML vs JSON vs TOML Practice",
          "goal": "Experiment with YAML vs JSON vs TOML in YAML.",
          "steps": [
            "Read the lesson overview and trace how YAML vs JSON vs TOML behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('JSON=APIs | TOML=Package Configs | YAML=CI/K8s/Compose');",
          "expected": "JSON=APIs | TOML=Package Configs | YAML=CI/K8s/Compose"
        },
        "quiz": [
          {
            "q": "In YAML (YAML vs JSON vs TOML), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep YAML configs flat, commented, and validated in CI.",
              "Writing deeply nested 10-level YAML when simple TOML or JSON fits better.",
              "Skip testing edge cases and assume defaults handle YAML vs JSON vs TOML",
              "Copy code blindly without checking YAML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep YAML configs flat, commented, and validated in CI."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "CI Test Workflow YAML",
        "difficulty": "Beginner",
        "description": "Write a complete GitHub Actions YAML running link checks and tests on pull requests.",
        "skills": [
          "YAML",
          "GitHub Actions",
          "Multi-line blocks"
        ],
        "requirements": [
          "Trigger on push and pull_request.",
          "Use actions/checkout@v4."
        ],
        "setup": "Save in .github/workflows/ci.yml.",
        "plan": [
          "Define triggers.",
          "Add node setup step.",
          "Run test script."
        ],
        "starterCode": "on: [push, pull_request]",
        "explanation": "Automated CI catches broken builds before merging.",
        "expectedResult": "Clean CI workflow file.",
        "extensions": [
          "Add dependency caching."
        ]
      }
    ]
  },
  "hcl": {
    "id": "hcl",
    "title": "HCL",
    "category": "Cloud Computing",
    "difficulty": "Intermediate",
    "intro": "HCL (HashiCorp Configuration Language) is the declarative language behind Terraform & OpenTofu for provisioning reproducible cloud infrastructure.",
    "prerequisites": [
      "Basic cloud/networking concepts"
    ],
    "outcomes": [
      "Declare provider, resource, variable, and output blocks",
      "Understand plan -> apply -> destroy state lifecycle",
      "Keep cloud secrets out of .tf files"
    ],
    "modules": [
      {
        "title": "1. What is HCL & Infrastructure as Code",
        "summary": "Manage cloud resources declaratively with Terraform/OpenTofu HCL.",
        "lessons": [
          {
            "title": "What is HCL & Infrastructure as Code",
            "overview": "Manage cloud resources declaratively with Terraform/OpenTofu HCL.",
            "why": "What is HCL & Infrastructure as Code is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Eliminates undocumented manual console clicks.",
            "steps": [
              "Start with the core goal: Manage cloud resources declaratively with Terraform/OpenTofu HCL.",
              "Study the standard syntax pattern (`# HCL declares desired cloud state; Terraform plans & applies diffs`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Predictable, repeatable infrastructure`).",
              "Avoid common pitfalls (Editing cloud resources manually in the web console after Terraform creates them (state drift!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# HCL declares desired cloud state; Terraform plans & applies diffs",
            "examples": [
              {
                "title": "What is HCL & Infrastructure as Code — Simple Example",
                "lang": "HCL",
                "code": "# HCL declares desired cloud state; Terraform plans & applies diffs",
                "output": "Predictable, repeatable infrastructure",
                "lineByLine": [
                  "Line 1 (Comment): HCL declares desired cloud state; Terraform plans & applies diffs",
                  "Key takeaway: Eliminates undocumented manual console clicks."
                ]
              }
            ],
            "useCases": [
              "Applying What is HCL & Infrastructure as Code in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Editing cloud resources manually in the web console after Terraform creates them (state drift!). Fix: Run terraform fmt and terraform validate before committing."
            ],
            "bestPractices": [
              "Run terraform fmt and terraform validate before committing."
            ],
            "recap": "What is HCL & Infrastructure as Code lets you manage cloud resources declaratively with terraform/opentofu hcl in HCL. Key rule to remember: Run terraform fmt and terraform validate before committing.",
            "practice": "Two popular open/standard tools executing HCL?",
            "solution": "Terraform and OpenTofu"
          }
        ],
        "practicalTask": {
          "title": "What is HCL & Infrastructure as Code Practice",
          "goal": "Experiment with What is HCL & Infrastructure as Code in HCL.",
          "steps": [
            "Read the lesson overview and trace how What is HCL & Infrastructure as Code behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# HCL declares desired cloud state; Terraform plans & applies diffs",
          "expected": "Predictable, repeatable infrastructure"
        },
        "quiz": [
          {
            "q": "In HCL (What is HCL & Infrastructure as Code), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run terraform fmt and terraform validate before committing.",
              "Editing cloud resources manually in the web console after Terraform creates them (state drift!).",
              "Skip testing edge cases and assume defaults handle What is HCL & Infrastructure as Code",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run terraform fmt and terraform validate before committing."
          }
        ]
      },
      {
        "title": "2. Blocks, Arguments & Expressions",
        "summary": "Understand resource/data/variable blocks and key = value syntax.",
        "lessons": [
          {
            "title": "Blocks, Arguments & Expressions",
            "overview": "Understand resource/data/variable blocks and key = value syntax.",
            "why": "Blocks, Arguments & Expressions is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: HCL consists cleanly of labeled blocks and arguments.",
            "steps": [
              "Start with the core goal: Understand resource/data/variable blocks and key = value syntax.",
              "Study the standard syntax pattern (`locals {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Defines reusable local expression env_tag.`).",
              "Avoid common pitfalls (Forgetting quotes around string values), then try the Practice Exercise below before moving on."
            ],
            "syntax": "locals {",
            "examples": [
              {
                "title": "Blocks, Arguments & Expressions — Simple Example",
                "lang": "HCL",
                "code": "locals {\n  env_tag = \"dev\"\n}",
                "output": "Defines reusable local expression env_tag.",
                "lineByLine": [
                  "Line 1 (`locals {`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`env_tag = \"dev\"`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: HCL consists cleanly of labeled blocks and arguments."
                ]
              }
            ],
            "useCases": [
              "Applying Blocks, Arguments & Expressions in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Forgetting quotes around string values. Fix: Use locals {} to compute shared naming prefixes once."
            ],
            "bestPractices": [
              "Use locals {} to compute shared naming prefixes once."
            ],
            "recap": "Blocks, Arguments & Expressions lets you understand resource/data/variable blocks and key = value syntax in HCL. Key rule to remember: Use locals {} to compute shared naming prefixes once.",
            "practice": "HCL block for intermediate computed constants?",
            "solution": "locals { ... }"
          }
        ],
        "practicalTask": {
          "title": "Blocks, Arguments & Expressions Practice",
          "goal": "Experiment with Blocks, Arguments & Expressions in HCL.",
          "steps": [
            "Read the lesson overview and trace how Blocks, Arguments & Expressions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "locals {\n  env_tag = \"dev\"\n}",
          "expected": "Defines reusable local expression env_tag."
        },
        "quiz": [
          {
            "q": "In HCL (Blocks, Arguments & Expressions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use locals {} to compute shared naming prefixes once.",
              "Forgetting quotes around string values.",
              "Skip testing edge cases and assume defaults handle Blocks, Arguments & Expressions",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use locals {} to compute shared naming prefixes once."
          }
        ]
      },
      {
        "title": "3. Providers & Required Versions",
        "summary": "Pin provider versions in terraform {} so builds never break unexpectedly.",
        "lessons": [
          {
            "title": "Providers & Required Versions",
            "overview": "Pin provider versions in terraform {} so builds never break unexpectedly.",
            "why": "Providers & Required Versions is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prevents surprise breaking API changes across machines.",
            "steps": [
              "Start with the core goal: Pin provider versions in terraform {} so builds never break unexpectedly.",
              "Study the standard syntax pattern (`terraform {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Locks AWS provider cleanly to compatible 5.x releases.`).",
              "Avoid common pitfalls (Leaving provider versions unpinned in shared team repos), then try the Practice Exercise below before moving on."
            ],
            "syntax": "terraform {",
            "examples": [
              {
                "title": "Providers & Required Versions — Simple Example",
                "lang": "HCL",
                "code": "terraform {\n  required_providers {\n    aws = { source = \"hashicorp/aws\", version = \"~> 5.0\" }\n  }\n}",
                "output": "Locks AWS provider cleanly to compatible 5.x releases.",
                "lineByLine": [
                  "Line 1 (`terraform {`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`required_providers {`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`aws = { source = \"hashicorp/aws\", version = \"~> 5.0\" }`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Prevents surprise breaking API changes across machines."
                ]
              }
            ],
            "useCases": [
              "Applying Providers & Required Versions in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Leaving provider versions unpinned in shared team repos. Fix: Commit .terraform.lock.hcl so every engineer uses exact provider hashes."
            ],
            "bestPractices": [
              "Commit .terraform.lock.hcl so every engineer uses exact provider hashes."
            ],
            "recap": "Providers & Required Versions lets you pin provider versions in terraform {} so builds never break unexpectedly in HCL. Key rule to remember: Commit .terraform.lock.hcl so every engineer uses exact provider hashes.",
            "practice": "Lockfile generated by terraform init?",
            "solution": ".terraform.lock.hcl"
          }
        ],
        "practicalTask": {
          "title": "Providers & Required Versions Practice",
          "goal": "Experiment with Providers & Required Versions in HCL.",
          "steps": [
            "Read the lesson overview and trace how Providers & Required Versions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "terraform {\n  required_providers {\n    aws = { source = \"hashicorp/aws\", version = \"~> 5.0\" }\n  }\n}",
          "expected": "Locks AWS provider cleanly to compatible 5.x releases."
        },
        "quiz": [
          {
            "q": "In HCL (Providers & Required Versions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Commit .terraform.lock.hcl so every engineer uses exact provider hashes.",
              "Leaving provider versions unpinned in shared team repos.",
              "Skip testing edge cases and assume defaults handle Providers & Required Versions",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Commit .terraform.lock.hcl so every engineer uses exact provider hashes."
          }
        ]
      },
      {
        "title": "4. Resources, Variables & Outputs",
        "summary": "Declare cloud resources, input variables, and exported outputs.",
        "lessons": [
          {
            "title": "resource, variable & output Blocks",
            "overview": "HCL declares the desired end state of cloud resources; Terraform diffs your .tf files against state and applies only necessary changes.",
            "why": "Clicking in cloud consoles is error-prone and non-reproducible; IaC lets teams review infrastructure in Git pull requests.",
            "steps": [
              "Define required_providers in terraform {}.",
              "Declare resources: resource \"aws_s3_bucket\" \"site\" { ... }.",
              "Run terraform fmt && terraform validate && terraform plan."
            ],
            "syntax": "variable \"env\" { type = string }\nresource \"aws_s3_bucket\" \"assets\" {\n  bucket = \"techspace-${var.env}\"\n}",
            "examples": [
              {
                "title": "S3 Bucket + Output in HCL",
                "lang": "HCL (Terraform)",
                "code": "terraform {\n  required_version = \">= 1.6\"\n}\n\nvariable \"project\" {\n  type    = string\n  default = \"techspace\"\n}\n\nresource \"aws_s3_bucket\" \"static\" {\n  bucket = \"${var.project}-assets-demo\"\n}\n\noutput \"bucket_arn\" {\n  value = aws_s3_bucket.static.arn\n}",
                "output": "Plan: 1 to add, 0 to change, 0 to destroy.",
                "lineByLine": [
                  "${var.project} interpolates variables cleanly.",
                  "output exposes created attributes for CI scripts."
                ]
              }
            ],
            "useCases": [
              "Applying resource, variable & output Blocks in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Committing terraform.tfstate (which can contain secrets) or AWS keys to Git. Fix: Store state remotely (S3 + locking) and run terraform fmt before committing."
            ],
            "bestPractices": [
              "Store state remotely (S3 + locking) and run terraform fmt before committing."
            ],
            "recap": "HCL turns cloud infrastructure into reviewable, repeatable code.",
            "practice": "What command previews infrastructure changes WITHOUT creating or deleting anything?",
            "solution": "terraform plan"
          }
        ],
        "practicalTask": {
          "title": "Resources, Variables & Outputs Mini-Task",
          "goal": "Practice Resources, Variables & Outputs in HCL.",
          "steps": [
            "Read the lesson overview and trace how resource, variable & output Blocks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "terraform {\n  required_version = \">= 1.6\"\n}\n\nvariable \"project\" {\n  type    = string\n  default = \"techspace\"\n}\n\nresource \"aws_s3_bucket\" \"static\" {\n  bucket = \"${var.project}-assets-demo\"\n}\n\noutput \"bucket_arn\" {\n  value = aws_s3_bucket.static.arn\n}",
          "expected": "Plan: 1 to add, 0 to change, 0 to destroy."
        },
        "quiz": [
          {
            "q": "In HCL (Resources, Variables & Outputs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Store state remotely (S3 + locking) and run terraform fmt before committing.",
              "Committing terraform.tfstate (which can contain secrets) or AWS keys to Git.",
              "Skip testing edge cases and assume defaults handle Resources, Variables & Outputs",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Store state remotely (S3 + locking) and run terraform fmt before committing."
          }
        ]
      },
      {
        "title": "5. Input Variable Types & Validation",
        "summary": "Constrain variable types, descriptions, and custom validation rules.",
        "lessons": [
          {
            "title": "Input Variable Types & Validation",
            "overview": "Constrain variable types, descriptions, and custom validation rules.",
            "why": "Input Variable Types & Validation is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Custom validation catches typos before touching cloud APIs.",
            "steps": [
              "Start with the core goal: Constrain variable types, descriptions, and custom validation rules.",
              "Study the standard syntax pattern (`variable \"port\" {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Rejects invalid ports cleanly during terraform plan.`).",
              "Avoid common pitfalls (Using type = any without descriptions or constraints), then try the Practice Exercise below before moving on."
            ],
            "syntax": "variable \"port\" {",
            "examples": [
              {
                "title": "Input Variable Types & Validation — Simple Example",
                "lang": "HCL",
                "code": "variable \"port\" {\n  type    = number\n  default = 8080\n  validation { condition = var.port > 0 && var.port < 65536\n               error_message = \"Port must be 1-65535.\" }\n}",
                "output": "Rejects invalid ports cleanly during terraform plan.",
                "lineByLine": [
                  "Line 1 (`variable \"port\" {`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`type    = number`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`default = 8080`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`validation { condition = var.port > 0 && var.port < 65536`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`error_message = \"Port must be 1-65535.\" }`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`}`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Custom validation catches typos before touching cloud APIs."
                ]
              }
            ],
            "useCases": [
              "Applying Input Variable Types & Validation in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Using type = any without descriptions or constraints. Fix: Mark secret variables with sensitive = true so plan hides their values."
            ],
            "bestPractices": [
              "Mark secret variables with sensitive = true so plan hides their values."
            ],
            "recap": "Input Variable Types & Validation lets you constrain variable types, descriptions, and custom validation rules in HCL. Key rule to remember: Mark secret variables with sensitive = true so plan hides their values.",
            "practice": "Attribute hiding secret values in CLI output?",
            "solution": "sensitive = true"
          }
        ],
        "practicalTask": {
          "title": "Input Variable Types & Validation Practice",
          "goal": "Experiment with Input Variable Types & Validation in HCL.",
          "steps": [
            "Read the lesson overview and trace how Input Variable Types & Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "variable \"port\" {\n  type    = number\n  default = 8080\n  validation { condition = var.port > 0 && var.port < 65536\n               error_message = \"Port must be 1-65535.\" }\n}",
          "expected": "Rejects invalid ports cleanly during terraform plan."
        },
        "quiz": [
          {
            "q": "In HCL (Input Variable Types & Validation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Mark secret variables with sensitive = true so plan hides their values.",
              "Using type = any without descriptions or constraints.",
              "Skip testing edge cases and assume defaults handle Input Variable Types & Validation",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Mark secret variables with sensitive = true so plan hides their values."
          }
        ]
      },
      {
        "title": "6. Data Sources (Reading Existing Infra)",
        "summary": "Query existing VPCs, AMIs, or caller identity without managing them.",
        "lessons": [
          {
            "title": "Data Sources (Reading Existing Infra)",
            "overview": "Query existing VPCs, AMIs, or caller identity without managing them.",
            "why": "Data Sources (Reading Existing Infra) is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Avoids hardcoding environment-specific AMI IDs or account numbers.",
            "steps": [
              "Start with the core goal: Query existing VPCs, AMIs, or caller identity without managing them.",
              "Study the standard syntax pattern (`data \"aws_caller_identity\" \"current\" {}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Looks up current AWS account ID dynamically.`).",
              "Avoid common pitfalls (Hardcoding region-specific AMI IDs (use data \"aws_ami\" instead!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "data \"aws_caller_identity\" \"current\" {}",
            "examples": [
              {
                "title": "Data Sources (Reading Existing Infra) — Simple Example",
                "lang": "HCL",
                "code": "data \"aws_caller_identity\" \"current\" {}\n# Reference via: data.aws_caller_identity.current.account_id",
                "output": "Looks up current AWS account ID dynamically.",
                "lineByLine": [
                  "Line 1 (`data \"aws_caller_identity\" \"current\" {}`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): Reference via: data.aws_caller_identity.current.account_id",
                  "Key takeaway: Avoids hardcoding environment-specific AMI IDs or account numbers."
                ]
              }
            ],
            "useCases": [
              "Applying Data Sources (Reading Existing Infra) in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Hardcoding region-specific AMI IDs (use data \"aws_ami\" instead!)."
            ],
            "bestPractices": [
              "Prefer data sources for shared read-only lookups."
            ],
            "recap": "Data Sources (Reading Existing Infra) lets you query existing vpcs, amis, or caller identity without managing them in HCL. Key rule to remember: Prefer data sources for shared read-only lookups.",
            "practice": "Block type reading existing external resources?",
            "solution": "data"
          }
        ],
        "practicalTask": {
          "title": "Data Sources (Reading Existing Infra) Practice",
          "goal": "Experiment with Data Sources (Reading Existing Infra) in HCL.",
          "steps": [
            "Read the lesson overview and trace how Data Sources (Reading Existing Infra) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "data \"aws_caller_identity\" \"current\" {}\n# Reference via: data.aws_caller_identity.current.account_id",
          "expected": "Looks up current AWS account ID dynamically."
        },
        "quiz": [
          {
            "q": "In HCL (Data Sources (Reading Existing Infra)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer data sources for shared read-only lookups.",
              "Hardcoding region-specific AMI IDs (use data \"aws_ami\" instead!).",
              "Skip testing edge cases and assume defaults handle Data Sources (Reading Existing Infra)",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer data sources for shared read-only lookups."
          }
        ]
      },
      {
        "title": "7. Implicit & Explicit Dependencies",
        "summary": "Let Terraform order creation automatically via references.",
        "lessons": [
          {
            "title": "Implicit & Explicit Dependencies",
            "overview": "Let Terraform order creation automatically via references.",
            "why": "Implicit & Explicit Dependencies is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Terraform builds a DAG (Directed Acyclic Graph) and creates independent resources in parallel!",
            "steps": [
              "Start with the core goal: Let Terraform order creation automatically via references.",
              "Study the standard syntax pattern (`// Referencing aws_vpc.main.id creates an automatic dependency edge!`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Creates VPC before Subnet automatically.`).",
              "Avoid common pitfalls (Adding depends_on everywhere unnecessarily (slows plans)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Referencing aws_vpc.main.id creates an automatic dependency edge!",
            "examples": [
              {
                "title": "Implicit & Explicit Dependencies — Simple Example",
                "lang": "HCL",
                "code": "// Referencing aws_vpc.main.id creates an automatic dependency edge!\n// Use depends_on = [...] only when a hidden runtime dependency exists",
                "output": "Creates VPC before Subnet automatically.",
                "lineByLine": [
                  "Line 1 (Comment): Referencing aws_vpc.main.id creates an automatic dependency edge!",
                  "Line 2 (Comment): Use depends_on = [...] only when a hidden runtime dependency exists",
                  "Key takeaway: Terraform builds a DAG (Directed Acyclic Graph) and creates independent resources in parallel!"
                ]
              }
            ],
            "useCases": [
              "Applying Implicit & Explicit Dependencies in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Adding depends_on everywhere unnecessarily (slows plans). Fix: Rely on attribute references like aws_vpc.main.id."
            ],
            "bestPractices": [
              "Rely on attribute references like aws_vpc.main.id."
            ],
            "recap": "Implicit & Explicit Dependencies lets you let terraform order creation automatically via references in HCL. Key rule to remember: Rely on attribute references like aws_vpc.main.id.",
            "practice": "How does Terraform automatically know creation order?",
            "solution": "By analyzing resource attribute references into a dependency DAG."
          }
        ],
        "practicalTask": {
          "title": "Implicit & Explicit Dependencies Practice",
          "goal": "Experiment with Implicit & Explicit Dependencies in HCL.",
          "steps": [
            "Read the lesson overview and trace how Implicit & Explicit Dependencies behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Referencing aws_vpc.main.id creates an automatic dependency edge!\n// Use depends_on = [...] only when a hidden runtime dependency exists",
          "expected": "Creates VPC before Subnet automatically."
        },
        "quiz": [
          {
            "q": "In HCL (Implicit & Explicit Dependencies), which practice should you follow to avoid common mistakes?",
            "options": [
              "Rely on attribute references like aws_vpc.main.id.",
              "Adding depends_on everywhere unnecessarily (slows plans).",
              "Skip testing edge cases and assume defaults handle Implicit & Explicit Dependencies",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Rely on attribute references like aws_vpc.main.id."
          }
        ]
      },
      {
        "title": "8. count vs for_each Meta-Arguments",
        "summary": "Create multiple resources cleanly—prefer for_each over count!",
        "lessons": [
          {
            "title": "count vs for_each Meta-Arguments",
            "overview": "Create multiple resources cleanly—prefer for_each over count!",
            "why": "count vs for_each Meta-Arguments is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Removing an item from the middle of a count list destroys and recreates later items!",
            "steps": [
              "Start with the core goal: Create multiple resources cleanly—prefer for_each over count!.",
              "Study the standard syntax pattern (`variable \"buckets\" { default = toset([\"logs\", \"assets\"]) }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Identifies each bucket by stable key ('logs', 'assets') instead of fragile numeric index!`).",
              "Avoid common pitfalls (Using count = length(var.list) for named resources that may be removed individually), then try the Practice Exercise below before moving on."
            ],
            "syntax": "variable \"buckets\" { default = toset([\"logs\", \"assets\"]) }",
            "examples": [
              {
                "title": "count vs for_each Meta-Arguments — Simple Example",
                "lang": "HCL",
                "code": "variable \"buckets\" { default = toset([\"logs\", \"assets\"]) }\nresource \"aws_s3_bucket\" \"b\" {\n  for_each = var.buckets\n  bucket   = \"techspace-${each.key}\"\n}",
                "output": "Identifies each bucket by stable key ('logs', 'assets') instead of fragile numeric index!",
                "lineByLine": [
                  "Line 1 (`variable \"buckets\" { default = toset([\"logs\", \"assets\"]) }`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`resource \"aws_s3_bucket\" \"b\" {`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`for_each = var.buckets`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`bucket   = \"techspace-${each.key}\"`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Removing an item from the middle of a count list destroys and recreates later items!"
                ]
              }
            ],
            "useCases": [
              "Applying count vs for_each Meta-Arguments in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Using count = length(var.list) for named resources that may be removed individually. Fix: Use count only for simple 0/1 feature toggles (count = var.enabled ? 1 : 0); use for_each for sets/maps."
            ],
            "bestPractices": [
              "Use count only for simple 0/1 feature toggles (count = var.enabled ? 1 : 0); use for_each for sets/maps."
            ],
            "recap": "count vs for_each Meta-Arguments lets you create multiple resources cleanly—prefer for_each over count! in HCL. Key rule to remember: Use count only for simple 0/1 feature toggles (count = var.enabled ? 1 : 0); use for_each for sets/maps.",
            "practice": "Why prefer for_each over count for multiple resources?",
            "solution": "for_each keys by map/set key so removing 1 item doesn't shift/recreate neighbors."
          }
        ],
        "practicalTask": {
          "title": "count vs for_each Meta-Arguments Practice",
          "goal": "Experiment with count vs for_each Meta-Arguments in HCL.",
          "steps": [
            "Read the lesson overview and trace how count vs for_each Meta-Arguments behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "variable \"buckets\" { default = toset([\"logs\", \"assets\"]) }\nresource \"aws_s3_bucket\" \"b\" {\n  for_each = var.buckets\n  bucket   = \"techspace-${each.key}\"\n}",
          "expected": "Identifies each bucket by stable key ('logs', 'assets') instead of fragile numeric index!"
        },
        "quiz": [
          {
            "q": "In HCL (count vs for_each Meta-Arguments), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use count only for simple 0/1 feature toggles (count = var.enabled ? 1 : 0); use for_each for sets/maps.",
              "Using count = length(var.list) for named resources that may be removed individually.",
              "Skip testing edge cases and assume defaults handle count vs for_each Meta-Arguments",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use count only for simple 0/1 feature toggles (count = var.enabled ? 1 : 0); use for_each for sets/maps."
          }
        ]
      },
      {
        "title": "9. Dynamic Blocks & Built-in Functions",
        "summary": "Generate repeated nested blocks cleanly and use format/merge/lookup.",
        "lessons": [
          {
            "title": "Dynamic Blocks & Built-in Functions",
            "overview": "Generate repeated nested blocks cleanly and use format/merge/lookup.",
            "why": "Dynamic Blocks & Built-in Functions is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: HCL functions handle CIDR subnetting, JSON encoding (jsonencode), and map merges cleanly.",
            "steps": [
              "Start with the core goal: Generate repeated nested blocks cleanly and use format/merge/lookup.",
              "Study the standard syntax pattern (`// Built-in HCL functions: merge(var.tags, { Env = var.env }), cidrsubnet(...)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Avoids repeating 5 identical ingress rule blocks.`).",
              "Avoid common pitfalls (Hand-writing raw multiline JSON IAM policies instead of jsonencode({...})), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Built-in HCL functions: merge(var.tags, { Env = var.env }), cidrsubnet(...)",
            "examples": [
              {
                "title": "Dynamic Blocks & Built-in Functions — Simple Example",
                "lang": "HCL",
                "code": "// Built-in HCL functions: merge(var.tags, { Env = var.env }), cidrsubnet(...)\n// dynamic \"ingress\" { for_each = var.ports ... }",
                "output": "Avoids repeating 5 identical ingress rule blocks.",
                "lineByLine": [
                  "Line 1 (Comment): Built-in HCL functions: merge(var.tags, { Env = var.env }), cidrsubnet(...)",
                  "Line 2 (Comment): dynamic \"ingress\" { for_each = var.ports ... }",
                  "Key takeaway: HCL functions handle CIDR subnetting, JSON encoding (jsonencode), and map merges cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Dynamic Blocks & Built-in Functions in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Hand-writing raw multiline JSON IAM policies instead of jsonencode({...})."
            ],
            "bestPractices": [
              "Prefer jsonencode() over heredoc JSON strings for IAM policies."
            ],
            "recap": "Dynamic Blocks & Built-in Functions lets you generate repeated nested blocks cleanly and use format/merge/lookup in HCL. Key rule to remember: Prefer jsonencode() over heredoc JSON strings for IAM policies.",
            "practice": "HCL function safely encoding maps into JSON?",
            "solution": "jsonencode(...)"
          }
        ],
        "practicalTask": {
          "title": "Dynamic Blocks & Built-in Functions Practice",
          "goal": "Experiment with Dynamic Blocks & Built-in Functions in HCL.",
          "steps": [
            "Read the lesson overview and trace how Dynamic Blocks & Built-in Functions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Built-in HCL functions: merge(var.tags, { Env = var.env }), cidrsubnet(...)\n// dynamic \"ingress\" { for_each = var.ports ... }",
          "expected": "Avoids repeating 5 identical ingress rule blocks."
        },
        "quiz": [
          {
            "q": "In HCL (Dynamic Blocks & Built-in Functions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer jsonencode() over heredoc JSON strings for IAM policies.",
              "Hand-writing raw multiline JSON IAM policies instead of jsonencode({...}).",
              "Skip testing edge cases and assume defaults handle Dynamic Blocks & Built-in Functions",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer jsonencode() over heredoc JSON strings for IAM policies."
          }
        ]
      },
      {
        "title": "10. Lifecycle Rules (prevent_destroy & create_before_destroy)",
        "summary": "Protect critical databases from accidental deletion.",
        "lessons": [
          {
            "title": "Lifecycle Rules (prevent_destroy & create_before_destroy)",
            "overview": "Protect critical databases from accidental deletion.",
            "why": "Lifecycle Rules (prevent_destroy & create_before_destroy) is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Safety guardrail against catastrophic human typos.",
            "steps": [
              "Start with the core goal: Protect critical databases from accidental deletion.",
              "Study the standard syntax pattern (`lifecycle {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Blocks terraform destroy from wiping production databases or stateful storage.`).",
              "Avoid common pitfalls (Leaving stateful production RDS databases unprotected), then try the Practice Exercise below before moving on."
            ],
            "syntax": "lifecycle {",
            "examples": [
              {
                "title": "Lifecycle Rules (prevent_destroy & create_before_destroy) — Simple Example",
                "lang": "HCL",
                "code": "lifecycle {\n  prevent_destroy = true\n}",
                "output": "Blocks terraform destroy from wiping production databases or stateful storage.",
                "lineByLine": [
                  "Line 1 (`lifecycle {`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`prevent_destroy = true`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Safety guardrail against catastrophic human typos."
                ]
              }
            ],
            "useCases": [
              "Applying Lifecycle Rules (prevent_destroy & create_before_destroy) in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Leaving stateful production RDS databases unprotected. Fix: Use create_before_destroy = true for zero-downtime replacement of load-balanced instances."
            ],
            "bestPractices": [
              "Use create_before_destroy = true for zero-downtime replacement of load-balanced instances."
            ],
            "recap": "Lifecycle Rules (prevent_destroy & create_before_destroy) lets you protect critical databases from accidental deletion in HCL. Key rule to remember: Use create_before_destroy = true for zero-downtime replacement of load-balanced instances.",
            "practice": "Lifecycle flag blocking accidental deletion?",
            "solution": "prevent_destroy = true"
          }
        ],
        "practicalTask": {
          "title": "Lifecycle Rules (prevent_destroy & create_before_destroy) Practice",
          "goal": "Experiment with Lifecycle Rules (prevent_destroy & create_before_destroy) in HCL.",
          "steps": [
            "Read the lesson overview and trace how Lifecycle Rules (prevent_destroy & create_before_destroy) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "lifecycle {\n  prevent_destroy = true\n}",
          "expected": "Blocks terraform destroy from wiping production databases or stateful storage."
        },
        "quiz": [
          {
            "q": "In HCL (Lifecycle Rules (prevent_destroy & create_before_destroy)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use create_before_destroy = true for zero-downtime replacement of load-balanced instances.",
              "Leaving stateful production RDS databases unprotected.",
              "Skip testing edge cases and assume defaults handle Lifecycle Rules (prevent_destroy & create_before_destroy)",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use create_before_destroy = true for zero-downtime replacement of load-balanced instances."
          }
        ]
      },
      {
        "title": "11. Reusable Terraform Modules",
        "summary": "Package VPC + Subnets + Security Groups into clean local or registry modules.",
        "lessons": [
          {
            "title": "Reusable Terraform Modules",
            "overview": "Package VPC + Subnets + Security Groups into clean local or registry modules.",
            "why": "Reusable Terraform Modules is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keeps staging and production 100% consistent.",
            "steps": [
              "Start with the core goal: Package VPC + Subnets + Security Groups into clean local or registry modules.",
              "Study the standard syntax pattern (`module \"vpc\" {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Encapsulates repeated cloud patterns behind clean variables and outputs.`).",
              "Avoid common pitfalls (Copy-pasting 400 lines of identical networking HCL across dev/staging/prod folders), then try the Practice Exercise below before moving on."
            ],
            "syntax": "module \"vpc\" {",
            "examples": [
              {
                "title": "Reusable Terraform Modules — Simple Example",
                "lang": "HCL",
                "code": "module \"vpc\" {\n  source = \"./modules/vpc\"\n  cidr   = \"10.0.0.0/16\"\n}",
                "output": "Encapsulates repeated cloud patterns behind clean variables and outputs.",
                "lineByLine": [
                  "Line 1 (`module \"vpc\" {`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`source = \"./modules/vpc\"`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`cidr   = \"10.0.0.0/16\"`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Keeps staging and production 100% consistent."
                ]
              }
            ],
            "useCases": [
              "Applying Reusable Terraform Modules in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Copy-pasting 400 lines of identical networking HCL across dev/staging/prod folders. Fix: Keep modules focused and document inputs/outputs clearly."
            ],
            "bestPractices": [
              "Keep modules focused and document inputs/outputs clearly."
            ],
            "recap": "Reusable Terraform Modules lets you package vpc + subnets + security groups into clean local or registry modules in HCL. Key rule to remember: Keep modules focused and document inputs/outputs clearly.",
            "practice": "Block keyword invoking a reusable module?",
            "solution": "module"
          }
        ],
        "practicalTask": {
          "title": "Reusable Terraform Modules Practice",
          "goal": "Experiment with Reusable Terraform Modules in HCL.",
          "steps": [
            "Read the lesson overview and trace how Reusable Terraform Modules behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "module \"vpc\" {\n  source = \"./modules/vpc\"\n  cidr   = \"10.0.0.0/16\"\n}",
          "expected": "Encapsulates repeated cloud patterns behind clean variables and outputs."
        },
        "quiz": [
          {
            "q": "In HCL (Reusable Terraform Modules), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep modules focused and document inputs/outputs clearly.",
              "Copy-pasting 400 lines of identical networking HCL across dev/staging/prod folders.",
              "Skip testing edge cases and assume defaults handle Reusable Terraform Modules",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep modules focused and document inputs/outputs clearly."
          }
        ]
      },
      {
        "title": "12. State Management & Remote Backends",
        "summary": "Store terraform.tfstate remotely with locking—never in Git!",
        "lessons": [
          {
            "title": "State Management & Remote Backends",
            "overview": "Store terraform.tfstate remotely with locking—never in Git!",
            "why": "State Management & Remote Backends is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Remote encrypted state protects sensitive outputs and enables team CI/CD.",
            "steps": [
              "Start with the core goal: Store terraform.tfstate remotely with locking—never in Git!.",
              "Study the standard syntax pattern (`terraform {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Prevents two engineers from corrupting state simultaneously.`).",
              "Avoid common pitfalls (Running terraform apply locally from laptop with unshared local state), then try the Practice Exercise below before moving on."
            ],
            "syntax": "terraform {",
            "examples": [
              {
                "title": "State Management & Remote Backends — Simple Example",
                "lang": "HCL",
                "code": "terraform {\n  backend \"s3\" { bucket = \"tf-state-prod\"; key = \"app/terraform.tfstate\"; use_lockfile = true }\n}",
                "output": "Prevents two engineers from corrupting state simultaneously.",
                "lineByLine": [
                  "Line 1 (`terraform {`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`backend \"s3\" { bucket = \"tf-state-prod\"; key = \"app/terraform.tfstate\"; use_lockfile = true }`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core HCL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Remote encrypted state protects sensitive outputs and enables team CI/CD."
                ]
              }
            ],
            "useCases": [
              "Applying State Management & Remote Backends in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Running terraform apply locally from laptop with unshared local state. Fix: Never edit terraform.tfstate manually by hand."
            ],
            "bestPractices": [
              "Never edit terraform.tfstate manually by hand."
            ],
            "recap": "State Management & Remote Backends lets you store terraform.tfstate remotely with locking—never in git! in HCL. Key rule to remember: Never edit terraform.tfstate manually by hand.",
            "practice": "Why must remote state support locking?",
            "solution": "Prevents concurrent applies from corrupting infrastructure state."
          }
        ],
        "practicalTask": {
          "title": "State Management & Remote Backends Practice",
          "goal": "Experiment with State Management & Remote Backends in HCL.",
          "steps": [
            "Read the lesson overview and trace how State Management & Remote Backends behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "terraform {\n  backend \"s3\" { bucket = \"tf-state-prod\"; key = \"app/terraform.tfstate\"; use_lockfile = true }\n}",
          "expected": "Prevents two engineers from corrupting state simultaneously."
        },
        "quiz": [
          {
            "q": "In HCL (State Management & Remote Backends), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never edit terraform.tfstate manually by hand.",
              "Running terraform apply locally from laptop with unshared local state.",
              "Skip testing edge cases and assume defaults handle State Management & Remote Backends",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never edit terraform.tfstate manually by hand."
          }
        ]
      },
      {
        "title": "13. Workspaces & Environment Separation",
        "summary": "Separate dev, staging, and prod cleanly without cross-contamination.",
        "lessons": [
          {
            "title": "Workspaces & Environment Separation",
            "overview": "Separate dev, staging, and prod cleanly without cross-contamination.",
            "why": "Workspaces & Environment Separation is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Dedicated env directories prevent accidental prod changes during dev work.",
            "steps": [
              "Start with the core goal: Separate dev, staging, and prod cleanly without cross-contamination.",
              "Study the standard syntax pattern (`# Separate folders (envs/dev, envs/prod) give stricter isolation than shared workspaces`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Isolates production credentials and state files cleanly.`).",
              "Avoid common pitfalls (Sharing one state file across dev and production), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Separate folders (envs/dev, envs/prod) give stricter isolation than shared workspaces",
            "examples": [
              {
                "title": "Workspaces & Environment Separation — Simple Example",
                "lang": "HCL",
                "code": "# Separate folders (envs/dev, envs/prod) give stricter isolation than shared workspaces\n# Check current workspace: terraform.workspace",
                "output": "Isolates production credentials and state files cleanly.",
                "lineByLine": [
                  "Line 1 (Comment): Separate folders (envs/dev, envs/prod) give stricter isolation than shared workspaces",
                  "Line 2 (Comment): Check current workspace: terraform.workspace",
                  "Key takeaway: Dedicated env directories prevent accidental prod changes during dev work."
                ]
              }
            ],
            "useCases": [
              "Applying Workspaces & Environment Separation in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Sharing one state file across dev and production. Fix: Use separate AWS accounts/projects for prod vs dev."
            ],
            "bestPractices": [
              "Use separate AWS accounts/projects for prod vs dev."
            ],
            "recap": "Workspaces & Environment Separation lets you separate dev, staging, and prod cleanly without cross-contamination in HCL. Key rule to remember: Use separate AWS accounts/projects for prod vs dev.",
            "practice": "Expression returning active Terraform workspace name?",
            "solution": "terraform.workspace"
          }
        ],
        "practicalTask": {
          "title": "Workspaces & Environment Separation Practice",
          "goal": "Experiment with Workspaces & Environment Separation in HCL.",
          "steps": [
            "Read the lesson overview and trace how Workspaces & Environment Separation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Separate folders (envs/dev, envs/prod) give stricter isolation than shared workspaces\n# Check current workspace: terraform.workspace",
          "expected": "Isolates production credentials and state files cleanly."
        },
        "quiz": [
          {
            "q": "In HCL (Workspaces & Environment Separation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use separate AWS accounts/projects for prod vs dev.",
              "Sharing one state file across dev and production.",
              "Skip testing edge cases and assume defaults handle Workspaces & Environment Separation",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use separate AWS accounts/projects for prod vs dev."
          }
        ]
      },
      {
        "title": "14. Workflow: fmt, validate, plan & apply",
        "summary": "Run the safe 4-step HCL lifecycle on every change.",
        "lessons": [
          {
            "title": "Workflow: fmt, validate, plan & apply",
            "overview": "Run the safe 4-step HCL lifecycle on every change.",
            "why": "Workflow: fmt, validate, plan & apply is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Saving plan output ensures apply runs the exact reviewed diff.",
            "steps": [
              "Start with the core goal: Run the safe 4-step HCL lifecycle on every change.",
              "Study the standard syntax pattern (`# terraform fmt -check && terraform validate && terraform plan -out=tfplan`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Catches formatting, syntax, and unexpected deletions before applying.`).",
              "Avoid common pitfalls (Running terraform apply -auto-approve blindly without reading the plan!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# terraform fmt -check && terraform validate && terraform plan -out=tfplan",
            "examples": [
              {
                "title": "Workflow: fmt, validate, plan & apply — Simple Example",
                "lang": "HCL",
                "code": "# terraform fmt -check && terraform validate && terraform plan -out=tfplan",
                "output": "Catches formatting, syntax, and unexpected deletions before applying.",
                "lineByLine": [
                  "Line 1 (Comment): terraform fmt -check && terraform validate && terraform plan -out=tfplan",
                  "Key takeaway: Saving plan output ensures apply runs the exact reviewed diff."
                ]
              }
            ],
            "useCases": [
              "Applying Workflow: fmt, validate, plan & apply in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Running terraform apply -auto-approve blindly without reading the plan!. Fix: Always inspect 'Plan: X to add, Y to change, Z to destroy'—especially destroys!"
            ],
            "bestPractices": [
              "Always inspect 'Plan: X to add, Y to change, Z to destroy'—especially destroys!"
            ],
            "recap": "Workflow: fmt, validate, plan & apply lets you run the safe 4-step hcl lifecycle on every change in HCL. Key rule to remember: Always inspect 'Plan: X to add, Y to change, Z to destroy'—especially destroys!",
            "practice": "Command fixing HCL indentation automatically?",
            "solution": "terraform fmt"
          }
        ],
        "practicalTask": {
          "title": "Workflow: fmt, validate, plan & apply Practice",
          "goal": "Experiment with Workflow: fmt, validate, plan & apply in HCL.",
          "steps": [
            "Read the lesson overview and trace how Workflow: fmt, validate, plan & apply behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# terraform fmt -check && terraform validate && terraform plan -out=tfplan",
          "expected": "Catches formatting, syntax, and unexpected deletions before applying."
        },
        "quiz": [
          {
            "q": "In HCL (Workflow: fmt, validate, plan & apply), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always inspect 'Plan: X to add, Y to change, Z to destroy'—especially destroys!",
              "Running terraform apply -auto-approve blindly without reading the plan!.",
              "Skip testing edge cases and assume defaults handle Workflow: fmt, validate, plan & apply",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always inspect 'Plan: X to add, Y to change, Z to destroy'—especially destroys!"
          }
        ]
      },
      {
        "title": "15. IaC Security Scanning & Policy Checks",
        "summary": "Scan HCL for public buckets and open 0.0.0.0/0 ports with tfsec/Checkov.",
        "lessons": [
          {
            "title": "IaC Security Scanning & Policy Checks",
            "overview": "Scan HCL for public buckets and open 0.0.0.0/0 ports with tfsec/Checkov.",
            "why": "IaC Security Scanning & Policy Checks is an essential building block in HCL. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Fixing insecure defaults in code takes 10 seconds vs days after breach.",
            "steps": [
              "Start with the core goal: Scan HCL for public buckets and open 0.0.0.0/0 ports with tfsec/Checkov.",
              "Study the standard syntax pattern (`# checkov -d .  |  trivy config .`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Catches cloud misconfigurations inside pull requests.`).",
              "Avoid common pitfalls (Checking security only after deploying infrastructure to AWS), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# checkov -d .  |  trivy config .",
            "examples": [
              {
                "title": "IaC Security Scanning & Policy Checks — Simple Example",
                "lang": "HCL",
                "code": "# checkov -d .  |  trivy config .\n# Flags unencrypted S3, open SSH 0.0.0.0/0 before cloud deploy!",
                "output": "Catches cloud misconfigurations inside pull requests.",
                "lineByLine": [
                  "Line 1 (Comment): checkov -d .  |  trivy config .",
                  "Line 2 (Comment): Flags unencrypted S3, open SSH 0.0.0.0/0 before cloud deploy!",
                  "Key takeaway: Fixing insecure defaults in code takes 10 seconds vs days after breach."
                ]
              }
            ],
            "useCases": [
              "Applying IaC Security Scanning & Policy Checks in day-to-day HCL development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Checking security only after deploying infrastructure to AWS. Fix: Run trivy config / checkov in GitHub Actions alongside terraform validate."
            ],
            "bestPractices": [
              "Run trivy config / checkov in GitHub Actions alongside terraform validate."
            ],
            "recap": "IaC Security Scanning & Policy Checks lets you scan hcl for public buckets and open 0.0.0.0/0 ports with tfsec/checkov in HCL. Key rule to remember: Run trivy config / checkov in GitHub Actions alongside terraform validate.",
            "practice": "Open-source tool scanning Terraform HCL for security flaws?",
            "solution": "Trivy / Checkov / tfsec"
          }
        ],
        "practicalTask": {
          "title": "IaC Security Scanning & Policy Checks Practice",
          "goal": "Experiment with IaC Security Scanning & Policy Checks in HCL.",
          "steps": [
            "Read the lesson overview and trace how IaC Security Scanning & Policy Checks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# checkov -d .  |  trivy config .\n# Flags unencrypted S3, open SSH 0.0.0.0/0 before cloud deploy!",
          "expected": "Catches cloud misconfigurations inside pull requests."
        },
        "quiz": [
          {
            "q": "In HCL (IaC Security Scanning & Policy Checks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run trivy config / checkov in GitHub Actions alongside terraform validate.",
              "Checking security only after deploying infrastructure to AWS.",
              "Skip testing edge cases and assume defaults handle IaC Security Scanning & Policy Checks",
              "Copy code blindly without checking HCL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run trivy config / checkov in GitHub Actions alongside terraform validate."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Static Website Hosting Blueprint in HCL",
        "difficulty": "Intermediate",
        "description": "Author clean Terraform HCL defining a private S3 bucket, versioning, and output URL.",
        "skills": [
          "HCL",
          "Terraform",
          "Variables & Outputs"
        ],
        "requirements": [
          "Pass terraform fmt -check and terraform validate."
        ],
        "setup": "Terraform CLI (no cloud spend needed for fmt/validate!).",
        "plan": [
          "Write main.tf, variables.tf, outputs.tf.",
          "Run terraform init -backend=false && terraform validate."
        ],
        "starterCode": "resource \"aws_s3_bucket_versioning\" \"v\" { bucket = aws_s3_bucket.static.id versioning_configuration { status = \"Enabled\" } }",
        "explanation": "terraform validate checks syntax and references offline.",
        "expectedResult": "Clean validated IaC module.",
        "extensions": [
          "Add CloudFront distribution block."
        ]
      }
    ]
  },
  "docker": {
    "id": "docker",
    "title": "Docker",
    "category": "DevOps",
    "difficulty": "Beginner",
    "intro": "Docker packages an application together with its exact runtime, libraries, and OS dependencies into lightweight, portable containers.",
    "prerequisites": [
      "Basic terminal usage"
    ],
    "outcomes": [
      "Write fast, small multi-stage Dockerfiles",
      "Understand images vs containers, volumes, and bridge networks",
      "Run multi-service stacks with docker compose"
    ],
    "modules": [
      {
        "title": "1. Containers vs Virtual Machines",
        "summary": "Understand lightweight Linux namespaces, cgroups, and shared kernel isolation.",
        "lessons": [
          {
            "title": "Containers vs Virtual Machines",
            "overview": "Understand lightweight Linux namespaces, cgroups, and shared kernel isolation.",
            "why": "Containers vs Virtual Machines is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Containers use MBs of RAM instead of GBs per full VM OS.",
            "steps": [
              "Start with the core goal: Understand lightweight Linux namespaces, cgroups, and shared kernel isolation.",
              "Study the standard syntax pattern (`docker --version`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Starts isolated app containers in milliseconds using host kernel.`).",
              "Avoid common pitfalls (Treating a container like a permanent stateful VM), then try the Practice Exercise below before moving on."
            ],
            "syntax": "docker --version",
            "examples": [
              {
                "title": "Containers vs Virtual Machines — Simple Example",
                "lang": "Docker",
                "code": "docker --version\ndocker info",
                "output": "Starts isolated app containers in milliseconds using host kernel.",
                "lineByLine": [
                  "Line 1 (`docker --version`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`docker info`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Containers use MBs of RAM instead of GBs per full VM OS."
                ]
              }
            ],
            "useCases": [
              "Applying Containers vs Virtual Machines in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Treating a container like a permanent stateful VM. Fix: Design containers to be ephemeral and disposable."
            ],
            "bestPractices": [
              "Design containers to be ephemeral and disposable."
            ],
            "recap": "Containers vs Virtual Machines lets you understand lightweight linux namespaces, cgroups, and shared kernel isolation in Docker. Key rule to remember: Design containers to be ephemeral and disposable.",
            "practice": "Key difference between VMs and Docker containers?",
            "solution": "VMs virtualize an entire OS kernel; containers share the host OS kernel."
          }
        ],
        "practicalTask": {
          "title": "Containers vs Virtual Machines Practice",
          "goal": "Experiment with Containers vs Virtual Machines in Docker.",
          "steps": [
            "Read the lesson overview and trace how Containers vs Virtual Machines behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "docker --version\ndocker info",
          "expected": "Starts isolated app containers in milliseconds using host kernel."
        },
        "quiz": [
          {
            "q": "In Docker (Containers vs Virtual Machines), which practice should you follow to avoid common mistakes?",
            "options": [
              "Design containers to be ephemeral and disposable.",
              "Treating a container like a permanent stateful VM.",
              "Skip testing edge cases and assume defaults handle Containers vs Virtual Machines",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Design containers to be ephemeral and disposable."
          }
        ]
      },
      {
        "title": "2. Images vs Containers & Docker Hub",
        "summary": "Pull verified official images and run isolated processes.",
        "lessons": [
          {
            "title": "Images vs Containers & Docker Hub",
            "overview": "Pull verified official images and run isolated processes.",
            "why": "Images vs Containers & Docker Hub is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: --rm keeps your disk clean when running one-off tests.",
            "steps": [
              "Start with the core goal: Pull verified official images and run isolated processes.",
              "Study the standard syntax pattern (`docker run --rm hello-world`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Downloads hello-world image, runs it once, and auto-removes container.`).",
              "Avoid common pitfalls (Leaving hundreds of stopped exited containers piling up on disk), then try the Practice Exercise below before moving on."
            ],
            "syntax": "docker run --rm hello-world",
            "examples": [
              {
                "title": "Images vs Containers & Docker Hub — Simple Example",
                "lang": "Docker",
                "code": "docker run --rm hello-world",
                "output": "Downloads hello-world image, runs it once, and auto-removes container.",
                "lineByLine": [
                  "Line 1 (`docker run --rm hello-world`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: --rm keeps your disk clean when running one-off tests."
                ]
              }
            ],
            "useCases": [
              "Applying Images vs Containers & Docker Hub in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Leaving hundreds of stopped exited containers piling up on disk. Fix: Pin exact image tags (node:20.18-alpine), never vague ':latest'."
            ],
            "bestPractices": [
              "Pin exact image tags (node:20.18-alpine), never vague ':latest'."
            ],
            "recap": "Images vs Containers & Docker Hub lets you pull verified official images and run isolated processes in Docker. Key rule to remember: Pin exact image tags (node:20.18-alpine), never vague ':latest'.",
            "practice": "Flag automatically deleting a container when it exits?",
            "solution": "--rm"
          }
        ],
        "practicalTask": {
          "title": "Images vs Containers & Docker Hub Practice",
          "goal": "Experiment with Images vs Containers & Docker Hub in Docker.",
          "steps": [
            "Read the lesson overview and trace how Images vs Containers & Docker Hub behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "docker run --rm hello-world",
          "expected": "Downloads hello-world image, runs it once, and auto-removes container."
        },
        "quiz": [
          {
            "q": "In Docker (Images vs Containers & Docker Hub), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pin exact image tags (node:20.18-alpine), never vague ':latest'.",
              "Leaving hundreds of stopped exited containers piling up on disk.",
              "Skip testing edge cases and assume defaults handle Images vs Containers & Docker Hub",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pin exact image tags (node:20.18-alpine), never vague ':latest'."
          }
        ]
      },
      {
        "title": "3. Essential Container Lifecycle Commands",
        "summary": "Run, inspect logs, exec into, stop, and remove containers.",
        "lessons": [
          {
            "title": "Essential Container Lifecycle Commands",
            "overview": "Run, inspect logs, exec into, stop, and remove containers.",
            "why": "Essential Container Lifecycle Commands is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: docker logs captures stdout/stderr—so configure apps to log to stdout!",
            "steps": [
              "Start with the core goal: Run, inspect logs, exec into, stop, and remove containers.",
              "Study the standard syntax pattern (`docker ps -a`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Follows live container logs and opens an interactive shell.`).",
              "Avoid common pitfalls (Logging app errors inside files hidden inside a container instead of stdout), then try the Practice Exercise below before moving on."
            ],
            "syntax": "docker ps -a",
            "examples": [
              {
                "title": "Essential Container Lifecycle Commands — Simple Example",
                "lang": "Docker",
                "code": "docker ps -a\ndocker logs -f my_api\ndocker exec -it my_api sh",
                "output": "Follows live container logs and opens an interactive shell.",
                "lineByLine": [
                  "Line 1 (`docker ps -a`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`docker logs -f my_api`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`docker exec -it my_api sh`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: docker logs captures stdout/stderr—so configure apps to log to stdout!"
                ]
              }
            ],
            "useCases": [
              "Applying Essential Container Lifecycle Commands in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Logging app errors inside files hidden inside a container instead of stdout."
            ],
            "bestPractices": [
              "Clean unused images periodically with docker system prune."
            ],
            "recap": "Essential Container Lifecycle Commands lets you run, inspect logs, exec into, stop, and remove containers in Docker. Key rule to remember: Clean unused images periodically with docker system prune.",
            "practice": "Command to run an interactive shell inside running container 'app'?",
            "solution": "docker exec -it app sh"
          }
        ],
        "practicalTask": {
          "title": "Essential Container Lifecycle Commands Practice",
          "goal": "Experiment with Essential Container Lifecycle Commands in Docker.",
          "steps": [
            "Read the lesson overview and trace how Essential Container Lifecycle Commands behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "docker ps -a\ndocker logs -f my_api\ndocker exec -it my_api sh",
          "expected": "Follows live container logs and opens an interactive shell."
        },
        "quiz": [
          {
            "q": "In Docker (Essential Container Lifecycle Commands), which practice should you follow to avoid common mistakes?",
            "options": [
              "Clean unused images periodically with docker system prune.",
              "Logging app errors inside files hidden inside a container instead of stdout.",
              "Skip testing edge cases and assume defaults handle Essential Container Lifecycle Commands",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Clean unused images periodically with docker system prune."
          }
        ]
      },
      {
        "title": "4. Ports, Environment Vars & Interactive Mode",
        "summary": "Map host ports (-p 8080:80) and pass runtime env config (-e).",
        "lessons": [
          {
            "title": "Ports, Environment Vars & Interactive Mode",
            "overview": "Map host ports (-p 8080:80) and pass runtime env config (-e).",
            "why": "Ports, Environment Vars & Interactive Mode is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: -p hostPort:containerPort exposes internal container ports safely.",
            "steps": [
              "Start with the core goal: Map host ports (-p 8080:80) and pass runtime env config (-e).",
              "Study the standard syntax pattern (`docker run -d --name web -p 8080:80 nginx:alpine`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Runs nginx detached in background reachable at http://localhost:8080.`).",
              "Avoid common pitfalls (Forgetting -d (blocks terminal) or mixing up host:container port order), then try the Practice Exercise below before moving on."
            ],
            "syntax": "docker run -d --name web -p 8080:80 nginx:alpine",
            "examples": [
              {
                "title": "Ports, Environment Vars & Interactive Mode — Simple Example",
                "lang": "Docker",
                "code": "docker run -d --name web -p 8080:80 nginx:alpine",
                "output": "Runs nginx detached in background reachable at http://localhost:8080.",
                "lineByLine": [
                  "Line 1 (`docker run -d --name web -p 8080:80 nginx:alpine`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: -p hostPort:containerPort exposes internal container ports safely."
                ]
              }
            ],
            "useCases": [
              "Applying Ports, Environment Vars & Interactive Mode in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Forgetting -d (blocks terminal) or mixing up host:container port order. Fix: Pass secrets via --env-file .env (never bake secrets into ENV inside Dockerfile!)."
            ],
            "bestPractices": [
              "Pass secrets via --env-file .env (never bake secrets into ENV inside Dockerfile!)."
            ],
            "recap": "Ports, Environment Vars & Interactive Mode lets you map host ports (-p 8080:80) and pass runtime env config (-e) in Docker. Key rule to remember: Pass secrets via --env-file .env (never bake secrets into ENV inside Dockerfile!).",
            "practice": "Why never put API keys inside Dockerfile ENV?",
            "solution": "Anyone running 'docker history' or pulling the image can read baked layers."
          }
        ],
        "practicalTask": {
          "title": "Ports, Environment Vars & Interactive Mode Practice",
          "goal": "Experiment with Ports, Environment Vars & Interactive Mode in Docker.",
          "steps": [
            "Read the lesson overview and trace how Ports, Environment Vars & Interactive Mode behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "docker run -d --name web -p 8080:80 nginx:alpine",
          "expected": "Runs nginx detached in background reachable at http://localhost:8080."
        },
        "quiz": [
          {
            "q": "In Docker (Ports, Environment Vars & Interactive Mode), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pass secrets via --env-file .env (never bake secrets into ENV inside Dockerfile!).",
              "Forgetting -d (blocks terminal) or mixing up host:container port order.",
              "Skip testing edge cases and assume defaults handle Ports, Environment Vars & Interactive Mode",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pass secrets via --env-file .env (never bake secrets into ENV inside Dockerfile!)."
          }
        ]
      },
      {
        "title": "5. Writing Clean Dockerfiles & Layer Caching",
        "summary": "Order COPY/RUN layers for fast cached rebuilds.",
        "lessons": [
          {
            "title": "Writing Clean Multi-Stage Dockerfiles",
            "overview": "A Dockerfile is a recipe of cached layers building an immutable image; docker run starts an isolated container process from that image.",
            "why": "Copying package.json and installing dependencies BEFORE copying source code caches slow installs across code edits.",
            "steps": [
              "Start from a slim base image (node:20-alpine or python:3.12-slim).",
              "Copy dependency manifests first, run install, then copy source.",
              "Run as a non-root USER and expose only needed ports."
            ],
            "syntax": "FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nCMD [\"node\", \"server.js\"]",
            "examples": [
              {
                "title": "Optimized Python FastAPI Dockerfile",
                "lang": "Dockerfile",
                "code": "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nUSER nobody\nEXPOSE 8000\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
                "output": "docker build -t my-api . produces a clean non-root container listening on port 8000.",
                "lineByLine": [
                  "--no-cache-dir shrinks image size.",
                  "--host 0.0.0.0 allows port mapping from outside the container."
                ]
              }
            ],
            "useCases": [
              "Consistent dev/prod environments",
              "Microservices & Kubernetes",
              "Isolated CI test runners"
            ],
            "commonErrors": [
              "Binding to 127.0.0.1 inside a container instead of 0.0.0.0, making -p 8000:8000 unreachable."
            ],
            "bestPractices": [
              "Always include a .dockerignore excluding node_modules, .git, and .env."
            ],
            "recap": "Layer order, .dockerignore, slim bases, and 0.0.0.0 binding make Docker containers fast and secure.",
            "practice": "Why should COPY package.json precede COPY . . in a Dockerfile?",
            "solution": "So Docker caches npm install unless dependencies change, instead of reinstalling on every code edit."
          }
        ],
        "practicalTask": {
          "title": "Writing Clean Dockerfiles & Layer Caching Mini-Task",
          "goal": "Practice Writing Clean Dockerfiles & Layer Caching in Docker.",
          "steps": [
            "Read the lesson overview and trace how Writing Clean Multi-Stage Dockerfiles behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nUSER nobody\nEXPOSE 8000\nCMD [\"uvicorn\", \"main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
          "expected": "docker build -t my-api . produces a clean non-root container listening on port 8000."
        },
        "quiz": [
          {
            "q": "In Docker (Writing Clean Dockerfiles & Layer Caching), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always include a .dockerignore excluding node_modules, .git, and .env.",
              "Binding to 127.0.0.1 inside a container instead of 0.0.0.0, making -p 8000:8000 unreachable.",
              "Skip testing edge cases and assume defaults handle Writing Clean Dockerfiles & Layer Caching",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always include a .dockerignore excluding node_modules, .git, and .env."
          }
        ]
      },
      {
        "title": "6. WORKDIR, COPY vs ADD & .dockerignore",
        "summary": "Keep build contexts lean and fast.",
        "lessons": [
          {
            "title": "WORKDIR, COPY vs ADD & .dockerignore",
            "overview": "Keep build contexts lean and fast.",
            "why": "WORKDIR, COPY vs ADD & .dockerignore is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prefers explicit COPY over ADD (ADD silently unpacks tars and fetches URLs).",
            "steps": [
              "Start with the core goal: Keep build contexts lean and fast.",
              "Study the standard syntax pattern (`# .dockerignore:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Excludes huge node_modules and secret .env files from build context.`).",
              "Avoid common pitfalls (Copying .env into an image via `COPY . .` without .dockerignore), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# .dockerignore:",
            "examples": [
              {
                "title": "WORKDIR, COPY vs ADD & .dockerignore — Simple Example",
                "lang": "Docker",
                "code": "# .dockerignore:\nnode_modules\n.git\n.env",
                "output": "Excludes huge node_modules and secret .env files from build context.",
                "lineByLine": [
                  "Line 1 (Comment): .dockerignore:",
                  "Line 2 (`node_modules`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`.git`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`.env`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Prefers explicit COPY over ADD (ADD silently unpacks tars and fetches URLs)."
                ]
              }
            ],
            "useCases": [
              "Applying WORKDIR, COPY vs ADD & .dockerignore in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Copying .env into an image via `COPY . .` without .dockerignore. Fix: Always create .dockerignore right beside Dockerfile."
            ],
            "bestPractices": [
              "Always create .dockerignore right beside Dockerfile."
            ],
            "recap": "WORKDIR, COPY vs ADD & .dockerignore lets you keep build contexts lean and fast in Docker. Key rule to remember: Always create .dockerignore right beside Dockerfile.",
            "practice": "Instruction preferred over ADD for copying local files?",
            "solution": "COPY"
          }
        ],
        "practicalTask": {
          "title": "WORKDIR, COPY vs ADD & .dockerignore Practice",
          "goal": "Experiment with WORKDIR, COPY vs ADD & .dockerignore in Docker.",
          "steps": [
            "Read the lesson overview and trace how WORKDIR, COPY vs ADD & .dockerignore behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# .dockerignore:\nnode_modules\n.git\n.env",
          "expected": "Excludes huge node_modules and secret .env files from build context."
        },
        "quiz": [
          {
            "q": "In Docker (WORKDIR, COPY vs ADD & .dockerignore), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always create .dockerignore right beside Dockerfile.",
              "Copying .env into an image via `COPY . .` without .dockerignore.",
              "Skip testing edge cases and assume defaults handle WORKDIR, COPY vs ADD & .dockerignore",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always create .dockerignore right beside Dockerfile."
          }
        ]
      },
      {
        "title": "7. CMD vs ENTRYPOINT",
        "summary": "Combine fixed executable ENTRYPOINT with overridable default CMD flags.",
        "lessons": [
          {
            "title": "CMD vs ENTRYPOINT",
            "overview": "Combine fixed executable ENTRYPOINT with overridable default CMD flags.",
            "why": "CMD vs ENTRYPOINT is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always use JSON exec form [\"cmd\", \"arg\"] so signals like SIGTERM reach PID 1!",
            "steps": [
              "Start with the core goal: Combine fixed executable ENTRYPOINT with overridable default CMD flags.",
              "Study the standard syntax pattern (`ENTRYPOINT [\"python\", \"app.py\"]`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Allows `docker run img --port 9000` to override only flags cleanly.`).",
              "Avoid common pitfalls (Using shell form `CMD node server.js` (ignores SIGTERM graceful shutdown!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "ENTRYPOINT [\"python\", \"app.py\"]",
            "examples": [
              {
                "title": "CMD vs ENTRYPOINT — Simple Example",
                "lang": "Docker",
                "code": "ENTRYPOINT [\"python\", \"app.py\"]\nCMD [\"--port\", \"8000\"]",
                "output": "Allows `docker run img --port 9000` to override only flags cleanly.",
                "lineByLine": [
                  "Line 1 (`ENTRYPOINT [\"python\", \"app.py\"]`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`CMD [\"--port\", \"8000\"]`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Always use JSON exec form [\"cmd\", \"arg\"] so signals like SIGTERM reach PID 1!"
                ]
              }
            ],
            "useCases": [
              "Applying CMD vs ENTRYPOINT in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Using shell form `CMD node server.js` (ignores SIGTERM graceful shutdown!). Fix: Prefer JSON array exec form for CMD and ENTRYPOINT."
            ],
            "bestPractices": [
              "Prefer JSON array exec form for CMD and ENTRYPOINT."
            ],
            "recap": "CMD vs ENTRYPOINT lets you combine fixed executable entrypoint with overridable default cmd flags in Docker. Key rule to remember: Prefer JSON array exec form for CMD and ENTRYPOINT.",
            "practice": "Why use exec form [\"node\", \"app.js\"] instead of string shell form?",
            "solution": "So PID 1 receives OS stop signals directly for graceful shutdown."
          }
        ],
        "practicalTask": {
          "title": "CMD vs ENTRYPOINT Practice",
          "goal": "Experiment with CMD vs ENTRYPOINT in Docker.",
          "steps": [
            "Read the lesson overview and trace how CMD vs ENTRYPOINT behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "ENTRYPOINT [\"python\", \"app.py\"]\nCMD [\"--port\", \"8000\"]",
          "expected": "Allows `docker run img --port 9000` to override only flags cleanly."
        },
        "quiz": [
          {
            "q": "In Docker (CMD vs ENTRYPOINT), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer JSON array exec form for CMD and ENTRYPOINT.",
              "Using shell form `CMD node server.js` (ignores SIGTERM graceful shutdown!).",
              "Skip testing edge cases and assume defaults handle CMD vs ENTRYPOINT",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer JSON array exec form for CMD and ENTRYPOINT."
          }
        ]
      },
      {
        "title": "8. Multi-Stage Builds (Tiny Production Images)",
        "summary": "Compile in a full SDK stage, copy only binaries/dist into a slim runtime.",
        "lessons": [
          {
            "title": "Multi-Stage Builds (Tiny Production Images)",
            "overview": "Compile in a full SDK stage, copy only binaries/dist into a slim runtime.",
            "why": "Multi-Stage Builds (Tiny Production Images) is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Drops build compilers, test files, and devDependencies from production.",
            "steps": [
              "Start with the core goal: Compile in a full SDK stage, copy only binaries/dist into a slim runtime.",
              "Study the standard syntax pattern (`FROM node:20-alpine AS build`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shrinks final image from ~1GB down to ~25MB!`).",
              "Avoid common pitfalls (Shipping entire compilers and source code inside production containers), then try the Practice Exercise below before moving on."
            ],
            "syntax": "FROM node:20-alpine AS build",
            "examples": [
              {
                "title": "Multi-Stage Builds (Tiny Production Images) — Simple Example",
                "lang": "Docker",
                "code": "FROM node:20-alpine AS build\nWORKDIR /app\nCOPY . .\nRUN npm ci && npm run build\nFROM nginx:alpine\nCOPY --from=build /app/dist /usr/share/nginx/html",
                "output": "Shrinks final image from ~1GB down to ~25MB!",
                "lineByLine": [
                  "Line 1 (`FROM node:20-alpine AS build`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`WORKDIR /app`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`COPY . .`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`RUN npm ci && npm run build`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`FROM nginx:alpine`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 6 (`COPY --from=build /app/dist /usr/share/nginx/html`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Drops build compilers, test files, and devDependencies from production."
                ]
              }
            ],
            "useCases": [
              "Applying Multi-Stage Builds (Tiny Production Images) in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Shipping entire compilers and source code inside production containers. Fix: Use multi-stage builds for Go, Rust, Java, React/Vite, and TypeScript apps."
            ],
            "bestPractices": [
              "Use multi-stage builds for Go, Rust, Java, React/Vite, and TypeScript apps."
            ],
            "recap": "Multi-Stage Builds (Tiny Production Images) lets you compile in a full sdk stage, copy only binaries/dist into a slim runtime in Docker. Key rule to remember: Use multi-stage builds for Go, Rust, Java, React/Vite, and TypeScript apps.",
            "practice": "Flag in COPY pulling artifacts from an earlier stage?",
            "solution": "--from=stage_name"
          }
        ],
        "practicalTask": {
          "title": "Multi-Stage Builds (Tiny Production Images) Practice",
          "goal": "Experiment with Multi-Stage Builds (Tiny Production Images) in Docker.",
          "steps": [
            "Read the lesson overview and trace how Multi-Stage Builds (Tiny Production Images) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "FROM node:20-alpine AS build\nWORKDIR /app\nCOPY . .\nRUN npm ci && npm run build\nFROM nginx:alpine\nCOPY --from=build /app/dist /usr/share/nginx/html",
          "expected": "Shrinks final image from ~1GB down to ~25MB!"
        },
        "quiz": [
          {
            "q": "In Docker (Multi-Stage Builds (Tiny Production Images)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use multi-stage builds for Go, Rust, Java, React/Vite, and TypeScript apps.",
              "Shipping entire compilers and source code inside production containers.",
              "Skip testing edge cases and assume defaults handle Multi-Stage Builds (Tiny Production Images)",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use multi-stage builds for Go, Rust, Java, React/Vite, and TypeScript apps."
          }
        ]
      },
      {
        "title": "9. Persistent Storage: Volumes vs Bind Mounts",
        "summary": "Keep database files safe across container restarts.",
        "lessons": [
          {
            "title": "Persistent Storage: Volumes vs Bind Mounts",
            "overview": "Keep database files safe across container restarts.",
            "why": "Persistent Storage: Volumes vs Bind Mounts is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Bind mounts (-v ./src:/app/src) speed up local live-reload dev; named volumes store prod DBs.",
            "steps": [
              "Start with the core goal: Keep database files safe across container restarts.",
              "Study the standard syntax pattern (`docker volume create pgdata`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Persists Postgres data safely in Docker-managed volume pgdata.`).",
              "Avoid common pitfalls (Running a database container with no volume (destroys all data on container remove!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "docker volume create pgdata",
            "examples": [
              {
                "title": "Persistent Storage: Volumes vs Bind Mounts — Simple Example",
                "lang": "Docker",
                "code": "docker volume create pgdata\ndocker run -v pgdata:/var/lib/postgresql/data postgres:16-alpine",
                "output": "Persists Postgres data safely in Docker-managed volume pgdata.",
                "lineByLine": [
                  "Line 1 (`docker volume create pgdata`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`docker run -v pgdata:/var/lib/postgresql/data postgres:16-alpine`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Bind mounts (-v ./src:/app/src) speed up local live-reload dev; named volumes store prod DBs."
                ]
              }
            ],
            "useCases": [
              "Applying Persistent Storage: Volumes vs Bind Mounts in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Running a database container with no volume (destroys all data on container remove!). Fix: Never store critical database data inside the writable container layer."
            ],
            "bestPractices": [
              "Never store critical database data inside the writable container layer."
            ],
            "recap": "Persistent Storage: Volumes vs Bind Mounts lets you keep database files safe across container restarts in Docker. Key rule to remember: Never store critical database data inside the writable container layer.",
            "practice": "Storage type preferred for production database persistence?",
            "solution": "Named Docker Volumes"
          }
        ],
        "practicalTask": {
          "title": "Persistent Storage: Volumes vs Bind Mounts Practice",
          "goal": "Experiment with Persistent Storage: Volumes vs Bind Mounts in Docker.",
          "steps": [
            "Read the lesson overview and trace how Persistent Storage: Volumes vs Bind Mounts behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "docker volume create pgdata\ndocker run -v pgdata:/var/lib/postgresql/data postgres:16-alpine",
          "expected": "Persists Postgres data safely in Docker-managed volume pgdata."
        },
        "quiz": [
          {
            "q": "In Docker (Persistent Storage: Volumes vs Bind Mounts), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never store critical database data inside the writable container layer.",
              "Running a database container with no volume (destroys all data on container remove!).",
              "Skip testing edge cases and assume defaults handle Persistent Storage: Volumes vs Bind Mounts",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never store critical database data inside the writable container layer."
          }
        ]
      },
      {
        "title": "10. Bridge Networking & Container DNS",
        "summary": "Let containers talk by service name on user-defined bridge networks.",
        "lessons": [
          {
            "title": "Bridge Networking & Container DNS",
            "overview": "Let containers talk by service name on user-defined bridge networks.",
            "why": "Bridge Networking & Container DNS is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: The default 'bridge' network lacks automatic container-name DNS—create custom networks!",
            "steps": [
              "Start with the core goal: Let containers talk by service name on user-defined bridge networks.",
              "Study the standard syntax pattern (`docker network create appnet`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Automatic internal DNS resolution between containers.`).",
              "Avoid common pitfalls (Trying to connect an API container to 'localhost:5432' when Postgres runs in a separate container), then try the Practice Exercise below before moving on."
            ],
            "syntax": "docker network create appnet",
            "examples": [
              {
                "title": "Bridge Networking & Container DNS — Simple Example",
                "lang": "Docker",
                "code": "docker network create appnet\n# Containers on appnet resolve each other by container name (e.g., postgres://db:5432)",
                "output": "Automatic internal DNS resolution between containers.",
                "lineByLine": [
                  "Line 1 (`docker network create appnet`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): Containers on appnet resolve each other by container name (e.g., postgres://db:5432)",
                  "Key takeaway: The default 'bridge' network lacks automatic container-name DNS—create custom networks!"
                ]
              }
            ],
            "useCases": [
              "Applying Bridge Networking & Container DNS in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Trying to connect an API container to 'localhost:5432' when Postgres runs in a separate container. Fix: Use the service/container name (db:5432) instead of localhost across containers."
            ],
            "bestPractices": [
              "Use the service/container name (db:5432) instead of localhost across containers."
            ],
            "recap": "Bridge Networking & Container DNS lets you let containers talk by service name on user-defined bridge networks in Docker. Key rule to remember: Use the service/container name (db:5432) instead of localhost across containers.",
            "practice": "Why doesn't localhost inside the API container reach a separate Postgres container?",
            "solution": "Each container has its own network namespace, so localhost points only to itself."
          }
        ],
        "practicalTask": {
          "title": "Bridge Networking & Container DNS Practice",
          "goal": "Experiment with Bridge Networking & Container DNS in Docker.",
          "steps": [
            "Read the lesson overview and trace how Bridge Networking & Container DNS behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "docker network create appnet\n# Containers on appnet resolve each other by container name (e.g., postgres://db:5432)",
          "expected": "Automatic internal DNS resolution between containers."
        },
        "quiz": [
          {
            "q": "In Docker (Bridge Networking & Container DNS), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use the service/container name (db:5432) instead of localhost across containers.",
              "Trying to connect an API container to 'localhost:5432' when Postgres runs in a separate container.",
              "Skip testing edge cases and assume defaults handle Bridge Networking & Container DNS",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use the service/container name (db:5432) instead of localhost across containers."
          }
        ]
      },
      {
        "title": "11. Multi-Container Stacks with Docker Compose",
        "summary": "Orchestrate web, API, and database in one declarative compose.yaml.",
        "lessons": [
          {
            "title": "Multi-Container Stacks with Docker Compose",
            "overview": "Orchestrate web, API, and database in one declarative compose.yaml.",
            "why": "Multi-Container Stacks with Docker Compose is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Compose creates an isolated shared network automatically for all listed services.",
            "steps": [
              "Start with the core goal: Orchestrate web, API, and database in one declarative compose.yaml.",
              "Study the standard syntax pattern (`services:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Starts entire multi-service app via `docker compose up -d`.`).",
              "Avoid common pitfalls (Forgetting `docker compose up --build` after editing Dockerfile), then try the Practice Exercise below before moving on."
            ],
            "syntax": "services:",
            "examples": [
              {
                "title": "Multi-Container Stacks with Docker Compose — Simple Example",
                "lang": "Docker",
                "code": "services:\n  web:\n    image: nginx:alpine\n    ports: [\"8080:80\"]",
                "output": "Starts entire multi-service app via `docker compose up -d`.",
                "lineByLine": [
                  "Line 1 (`services:`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`web:`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`image: nginx:alpine`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`ports: [\"8080:80\"]`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Compose creates an isolated shared network automatically for all listed services."
                ]
              }
            ],
            "useCases": [
              "Applying Multi-Container Stacks with Docker Compose in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Forgetting `docker compose up --build` after editing Dockerfile. Fix: Add healthcheck + depends_on condition: service_healthy for DB startup ordering."
            ],
            "bestPractices": [
              "Add healthcheck + depends_on condition: service_healthy for DB startup ordering."
            ],
            "recap": "Multi-Container Stacks with Docker Compose lets you orchestrate web, api, and database in one declarative compose.yaml in Docker. Key rule to remember: Add healthcheck + depends_on condition: service_healthy for DB startup ordering.",
            "practice": "Command stopping and removing Compose containers while preserving named volumes?",
            "solution": "docker compose down"
          }
        ],
        "practicalTask": {
          "title": "Multi-Container Stacks with Docker Compose Practice",
          "goal": "Experiment with Multi-Container Stacks with Docker Compose in Docker.",
          "steps": [
            "Read the lesson overview and trace how Multi-Container Stacks with Docker Compose behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "services:\n  web:\n    image: nginx:alpine\n    ports: [\"8080:80\"]",
          "expected": "Starts entire multi-service app via `docker compose up -d`."
        },
        "quiz": [
          {
            "q": "In Docker (Multi-Container Stacks with Docker Compose), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add healthcheck + depends_on condition: service_healthy for DB startup ordering.",
              "Forgetting `docker compose up --build` after editing Dockerfile.",
              "Skip testing edge cases and assume defaults handle Multi-Container Stacks with Docker Compose",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add healthcheck + depends_on condition: service_healthy for DB startup ordering."
          }
        ]
      },
      {
        "title": "12. Container Healthchecks & Restart Policies",
        "summary": "Let Docker detect hung apps and recover cleanly.",
        "lessons": [
          {
            "title": "Container Healthchecks & Restart Policies",
            "overview": "Let Docker detect hung apps and recover cleanly.",
            "why": "Container Healthchecks & Restart Policies is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prevents load balancers from routing traffic to half-booted apps.",
            "steps": [
              "Start with the core goal: Let Docker detect hung apps and recover cleanly.",
              "Study the standard syntax pattern (`HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:8000/health || exit 1`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Marks container healthy only when HTTP /health responds 200.`).",
              "Avoid common pitfalls (Assuming a running PID means the HTTP server is actually ready), then try the Practice Exercise below before moving on."
            ],
            "syntax": "HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:8000/health || exit 1",
            "examples": [
              {
                "title": "Container Healthchecks & Restart Policies — Simple Example",
                "lang": "Docker",
                "code": "HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:8000/health || exit 1",
                "output": "Marks container healthy only when HTTP /health responds 200.",
                "lineByLine": [
                  "Line 1 (`HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:8000/health || exit 1`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Prevents load balancers from routing traffic to half-booted apps."
                ]
              }
            ],
            "useCases": [
              "Applying Container Healthchecks & Restart Policies in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Assuming a running PID means the HTTP server is actually ready. Fix: Set restart: unless-stopped on production Compose services."
            ],
            "bestPractices": [
              "Set restart: unless-stopped on production Compose services."
            ],
            "recap": "Container Healthchecks & Restart Policies lets you let docker detect hung apps and recover cleanly in Docker. Key rule to remember: Set restart: unless-stopped on production Compose services.",
            "practice": "HTTP status expected by healthchecks?",
            "solution": "200 OK (exit code 0)"
          }
        ],
        "practicalTask": {
          "title": "Container Healthchecks & Restart Policies Practice",
          "goal": "Experiment with Container Healthchecks & Restart Policies in Docker.",
          "steps": [
            "Read the lesson overview and trace how Container Healthchecks & Restart Policies behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "HEALTHCHECK --interval=30s --timeout=3s CMD curl -f http://localhost:8000/health || exit 1",
          "expected": "Marks container healthy only when HTTP /health responds 200."
        },
        "quiz": [
          {
            "q": "In Docker (Container Healthchecks & Restart Policies), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set restart: unless-stopped on production Compose services.",
              "Assuming a running PID means the HTTP server is actually ready.",
              "Skip testing edge cases and assume defaults handle Container Healthchecks & Restart Policies",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set restart: unless-stopped on production Compose services."
          }
        ]
      },
      {
        "title": "13. Container Security (Non-Root & Minimal Images)",
        "summary": "Run as non-root USER and drop unnecessary capabilities.",
        "lessons": [
          {
            "title": "Container Security (Non-Root & Minimal Images)",
            "overview": "Run as non-root USER and drop unnecessary capabilities.",
            "why": "Container Security (Non-Root & Minimal Images) is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Read-only root filesystems (--read-only) and slim/distroless bases shrink attack surface.",
            "steps": [
              "Start with the core goal: Run as non-root USER and drop unnecessary capabilities.",
              "Study the standard syntax pattern (`FROM python:3.12-slim`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Even if app code has a flaw, attacker does not gain container root.`).",
              "Avoid common pitfalls (Running Node/Python web apps as UID 0 (root) inside containers), then try the Practice Exercise below before moving on."
            ],
            "syntax": "FROM python:3.12-slim",
            "examples": [
              {
                "title": "Container Security (Non-Root & Minimal Images) — Simple Example",
                "lang": "Docker",
                "code": "FROM python:3.12-slim\nRUN useradd -m appuser\nUSER appuser",
                "output": "Even if app code has a flaw, attacker does not gain container root.",
                "lineByLine": [
                  "Line 1 (`FROM python:3.12-slim`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`RUN useradd -m appuser`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`USER appuser`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Read-only root filesystems (--read-only) and slim/distroless bases shrink attack surface."
                ]
              }
            ],
            "useCases": [
              "Applying Container Security (Non-Root & Minimal Images) in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Running Node/Python web apps as UID 0 (root) inside containers. Fix: Scan images with `docker scout` or `trivy image` for OS CVEs."
            ],
            "bestPractices": [
              "Scan images with `docker scout` or `trivy image` for OS CVEs."
            ],
            "recap": "Container Security (Non-Root & Minimal Images) lets you run as non-root user and drop unnecessary capabilities in Docker. Key rule to remember: Scan images with `docker scout` or `trivy image` for OS CVEs.",
            "practice": "Dockerfile instruction switching away from root?",
            "solution": "USER"
          }
        ],
        "practicalTask": {
          "title": "Container Security (Non-Root & Minimal Images) Practice",
          "goal": "Experiment with Container Security (Non-Root & Minimal Images) in Docker.",
          "steps": [
            "Read the lesson overview and trace how Container Security (Non-Root & Minimal Images) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "FROM python:3.12-slim\nRUN useradd -m appuser\nUSER appuser",
          "expected": "Even if app code has a flaw, attacker does not gain container root."
        },
        "quiz": [
          {
            "q": "In Docker (Container Security (Non-Root & Minimal Images)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Scan images with `docker scout` or `trivy image` for OS CVEs.",
              "Running Node/Python web apps as UID 0 (root) inside containers.",
              "Skip testing edge cases and assume defaults handle Container Security (Non-Root & Minimal Images)",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Scan images with `docker scout` or `trivy image` for OS CVEs."
          }
        ]
      },
      {
        "title": "14. Debugging & Resource Limits (--memory, --cpus)",
        "summary": "Cap memory/CPU usage and inspect stats cleanly.",
        "lessons": [
          {
            "title": "Debugging & Resource Limits (--memory, --cpus)",
            "overview": "Cap memory/CPU usage and inspect stats cleanly.",
            "why": "Debugging & Resource Limits (--memory, --cpus) is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Resource caps stop one runaway leak from crashing the entire host server.",
            "steps": [
              "Start with the core goal: Cap memory/CPU usage and inspect stats cleanly.",
              "Study the standard syntax pattern (`docker stats --no-stream`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays live CPU %, memory, and network I/O per container.`).",
              "Avoid common pitfalls (Deploying containers with zero memory limits), then try the Practice Exercise below before moving on."
            ],
            "syntax": "docker stats --no-stream",
            "examples": [
              {
                "title": "Debugging & Resource Limits (--memory, --cpus) — Simple Example",
                "lang": "Docker",
                "code": "docker stats --no-stream",
                "output": "Displays live CPU %, memory, and network I/O per container.",
                "lineByLine": [
                  "Line 1 (`docker stats --no-stream`): Executes a core Docker step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Resource caps stop one runaway leak from crashing the entire host server."
                ]
              }
            ],
            "useCases": [
              "Applying Debugging & Resource Limits (--memory, --cpus) in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Deploying containers with zero memory limits. Fix: Set deploy.resources.limits in Compose or requests/limits in Kubernetes."
            ],
            "bestPractices": [
              "Set deploy.resources.limits in Compose or requests/limits in Kubernetes."
            ],
            "recap": "Debugging & Resource Limits (--memory, --cpus) lets you cap memory/cpu usage and inspect stats cleanly in Docker. Key rule to remember: Set deploy.resources.limits in Compose or requests/limits in Kubernetes.",
            "practice": "Command showing live container CPU & RAM usage?",
            "solution": "docker stats"
          }
        ],
        "practicalTask": {
          "title": "Debugging & Resource Limits (--memory, --cpus) Practice",
          "goal": "Experiment with Debugging & Resource Limits (--memory, --cpus) in Docker.",
          "steps": [
            "Read the lesson overview and trace how Debugging & Resource Limits (--memory, --cpus) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "docker stats --no-stream",
          "expected": "Displays live CPU %, memory, and network I/O per container."
        },
        "quiz": [
          {
            "q": "In Docker (Debugging & Resource Limits (--memory, --cpus)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set deploy.resources.limits in Compose or requests/limits in Kubernetes.",
              "Deploying containers with zero memory limits.",
              "Skip testing edge cases and assume defaults handle Debugging & Resource Limits (--memory, --cpus)",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set deploy.resources.limits in Compose or requests/limits in Kubernetes."
          }
        ]
      },
      {
        "title": "15. Pushing Images to Registries (GHCR / Docker Hub)",
        "summary": "Tag and push signed images in CI/CD cleanly.",
        "lessons": [
          {
            "title": "Pushing Images to Registries (GHCR / Docker Hub)",
            "overview": "Tag and push signed images in CI/CD cleanly.",
            "why": "Pushing Images to Registries (GHCR / Docker Hub) is an essential building block in Docker. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: GitHub Container Registry (ghcr.io) integrates seamlessly with GitHub Actions.",
            "steps": [
              "Start with the core goal: Tag and push signed images in CI/CD cleanly.",
              "Study the standard syntax pattern (`# docker build -t ghcr.io/user/app:v1.0.0 .`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Publishes reproducible versioned artifacts ready for cloud pull.`).",
              "Avoid common pitfalls (Overwriting ':latest' blindly without immutable version/git-SHA tags), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# docker build -t ghcr.io/user/app:v1.0.0 .",
            "examples": [
              {
                "title": "Pushing Images to Registries (GHCR / Docker Hub) — Simple Example",
                "lang": "Docker",
                "code": "# docker build -t ghcr.io/user/app:v1.0.0 .\n# docker push ghcr.io/user/app:v1.0.0",
                "output": "Publishes reproducible versioned artifacts ready for cloud pull.",
                "lineByLine": [
                  "Line 1 (Comment): docker build -t ghcr.io/user/app:v1.0.0 .",
                  "Line 2 (Comment): docker push ghcr.io/user/app:v1.0.0",
                  "Key takeaway: GitHub Container Registry (ghcr.io) integrates seamlessly with GitHub Actions."
                ]
              }
            ],
            "useCases": [
              "Applying Pushing Images to Registries (GHCR / Docker Hub) in day-to-day Docker development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Overwriting ':latest' blindly without immutable version/git-SHA tags. Fix: Tag every release with semantic version or git commit SHA."
            ],
            "bestPractices": [
              "Tag every release with semantic version or git commit SHA."
            ],
            "recap": "Pushing Images to Registries (GHCR / Docker Hub) lets you tag and push signed images in ci/cd cleanly in Docker. Key rule to remember: Tag every release with semantic version or git commit SHA.",
            "practice": "Why tag images with git SHA or semver instead of only :latest?",
            "solution": "Enables exact rollbacks and guarantees reproducible deployments."
          }
        ],
        "practicalTask": {
          "title": "Pushing Images to Registries (GHCR / Docker Hub) Practice",
          "goal": "Experiment with Pushing Images to Registries (GHCR / Docker Hub) in Docker.",
          "steps": [
            "Read the lesson overview and trace how Pushing Images to Registries (GHCR / Docker Hub) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# docker build -t ghcr.io/user/app:v1.0.0 .\n# docker push ghcr.io/user/app:v1.0.0",
          "expected": "Publishes reproducible versioned artifacts ready for cloud pull."
        },
        "quiz": [
          {
            "q": "In Docker (Pushing Images to Registries (GHCR / Docker Hub)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Tag every release with semantic version or git commit SHA.",
              "Overwriting ':latest' blindly without immutable version/git-SHA tags.",
              "Skip testing edge cases and assume defaults handle Pushing Images to Registries (GHCR / Docker Hub)",
              "Copy code blindly without checking Docker output or types"
            ],
            "answer": 0,
            "explain": "Correct! Tag every release with semantic version or git commit SHA."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Containerized Web + Postgres Stack",
        "difficulty": "Intermediate",
        "description": "Connect a Node/Python API container and a PostgreSQL container with persistent volume via Docker Compose.",
        "skills": [
          "Dockerfile",
          "Docker Compose",
          "Volumes",
          "Healthchecks"
        ],
        "requirements": [
          "Persist Postgres data in a named volume.",
          "Wait for DB healthcheck before starting API."
        ],
        "setup": "Docker Desktop / Docker Engine.",
        "plan": [
          "Write Dockerfile for API.",
          "Create compose.yaml with depends_on condition: service_healthy.",
          "Run docker compose up --build."
        ],
        "starterCode": "volumes:\n  pgdata:",
        "explanation": "Named volumes preserve database files across container restarts.",
        "expectedResult": "One-command reproducible full-stack environment.",
        "extensions": [
          "Add multi-stage production build."
        ]
      }
    ]
  },
  "kubernetes": {
    "id": "kubernetes",
    "title": "Kubernetes",
    "category": "Cloud Computing",
    "difficulty": "Advanced",
    "intro": "Kubernetes (K8s) automates deploying, scaling, self-healing, and load-balancing containerized applications across clusters.",
    "prerequisites": [
      "Docker & YAML fundamentals"
    ],
    "outcomes": [
      "Understand Pods, Deployments, ReplicaSets, and Services",
      "Configure liveness/readiness probes and resource limits",
      "Manage configs and secrets cleanly"
    ],
    "modules": [
      {
        "title": "1. Kubernetes Architecture (Control Plane & Nodes)",
        "summary": "Understand API Server, etcd, Scheduler, Kubelet, and worker Nodes.",
        "lessons": [
          {
            "title": "Kubernetes Architecture (Control Plane & Nodes)",
            "overview": "Understand API Server, etcd, Scheduler, Kubelet, and worker Nodes.",
            "why": "Kubernetes Architecture (Control Plane & Nodes) is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Kubernetes reconciles desired YAML state continuously against actual cluster state.",
            "steps": [
              "Start with the core goal: Understand API Server, etcd, Scheduler, Kubelet, and worker Nodes.",
              "Study the standard syntax pattern (`kubectl cluster-info`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Lists healthy cluster nodes managed by the control plane.`).",
              "Avoid common pitfalls (Treating Kubernetes like Docker Compose on a single small hobby app when Compose suffices), then try the Practice Exercise below before moving on."
            ],
            "syntax": "kubectl cluster-info",
            "examples": [
              {
                "title": "Kubernetes Architecture (Control Plane & Nodes) — Simple Example",
                "lang": "Kubernetes",
                "code": "kubectl cluster-info\nkubectl get nodes",
                "output": "Lists healthy cluster nodes managed by the control plane.",
                "lineByLine": [
                  "Line 1 (`kubectl cluster-info`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`kubectl get nodes`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Kubernetes reconciles desired YAML state continuously against actual cluster state."
                ]
              }
            ],
            "useCases": [
              "Applying Kubernetes Architecture (Control Plane & Nodes) in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Treating Kubernetes like Docker Compose on a single small hobby app when Compose suffices. Fix: Practice locally with kind or minikube before touching paid cloud clusters."
            ],
            "bestPractices": [
              "Practice locally with kind or minikube before touching paid cloud clusters."
            ],
            "recap": "Kubernetes Architecture (Control Plane & Nodes) lets you understand api server, etcd, scheduler, kubelet, and worker nodes in Kubernetes. Key rule to remember: Practice locally with kind or minikube before touching paid cloud clusters.",
            "practice": "Control-plane key-value store holding cluster state?",
            "solution": "etcd"
          }
        ],
        "practicalTask": {
          "title": "Kubernetes Architecture (Control Plane & Nodes) Practice",
          "goal": "Experiment with Kubernetes Architecture (Control Plane & Nodes) in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Kubernetes Architecture (Control Plane & Nodes) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "kubectl cluster-info\nkubectl get nodes",
          "expected": "Lists healthy cluster nodes managed by the control plane."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Kubernetes Architecture (Control Plane & Nodes)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Practice locally with kind or minikube before touching paid cloud clusters.",
              "Treating Kubernetes like Docker Compose on a single small hobby app when Compose suffices.",
              "Skip testing edge cases and assume defaults handle Kubernetes Architecture (Control Plane & Nodes)",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Practice locally with kind or minikube before touching paid cloud clusters."
          }
        ]
      },
      {
        "title": "2. Namespaces & Contexts",
        "summary": "Isolate environments and projects cleanly with Namespaces.",
        "lessons": [
          {
            "title": "Namespaces & Contexts",
            "overview": "Isolate environments and projects cleanly with Namespaces.",
            "why": "Namespaces & Contexts is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Checking current-context avoids applying dev tests to a prod cluster!",
            "steps": [
              "Start with the core goal: Isolate environments and projects cleanly with Namespaces.",
              "Study the standard syntax pattern (`kubectl get namespaces`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays active cluster context and isolated namespaces.`).",
              "Avoid common pitfalls (Deploying everything into the 'default' namespace), then try the Practice Exercise below before moving on."
            ],
            "syntax": "kubectl get namespaces",
            "examples": [
              {
                "title": "Namespaces & Contexts — Simple Example",
                "lang": "Kubernetes",
                "code": "kubectl get namespaces\nkubectl config current-context",
                "output": "Displays active cluster context and isolated namespaces.",
                "lineByLine": [
                  "Line 1 (`kubectl get namespaces`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`kubectl config current-context`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Checking current-context avoids applying dev tests to a prod cluster!"
                ]
              }
            ],
            "useCases": [
              "Applying Namespaces & Contexts in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Deploying everything into the 'default' namespace. Fix: Create separate namespaces per team/app (kubectl create ns staging)."
            ],
            "bestPractices": [
              "Create separate namespaces per team/app (kubectl create ns staging)."
            ],
            "recap": "Namespaces & Contexts lets you isolate environments and projects cleanly with namespaces in Kubernetes. Key rule to remember: Create separate namespaces per team/app (kubectl create ns staging).",
            "practice": "Command checking which cluster kubectl currently targets?",
            "solution": "kubectl config current-context"
          }
        ],
        "practicalTask": {
          "title": "Namespaces & Contexts Practice",
          "goal": "Experiment with Namespaces & Contexts in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Namespaces & Contexts behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "kubectl get namespaces\nkubectl config current-context",
          "expected": "Displays active cluster context and isolated namespaces."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Namespaces & Contexts), which practice should you follow to avoid common mistakes?",
            "options": [
              "Create separate namespaces per team/app (kubectl create ns staging).",
              "Deploying everything into the 'default' namespace.",
              "Skip testing edge cases and assume defaults handle Namespaces & Contexts",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Create separate namespaces per team/app (kubectl create ns staging)."
          }
        ]
      },
      {
        "title": "3. Pods: The Smallest Deployable Unit",
        "summary": "Understand Pods sharing localhost network & volumes across tightly coupled containers.",
        "lessons": [
          {
            "title": "Pods: The Smallest Deployable Unit",
            "overview": "Understand Pods sharing localhost network & volumes across tightly coupled containers.",
            "why": "Pods: The Smallest Deployable Unit is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Pods are ephemeral—never rely on a bare Pod surviving a node reboot.",
            "steps": [
              "Start with the core goal: Understand Pods sharing localhost network & volumes across tightly coupled containers.",
              "Study the standard syntax pattern (`kubectl get pods -A`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shows Pod phase, events, and exact reason if Pending/CrashLoopBackOff.`).",
              "Avoid common pitfalls (Creating bare Pods directly in production instead of Deployments), then try the Practice Exercise below before moving on."
            ],
            "syntax": "kubectl get pods -A",
            "examples": [
              {
                "title": "Pods: The Smallest Deployable Unit — Simple Example",
                "lang": "Kubernetes",
                "code": "kubectl get pods -A\nkubectl describe pod my-pod",
                "output": "Shows Pod phase, events, and exact reason if Pending/CrashLoopBackOff.",
                "lineByLine": [
                  "Line 1 (`kubectl get pods -A`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`kubectl describe pod my-pod`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Pods are ephemeral—never rely on a bare Pod surviving a node reboot."
                ]
              }
            ],
            "useCases": [
              "Applying Pods: The Smallest Deployable Unit in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Creating bare Pods directly in production instead of Deployments."
            ],
            "bestPractices": [
              "Use `kubectl describe` + `kubectl logs` as your first two debugging steps."
            ],
            "recap": "Pods: The Smallest Deployable Unit lets you understand pods sharing localhost network & volumes across tightly coupled containers in Kubernetes. Key rule to remember: Use `kubectl describe` + `kubectl logs` as your first two debugging steps.",
            "practice": "Command showing why a Pod failed to schedule or pull an image?",
            "solution": "kubectl describe pod <name>"
          }
        ],
        "practicalTask": {
          "title": "Pods: The Smallest Deployable Unit Practice",
          "goal": "Experiment with Pods: The Smallest Deployable Unit in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Pods: The Smallest Deployable Unit behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "kubectl get pods -A\nkubectl describe pod my-pod",
          "expected": "Shows Pod phase, events, and exact reason if Pending/CrashLoopBackOff."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Pods: The Smallest Deployable Unit), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use `kubectl describe` + `kubectl logs` as your first two debugging steps.",
              "Creating bare Pods directly in production instead of Deployments.",
              "Skip testing edge cases and assume defaults handle Pods: The Smallest Deployable Unit",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use `kubectl describe` + `kubectl logs` as your first two debugging steps."
          }
        ]
      },
      {
        "title": "4. Deployments & ReplicaSets",
        "summary": "Maintain desired replica counts with zero-downtime rolling updates.",
        "lessons": [
          {
            "title": "Deployment & Service Manifests",
            "overview": "You rarely create bare Pods directly; a Deployment manages a ReplicaSet of Pods with rolling updates, while a Service provides a stable DNS/IP endpoint.",
            "why": "If a container crashes or a node dies, the Deployment controller automatically schedules a healthy replacement.",
            "steps": [
              "Define Deployment with replicas, selector, template, and container resources.",
              "Add readinessProbe so traffic only hits ready Pods.",
              "Expose Pods internally with ClusterIP or externally via Ingress/LoadBalancer."
            ],
            "syntax": "kubectl apply -f deployment.yaml\nkubectl get pods",
            "examples": [
              {
                "title": "Stateless API Deployment + Service",
                "lang": "YAML (Kubernetes)",
                "code": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web-api\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: web-api\n  template:\n    metadata:\n      labels:\n        app: web-api\n    spec:\n      containers:\n        - name: api\n          image: nginx:alpine\n          ports:\n            - containerPort: 80\n          resources:\n            requests: { cpu: \"100m\", memory: \"128Mi\" }\n            limits: { cpu: \"250m\", memory: \"256Mi\" }",
                "output": "deployment.apps/web-api created (2 healthy Pods maintained automatically)",
                "lineByLine": [
                  "matchLabels must match template.metadata.labels.",
                  "resources.limits prevent a buggy pod from starving the node."
                ]
              }
            ],
            "useCases": [
              "Zero-downtime rolling deployments",
              "Auto-scaling microservices",
              "Multi-cloud workloads"
            ],
            "commonErrors": [
              "Mismatched Service selector labels so the Service routes to 0 endpoints. Fix: Never use :latest image tags in production manifests; pin semantic versions or digests."
            ],
            "bestPractices": [
              "Never use :latest image tags in production manifests; pin semantic versions or digests."
            ],
            "recap": "Deployments keep desired Pod counts healthy; Services route traffic cleanly via label selectors.",
            "practice": "What is the difference between a livenessProbe and a readinessProbe?",
            "solution": "livenessProbe restarts a stuck container; readinessProbe temporarily removes an unready Pod from Service load balancing."
          }
        ],
        "practicalTask": {
          "title": "Deployments & ReplicaSets Mini-Task",
          "goal": "Practice Deployments & ReplicaSets in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Deployment & Service Manifests behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web-api\nspec:\n  replicas: 2\n  selector:\n    matchLabels:\n      app: web-api\n  template:\n    metadata:\n      labels:\n        app: web-api\n    spec:\n      containers:\n        - name: api\n          image: nginx:alpine\n          ports:\n            - containerPort: 80\n          resources:\n            requests: { cpu: \"100m\", memory: \"128Mi\" }\n            limits: { cpu: \"250m\", memory: \"256Mi\" }",
          "expected": "deployment.apps/web-api created (2 healthy Pods maintained automatically)"
        },
        "quiz": [
          {
            "q": "In Kubernetes (Deployments & ReplicaSets), which practice should you follow to avoid common mistakes?",
            "options": [
              "Never use :latest image tags in production manifests; pin semantic versions or digests.",
              "Mismatched Service selector labels so the Service routes to 0 endpoints.",
              "Skip testing edge cases and assume defaults handle Deployments & ReplicaSets",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Never use :latest image tags in production manifests; pin semantic versions or digests."
          }
        ]
      },
      {
        "title": "5. Rolling Updates & Instant Rollbacks",
        "summary": "Ship new versions gradually and roll back broken releases in 1 command.",
        "lessons": [
          {
            "title": "Rolling Updates & Instant Rollbacks",
            "overview": "Ship new versions gradually and roll back broken releases in 1 command.",
            "why": "Rolling Updates & Instant Rollbacks is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: maxUnavailable / maxSurge ensure capacity stays online during updates.",
            "steps": [
              "Start with the core goal: Ship new versions gradually and roll back broken releases in 1 command.",
              "Study the standard syntax pattern (`kubectl rollout status deployment/web-api`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Reverts cleanly to the previous healthy ReplicaSet.`).",
              "Avoid common pitfalls (Using mutable ':latest' image tags (K8s won't know the image changed!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "kubectl rollout status deployment/web-api",
            "examples": [
              {
                "title": "Rolling Updates & Instant Rollbacks — Simple Example",
                "lang": "Kubernetes",
                "code": "kubectl rollout status deployment/web-api\nkubectl rollout undo deployment/web-api",
                "output": "Reverts cleanly to the previous healthy ReplicaSet.",
                "lineByLine": [
                  "Line 1 (`kubectl rollout status deployment/web-api`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`kubectl rollout undo deployment/web-api`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: maxUnavailable / maxSurge ensure capacity stays online during updates."
                ]
              }
            ],
            "useCases": [
              "Applying Rolling Updates & Instant Rollbacks in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Using mutable ':latest' image tags (K8s won't know the image changed!). Fix: Always bump immutable version tags (v1.0.2) on image updates."
            ],
            "bestPractices": [
              "Always bump immutable version tags (v1.0.2) on image updates."
            ],
            "recap": "Rolling Updates & Instant Rollbacks lets you ship new versions gradually and roll back broken releases in 1 command in Kubernetes. Key rule to remember: Always bump immutable version tags (v1.0.2) on image updates.",
            "practice": "Command reverting a Deployment to its prior revision?",
            "solution": "kubectl rollout undo deployment/<name>"
          }
        ],
        "practicalTask": {
          "title": "Rolling Updates & Instant Rollbacks Practice",
          "goal": "Experiment with Rolling Updates & Instant Rollbacks in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Rolling Updates & Instant Rollbacks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "kubectl rollout status deployment/web-api\nkubectl rollout undo deployment/web-api",
          "expected": "Reverts cleanly to the previous healthy ReplicaSet."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Rolling Updates & Instant Rollbacks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always bump immutable version tags (v1.0.2) on image updates.",
              "Using mutable ':latest' image tags (K8s won't know the image changed!).",
              "Skip testing edge cases and assume defaults handle Rolling Updates & Instant Rollbacks",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always bump immutable version tags (v1.0.2) on image updates."
          }
        ]
      },
      {
        "title": "6. Services: ClusterIP, NodePort & LoadBalancer",
        "summary": "Route stable virtual IP/DNS traffic across ephemeral Pods.",
        "lessons": [
          {
            "title": "Services: ClusterIP, NodePort & LoadBalancer",
            "overview": "Route stable virtual IP/DNS traffic across ephemeral Pods.",
            "why": "Services: ClusterIP, NodePort & LoadBalancer is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Default type ClusterIP keeps backend/DB services strictly private inside the cluster.",
            "steps": [
              "Start with the core goal: Route stable virtual IP/DNS traffic across ephemeral Pods.",
              "Study the standard syntax pattern (`apiVersion: v1`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Routes internal cluster traffic from api-svc:80 to Pods on port 8000.`).",
              "Avoid common pitfalls (Exposing internal databases as LoadBalancer publicly instead of ClusterIP), then try the Practice Exercise below before moving on."
            ],
            "syntax": "apiVersion: v1",
            "examples": [
              {
                "title": "Services: ClusterIP, NodePort & LoadBalancer — Simple Example",
                "lang": "Kubernetes",
                "code": "apiVersion: v1\nkind: Service\nmetadata: { name: api-svc }\nspec:\n  selector: { app: web-api }\n  ports: [{ port: 80, targetPort: 8000 }]",
                "output": "Routes internal cluster traffic from api-svc:80 to Pods on port 8000.",
                "lineByLine": [
                  "Line 1 (`apiVersion: v1`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`kind: Service`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`metadata: { name: api-svc }`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`spec:`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`selector: { app: web-api }`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`ports: [{ port: 80, targetPort: 8000 }]`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Default type ClusterIP keeps backend/DB services strictly private inside the cluster."
                ]
              }
            ],
            "useCases": [
              "Applying Services: ClusterIP, NodePort & LoadBalancer in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Exposing internal databases as LoadBalancer publicly instead of ClusterIP."
            ],
            "bestPractices": [
              "Verify endpoints exist via `kubectl get endpoints api-svc`."
            ],
            "recap": "Services: ClusterIP, NodePort & LoadBalancer lets you route stable virtual ip/dns traffic across ephemeral pods in Kubernetes. Key rule to remember: Verify endpoints exist via `kubectl get endpoints api-svc`.",
            "practice": "Default Kubernetes Service type for internal cluster traffic?",
            "solution": "ClusterIP"
          }
        ],
        "practicalTask": {
          "title": "Services: ClusterIP, NodePort & LoadBalancer Practice",
          "goal": "Experiment with Services: ClusterIP, NodePort & LoadBalancer in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Services: ClusterIP, NodePort & LoadBalancer behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "apiVersion: v1\nkind: Service\nmetadata: { name: api-svc }\nspec:\n  selector: { app: web-api }\n  ports: [{ port: 80, targetPort: 8000 }]",
          "expected": "Routes internal cluster traffic from api-svc:80 to Pods on port 8000."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Services: ClusterIP, NodePort & LoadBalancer), which practice should you follow to avoid common mistakes?",
            "options": [
              "Verify endpoints exist via `kubectl get endpoints api-svc`.",
              "Exposing internal databases as LoadBalancer publicly instead of ClusterIP.",
              "Skip testing edge cases and assume defaults handle Services: ClusterIP, NodePort & LoadBalancer",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Verify endpoints exist via `kubectl get endpoints api-svc`."
          }
        ]
      },
      {
        "title": "7. Ingress & Gateway Routing",
        "summary": "Expose HTTP/HTTPS domains cleanly through one Ingress controller.",
        "lessons": [
          {
            "title": "Ingress & Gateway Routing",
            "overview": "Expose HTTP/HTTPS domains cleanly through one Ingress controller.",
            "why": "Ingress & Gateway Routing is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Avoids paying for separate cloud LoadBalancers per microservice.",
            "steps": [
              "Start with the core goal: Expose HTTP/HTTPS domains cleanly through one Ingress controller.",
              "Study the standard syntax pattern (`# Routes api.example.com -> api-svc and app.example.com -> web-svc`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Consolidates multiple backend services under one public IP and HTTPS cert.`).",
              "Avoid common pitfalls (Creating 10 separate LoadBalancer Services for 10 internal APIs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# Routes api.example.com -> api-svc and app.example.com -> web-svc",
            "examples": [
              {
                "title": "Ingress & Gateway Routing — Simple Example",
                "lang": "Kubernetes",
                "code": "# Routes api.example.com -> api-svc and app.example.com -> web-svc\n# Terminates TLS certificates cleanly at the edge",
                "output": "Consolidates multiple backend services under one public IP and HTTPS cert.",
                "lineByLine": [
                  "Line 1 (Comment): Routes api.example.com -> api-svc and app.example.com -> web-svc",
                  "Line 2 (Comment): Terminates TLS certificates cleanly at the edge",
                  "Key takeaway: Avoids paying for separate cloud LoadBalancers per microservice."
                ]
              }
            ],
            "useCases": [
              "Applying Ingress & Gateway Routing in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Creating 10 separate LoadBalancer Services for 10 internal APIs. Fix: Use cert-manager for automated Let's Encrypt HTTPS certificates."
            ],
            "bestPractices": [
              "Use cert-manager for automated Let's Encrypt HTTPS certificates."
            ],
            "recap": "Ingress & Gateway Routing lets you expose http/https domains cleanly through one ingress controller in Kubernetes. Key rule to remember: Use cert-manager for automated Let's Encrypt HTTPS certificates.",
            "practice": "Resource routing external hostnames/paths to internal Services?",
            "solution": "Ingress (or Gateway API HTTPRoute)"
          }
        ],
        "practicalTask": {
          "title": "Ingress & Gateway Routing Practice",
          "goal": "Experiment with Ingress & Gateway Routing in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Ingress & Gateway Routing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Routes api.example.com -> api-svc and app.example.com -> web-svc\n# Terminates TLS certificates cleanly at the edge",
          "expected": "Consolidates multiple backend services under one public IP and HTTPS cert."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Ingress & Gateway Routing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use cert-manager for automated Let's Encrypt HTTPS certificates.",
              "Creating 10 separate LoadBalancer Services for 10 internal APIs.",
              "Skip testing edge cases and assume defaults handle Ingress & Gateway Routing",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use cert-manager for automated Let's Encrypt HTTPS certificates."
          }
        ]
      },
      {
        "title": "8. ConfigMaps & Secrets Management",
        "summary": "Decouple environment config and credentials from container images.",
        "lessons": [
          {
            "title": "ConfigMaps & Secrets Management",
            "overview": "Decouple environment config and credentials from container images.",
            "why": "ConfigMaps & Secrets Management is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Note: Kubernetes Secrets are only Base64-encoded by default—enable etcd encryption & RBAC!",
            "steps": [
              "Start with the core goal: Decouple environment config and credentials from container images.",
              "Study the standard syntax pattern (`kubectl create configmap app-cfg --from-literal=LOG_LEVEL=info`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Injects non-secret config as env vars or mounted files.`).",
              "Avoid common pitfalls (Committing raw Secret YAML containing base64 passwords to Git!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "kubectl create configmap app-cfg --from-literal=LOG_LEVEL=info",
            "examples": [
              {
                "title": "ConfigMaps & Secrets Management — Simple Example",
                "lang": "Kubernetes",
                "code": "kubectl create configmap app-cfg --from-literal=LOG_LEVEL=info",
                "output": "Injects non-secret config as env vars or mounted files.",
                "lineByLine": [
                  "Line 1 (`kubectl create configmap app-cfg --from-literal=LOG_LEVEL=info`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Note: Kubernetes Secrets are only Base64-encoded by default—enable etcd encryption & RBAC!"
                ]
              }
            ],
            "useCases": [
              "Applying ConfigMaps & Secrets Management in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Committing raw Secret YAML containing base64 passwords to Git!. Fix: Use External Secrets Operator / Sealed Secrets / cloud KMS in production."
            ],
            "bestPractices": [
              "Use External Secrets Operator / Sealed Secrets / cloud KMS in production."
            ],
            "recap": "ConfigMaps & Secrets Management lets you decouple environment config and credentials from container images in Kubernetes. Key rule to remember: Use External Secrets Operator / Sealed Secrets / cloud KMS in production.",
            "practice": "Are default Kubernetes Secret values encrypted or Base64-encoded in YAML?",
            "solution": "Base64-encoded (not encrypted unless etcd encryption-at-rest is enabled)."
          }
        ],
        "practicalTask": {
          "title": "ConfigMaps & Secrets Management Practice",
          "goal": "Experiment with ConfigMaps & Secrets Management in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how ConfigMaps & Secrets Management behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "kubectl create configmap app-cfg --from-literal=LOG_LEVEL=info",
          "expected": "Injects non-secret config as env vars or mounted files."
        },
        "quiz": [
          {
            "q": "In Kubernetes (ConfigMaps & Secrets Management), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use External Secrets Operator / Sealed Secrets / cloud KMS in production.",
              "Committing raw Secret YAML containing base64 passwords to Git!.",
              "Skip testing edge cases and assume defaults handle ConfigMaps & Secrets Management",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use External Secrets Operator / Sealed Secrets / cloud KMS in production."
          }
        ]
      },
      {
        "title": "9. Health Probes (Readiness, Liveness & Startup)",
        "summary": "Stop traffic to booting Pods and restart deadlocked containers.",
        "lessons": [
          {
            "title": "Health Probes (Readiness, Liveness & Startup)",
            "overview": "Stop traffic to booting Pods and restart deadlocked containers.",
            "why": "Health Probes (Readiness, Liveness & Startup) is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Startup probes protect slow-booting apps from premature liveness kills.",
            "steps": [
              "Start with the core goal: Stop traffic to booting Pods and restart deadlocked containers.",
              "Study the standard syntax pattern (`readinessProbe:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Only routes Service traffic once /health returns 200.`).",
              "Avoid common pitfalls (Pointing livenessProbe at a database dependency (DB hiccup restarts all your API Pods!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "readinessProbe:",
            "examples": [
              {
                "title": "Health Probes (Readiness, Liveness & Startup) — Simple Example",
                "lang": "Kubernetes",
                "code": "readinessProbe:\n  httpGet: { path: /health, port: 8000 }\n  initialDelaySeconds: 5",
                "output": "Only routes Service traffic once /health returns 200.",
                "lineByLine": [
                  "Line 1 (`readinessProbe:`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`httpGet: { path: /health, port: 8000 }`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`initialDelaySeconds: 5`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Startup probes protect slow-booting apps from premature liveness kills."
                ]
              }
            ],
            "useCases": [
              "Applying Health Probes (Readiness, Liveness & Startup) in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Pointing livenessProbe at a database dependency (DB hiccup restarts all your API Pods!). Fix: Keep liveness lightweight (process alive) and check dependencies in readiness."
            ],
            "bestPractices": [
              "Keep liveness lightweight (process alive) and check dependencies in readiness."
            ],
            "recap": "Health Probes (Readiness, Liveness & Startup) lets you stop traffic to booting pods and restart deadlocked containers in Kubernetes. Key rule to remember: Keep liveness lightweight (process alive) and check dependencies in readiness.",
            "practice": "Which probe removes a busy/booting Pod from Service endpoints without killing it?",
            "solution": "readinessProbe"
          }
        ],
        "practicalTask": {
          "title": "Health Probes (Readiness, Liveness & Startup) Practice",
          "goal": "Experiment with Health Probes (Readiness, Liveness & Startup) in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Health Probes (Readiness, Liveness & Startup) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "readinessProbe:\n  httpGet: { path: /health, port: 8000 }\n  initialDelaySeconds: 5",
          "expected": "Only routes Service traffic once /health returns 200."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Health Probes (Readiness, Liveness & Startup)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep liveness lightweight (process alive) and check dependencies in readiness.",
              "Pointing livenessProbe at a database dependency (DB hiccup restarts all your API Pods!).",
              "Skip testing edge cases and assume defaults handle Health Probes (Readiness, Liveness & Startup)",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep liveness lightweight (process alive) and check dependencies in readiness."
          }
        ]
      },
      {
        "title": "10. Resource Requests, Limits & QoS",
        "summary": "Prevent noisy neighbors from starving cluster nodes.",
        "lessons": [
          {
            "title": "Resource Requests, Limits & QoS",
            "overview": "Prevent noisy neighbors from starving cluster nodes.",
            "why": "Resource Requests, Limits & QoS is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Requests control scheduling; Limits enforce hard runtime ceilings.",
            "steps": [
              "Start with the core goal: Prevent noisy neighbors from starving cluster nodes.",
              "Study the standard syntax pattern (`resources:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Scheduler reserves 128Mi reliably; OOMKills container if it exceeds 256Mi.`).",
              "Avoid common pitfalls (Deploying Pods without memory requests/limits in multi-tenant clusters), then try the Practice Exercise below before moving on."
            ],
            "syntax": "resources:",
            "examples": [
              {
                "title": "Resource Requests, Limits & QoS — Simple Example",
                "lang": "Kubernetes",
                "code": "resources:\n  requests: { cpu: \"100m\", memory: \"128Mi\" }\n  limits:   { cpu: \"500m\", memory: \"256Mi\" }",
                "output": "Scheduler reserves 128Mi reliably; OOMKills container if it exceeds 256Mi.",
                "lineByLine": [
                  "Line 1 (`resources:`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`requests: { cpu: \"100m\", memory: \"128Mi\" }`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`limits:   { cpu: \"500m\", memory: \"256Mi\" }`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Requests control scheduling; Limits enforce hard runtime ceilings."
                ]
              }
            ],
            "useCases": [
              "Applying Resource Requests, Limits & QoS in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Deploying Pods without memory requests/limits in multi-tenant clusters. Fix: Set CPU limits thoughtfully or monitor throttling in Prometheus."
            ],
            "bestPractices": [
              "Set CPU limits thoughtfully or monitor throttling in Prometheus."
            ],
            "recap": "Resource Requests, Limits & QoS lets you prevent noisy neighbors from starving cluster nodes in Kubernetes. Key rule to remember: Set CPU limits thoughtfully or monitor throttling in Prometheus.",
            "practice": "What happens when a container exceeds its memory limit?",
            "solution": "OOMKilled (exit code 137)"
          }
        ],
        "practicalTask": {
          "title": "Resource Requests, Limits & QoS Practice",
          "goal": "Experiment with Resource Requests, Limits & QoS in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Resource Requests, Limits & QoS behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "resources:\n  requests: { cpu: \"100m\", memory: \"128Mi\" }\n  limits:   { cpu: \"500m\", memory: \"256Mi\" }",
          "expected": "Scheduler reserves 128Mi reliably; OOMKills container if it exceeds 256Mi."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Resource Requests, Limits & QoS), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set CPU limits thoughtfully or monitor throttling in Prometheus.",
              "Deploying Pods without memory requests/limits in multi-tenant clusters.",
              "Skip testing edge cases and assume defaults handle Resource Requests, Limits & QoS",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set CPU limits thoughtfully or monitor throttling in Prometheus."
          }
        ]
      },
      {
        "title": "11. Horizontal Pod Autoscaling (HPA)",
        "summary": "Scale Pod replicas automatically based on CPU or custom metrics.",
        "lessons": [
          {
            "title": "Horizontal Pod Autoscaling (HPA)",
            "overview": "Scale Pod replicas automatically based on CPU or custom metrics.",
            "why": "Horizontal Pod Autoscaling (HPA) is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Requires metrics-server installed in the cluster.",
            "steps": [
              "Start with the core goal: Scale Pod replicas automatically based on CPU or custom metrics.",
              "Study the standard syntax pattern (`kubectl autoscale deployment web-api --min=2 --max=10 --cpu-percent=70`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Adds Pods when average CPU exceeds 70%, scales back down when traffic drops.`).",
              "Avoid common pitfalls (Using HPA on Pods with no CPU `requests` defined (HPA cannot compute %!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "kubectl autoscale deployment web-api --min=2 --max=10 --cpu-percent=70",
            "examples": [
              {
                "title": "Horizontal Pod Autoscaling (HPA) — Simple Example",
                "lang": "Kubernetes",
                "code": "kubectl autoscale deployment web-api --min=2 --max=10 --cpu-percent=70",
                "output": "Adds Pods when average CPU exceeds 70%, scales back down when traffic drops.",
                "lineByLine": [
                  "Line 1 (`kubectl autoscale deployment web-api --min=2 --max=10 --cpu-percent=70`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Requires metrics-server installed in the cluster."
                ]
              }
            ],
            "useCases": [
              "Applying Horizontal Pod Autoscaling (HPA) in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Using HPA on Pods with no CPU `requests` defined (HPA cannot compute %!). Fix: Test scale-up and graceful Pod termination (SIGTERM) under load."
            ],
            "bestPractices": [
              "Test scale-up and graceful Pod termination (SIGTERM) under load."
            ],
            "recap": "Horizontal Pod Autoscaling (HPA) lets you scale pod replicas automatically based on cpu or custom metrics in Kubernetes. Key rule to remember: Test scale-up and graceful Pod termination (SIGTERM) under load.",
            "practice": "Requirement for CPU-based HPA to calculate utilization %?",
            "solution": "Pods must define resources.requests.cpu"
          }
        ],
        "practicalTask": {
          "title": "Horizontal Pod Autoscaling (HPA) Practice",
          "goal": "Experiment with Horizontal Pod Autoscaling (HPA) in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Horizontal Pod Autoscaling (HPA) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "kubectl autoscale deployment web-api --min=2 --max=10 --cpu-percent=70",
          "expected": "Adds Pods when average CPU exceeds 70%, scales back down when traffic drops."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Horizontal Pod Autoscaling (HPA)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test scale-up and graceful Pod termination (SIGTERM) under load.",
              "Using HPA on Pods with no CPU `requests` defined (HPA cannot compute %!).",
              "Skip testing edge cases and assume defaults handle Horizontal Pod Autoscaling (HPA)",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test scale-up and graceful Pod termination (SIGTERM) under load."
          }
        ]
      },
      {
        "title": "12. PersistentVolumes & StatefulSets",
        "summary": "Run stateful workloads safely with stable network IDs and PVCs.",
        "lessons": [
          {
            "title": "PersistentVolumes & StatefulSets",
            "overview": "Run stateful workloads safely with stable network IDs and PVCs.",
            "why": "PersistentVolumes & StatefulSets is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: StatefulSets give ordered pods (db-0, db-1) with dedicated volumes.",
            "steps": [
              "Start with the core goal: Run stateful workloads safely with stable network IDs and PVCs.",
              "Study the standard syntax pattern (`// PersistentVolumeClaim requests durable disk storage surviving Pod restarts`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Binds durable cloud EBS/PD disk across Pod reschedules.`).",
              "Avoid common pitfalls (Storing database files in emptyDir (lost forever when Pod restarts!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// PersistentVolumeClaim requests durable disk storage surviving Pod restarts",
            "examples": [
              {
                "title": "PersistentVolumes & StatefulSets — Simple Example",
                "lang": "Kubernetes",
                "code": "// PersistentVolumeClaim requests durable disk storage surviving Pod restarts",
                "output": "Binds durable cloud EBS/PD disk across Pod reschedules.",
                "lineByLine": [
                  "Line 1 (Comment): PersistentVolumeClaim requests durable disk storage surviving Pod restarts",
                  "Key takeaway: StatefulSets give ordered pods (db-0, db-1) with dedicated volumes."
                ]
              }
            ],
            "useCases": [
              "Applying PersistentVolumes & StatefulSets in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Storing database files in emptyDir (lost forever when Pod restarts!). Fix: Use managed cloud databases (RDS/Cloud SQL) unless self-hosting is truly needed."
            ],
            "bestPractices": [
              "Use managed cloud databases (RDS/Cloud SQL) unless self-hosting is truly needed."
            ],
            "recap": "PersistentVolumes & StatefulSets lets you run stateful workloads safely with stable network ids and pvcs in Kubernetes. Key rule to remember: Use managed cloud databases (RDS/Cloud SQL) unless self-hosting is truly needed.",
            "practice": "Object a Pod uses to request durable storage?",
            "solution": "PersistentVolumeClaim (PVC)"
          }
        ],
        "practicalTask": {
          "title": "PersistentVolumes & StatefulSets Practice",
          "goal": "Experiment with PersistentVolumes & StatefulSets in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how PersistentVolumes & StatefulSets behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// PersistentVolumeClaim requests durable disk storage surviving Pod restarts",
          "expected": "Binds durable cloud EBS/PD disk across Pod reschedules."
        },
        "quiz": [
          {
            "q": "In Kubernetes (PersistentVolumes & StatefulSets), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use managed cloud databases (RDS/Cloud SQL) unless self-hosting is truly needed.",
              "Storing database files in emptyDir (lost forever when Pod restarts!).",
              "Skip testing edge cases and assume defaults handle PersistentVolumes & StatefulSets",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use managed cloud databases (RDS/Cloud SQL) unless self-hosting is truly needed."
          }
        ]
      },
      {
        "title": "13. Jobs & CronJobs",
        "summary": "Run one-off database migrations and scheduled batch tasks.",
        "lessons": [
          {
            "title": "Jobs & CronJobs",
            "overview": "Run one-off database migrations and scheduled batch tasks.",
            "why": "Jobs & CronJobs is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Set concurrencyPolicy: Forbid if overlapping runs are unsafe.",
            "steps": [
              "Start with the core goal: Run one-off database migrations and scheduled batch tasks.",
              "Study the standard syntax pattern (`apiVersion: batch/v1`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Runs cleanup job reliably every day at 3:00 AM.`).",
              "Avoid common pitfalls (Running scheduled tasks inside infinite sleep loops in web Pods), then try the Practice Exercise below before moving on."
            ],
            "syntax": "apiVersion: batch/v1",
            "examples": [
              {
                "title": "Jobs & CronJobs — Simple Example",
                "lang": "Kubernetes",
                "code": "apiVersion: batch/v1\nkind: CronJob\nspec:\n  schedule: \"0 3 * * *\"",
                "output": "Runs cleanup job reliably every day at 3:00 AM.",
                "lineByLine": [
                  "Line 1 (`apiVersion: batch/v1`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`kind: CronJob`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`spec:`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`schedule: \"0 3 * * *\"`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Set concurrencyPolicy: Forbid if overlapping runs are unsafe."
                ]
              }
            ],
            "useCases": [
              "Applying Jobs & CronJobs in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Running scheduled tasks inside infinite sleep loops in web Pods. Fix: Set activeDeadlineSeconds and ttlSecondsAfterFinished so old Jobs clean up."
            ],
            "bestPractices": [
              "Set activeDeadlineSeconds and ttlSecondsAfterFinished so old Jobs clean up."
            ],
            "recap": "Jobs & CronJobs lets you run one-off database migrations and scheduled batch tasks in Kubernetes. Key rule to remember: Set activeDeadlineSeconds and ttlSecondsAfterFinished so old Jobs clean up.",
            "practice": "CronJob policy preventing a new job if the previous one is still running?",
            "solution": "concurrencyPolicy: Forbid"
          }
        ],
        "practicalTask": {
          "title": "Jobs & CronJobs Practice",
          "goal": "Experiment with Jobs & CronJobs in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Jobs & CronJobs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "apiVersion: batch/v1\nkind: CronJob\nspec:\n  schedule: \"0 3 * * *\"",
          "expected": "Runs cleanup job reliably every day at 3:00 AM."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Jobs & CronJobs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set activeDeadlineSeconds and ttlSecondsAfterFinished so old Jobs clean up.",
              "Running scheduled tasks inside infinite sleep loops in web Pods.",
              "Skip testing edge cases and assume defaults handle Jobs & CronJobs",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set activeDeadlineSeconds and ttlSecondsAfterFinished so old Jobs clean up."
          }
        ]
      },
      {
        "title": "14. RBAC & Pod Security Context",
        "summary": "Enforce least privilege for users, ServiceAccounts, and containers.",
        "lessons": [
          {
            "title": "RBAC & Pod Security Context",
            "overview": "Enforce least privilege for users, ServiceAccounts, and containers.",
            "why": "RBAC & Pod Security Context is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Pair Pod Security Standards with Role/RoleBinding scoped per Namespace.",
            "steps": [
              "Start with the core goal: Enforce least privilege for users, ServiceAccounts, and containers.",
              "Study the standard syntax pattern (`securityContext:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Blocks containers from running as root inside the cluster.`).",
              "Avoid common pitfalls (Granting cluster-admin ServiceAccounts to ordinary application Pods), then try the Practice Exercise below before moving on."
            ],
            "syntax": "securityContext:",
            "examples": [
              {
                "title": "RBAC & Pod Security Context — Simple Example",
                "lang": "Kubernetes",
                "code": "securityContext:\n  runAsNonRoot: true\n  allowPrivilegeEscalation: false",
                "output": "Blocks containers from running as root inside the cluster.",
                "lineByLine": [
                  "Line 1 (`securityContext:`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`runAsNonRoot: true`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`allowPrivilegeEscalation: false`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Pair Pod Security Standards with Role/RoleBinding scoped per Namespace."
                ]
              }
            ],
            "useCases": [
              "Applying RBAC & Pod Security Context in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Granting cluster-admin ServiceAccounts to ordinary application Pods. Fix: Add NetworkPolicies to block unauthorized Pod-to-Pod traffic."
            ],
            "bestPractices": [
              "Add NetworkPolicies to block unauthorized Pod-to-Pod traffic."
            ],
            "recap": "RBAC & Pod Security Context lets you enforce least privilege for users, serviceaccounts, and containers in Kubernetes. Key rule to remember: Add NetworkPolicies to block unauthorized Pod-to-Pod traffic.",
            "practice": "SecurityContext setting blocking UID 0 root inside container?",
            "solution": "runAsNonRoot: true"
          }
        ],
        "practicalTask": {
          "title": "RBAC & Pod Security Context Practice",
          "goal": "Experiment with RBAC & Pod Security Context in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how RBAC & Pod Security Context behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "securityContext:\n  runAsNonRoot: true\n  allowPrivilegeEscalation: false",
          "expected": "Blocks containers from running as root inside the cluster."
        },
        "quiz": [
          {
            "q": "In Kubernetes (RBAC & Pod Security Context), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add NetworkPolicies to block unauthorized Pod-to-Pod traffic.",
              "Granting cluster-admin ServiceAccounts to ordinary application Pods.",
              "Skip testing edge cases and assume defaults handle RBAC & Pod Security Context",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add NetworkPolicies to block unauthorized Pod-to-Pod traffic."
          }
        ]
      },
      {
        "title": "15. Debugging & Helm / Kustomize",
        "summary": "Package multi-environment manifests cleanly and troubleshoot quickly.",
        "lessons": [
          {
            "title": "Debugging & Helm / Kustomize",
            "overview": "Package multi-environment manifests cleanly and troubleshoot quickly.",
            "why": "Debugging & Helm / Kustomize is an essential building block in Kubernetes. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Kustomize overlays (built into kubectl apply -k) and Helm charts avoid copying YAML across dev/prod.",
            "steps": [
              "Start with the core goal: Package multi-environment manifests cleanly and troubleshoot quickly.",
              "Study the standard syntax pattern (`kubectl logs -l app=web-api --tail=50`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Inspects logs across matching Pods and tunnels localhost:8080 straight to Service.`).",
              "Avoid common pitfalls (Debugging blind without checking Events, Pod status, and Endpoints), then try the Practice Exercise below before moving on."
            ],
            "syntax": "kubectl logs -l app=web-api --tail=50",
            "examples": [
              {
                "title": "Debugging & Helm / Kustomize — Simple Example",
                "lang": "Kubernetes",
                "code": "kubectl logs -l app=web-api --tail=50\nkubectl port-forward svc/api-svc 8080:80",
                "output": "Inspects logs across matching Pods and tunnels localhost:8080 straight to Service.",
                "lineByLine": [
                  "Line 1 (`kubectl logs -l app=web-api --tail=50`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`kubectl port-forward svc/api-svc 8080:80`): Executes a core Kubernetes step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Kustomize overlays (built into kubectl apply -k) and Helm charts avoid copying YAML across dev/prod."
                ]
              }
            ],
            "useCases": [
              "Applying Debugging & Helm / Kustomize in day-to-day Kubernetes development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Debugging blind without checking Events, Pod status, and Endpoints. Fix: Use `kubectl get events --sort-by=.lastTimestamp` on cluster issues."
            ],
            "bestPractices": [
              "Use `kubectl get events --sort-by=.lastTimestamp` on cluster issues."
            ],
            "recap": "Debugging & Helm / Kustomize lets you package multi-environment manifests cleanly and troubleshoot quickly in Kubernetes. Key rule to remember: Use `kubectl get events --sort-by=.lastTimestamp` on cluster issues.",
            "practice": "Built-in kubectl command tunneling a local port to a cluster Service?",
            "solution": "kubectl port-forward"
          }
        ],
        "practicalTask": {
          "title": "Debugging & Helm / Kustomize Practice",
          "goal": "Experiment with Debugging & Helm / Kustomize in Kubernetes.",
          "steps": [
            "Read the lesson overview and trace how Debugging & Helm / Kustomize behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "kubectl logs -l app=web-api --tail=50\nkubectl port-forward svc/api-svc 8080:80",
          "expected": "Inspects logs across matching Pods and tunnels localhost:8080 straight to Service."
        },
        "quiz": [
          {
            "q": "In Kubernetes (Debugging & Helm / Kustomize), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use `kubectl get events --sort-by=.lastTimestamp` on cluster issues.",
              "Debugging blind without checking Events, Pod status, and Endpoints.",
              "Skip testing edge cases and assume defaults handle Debugging & Helm / Kustomize",
              "Copy code blindly without checking Kubernetes output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use `kubectl get events --sort-by=.lastTimestamp` on cluster issues."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Self-Healing API Cluster on Kind/Minikube",
        "difficulty": "Advanced",
        "description": "Deploy an API with ConfigMap, readinessProbe, ClusterIP Service, and HorizontalPodAutoscaler.",
        "skills": [
          "Kubernetes",
          "Deployments",
          "Probes",
          "HPA"
        ],
        "requirements": [
          "Rolling update without downtime.",
          "Resource requests/limits set."
        ],
        "setup": "minikube or kind + kubectl.",
        "plan": [
          "Write Deployment + Service YAML.",
          "Verify probes with kubectl describe pod.",
          "Simulate pod deletion to watch self-healing."
        ],
        "starterCode": "kubectl delete pod <pod-name> && kubectl get pods -w",
        "explanation": "Watching ReplicaSet immediately recreate a deleted pod proves self-healing.",
        "expectedResult": "Resilient K8s deployment.",
        "extensions": [
          "Package manifests as a Helm chart."
        ]
      }
    ]
  },
  "aws-cloud": {
    "id": "aws-cloud",
    "title": "AWS Cloud",
    "category": "Cloud Computing",
    "difficulty": "Intermediate",
    "intro": "Amazon Web Services (AWS) provides on-demand cloud compute, storage, networking, and managed databases—built around IAM least privilege and fault tolerance.",
    "prerequisites": [
      "Basic networking & Linux familiarity"
    ],
    "outcomes": [
      "Apply IAM users, roles, and least-privilege policies",
      "Understand core services: S3, EC2, Lambda, RDS, VPC",
      "Estimate costs and set billing alarms"
    ],
    "modules": [
      {
        "title": "1. AWS Global Infrastructure (Regions & AZs)",
        "summary": "Design fault-tolerant architectures across Availability Zones.",
        "lessons": [
          {
            "title": "AWS Global Infrastructure (Regions & AZs)",
            "overview": "Design fault-tolerant architectures across Availability Zones.",
            "why": "AWS Global Infrastructure (Regions & AZs) is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Deploying across 2+ AZs keeps apps online even if one data center loses power.",
            "steps": [
              "Start with the core goal: Design fault-tolerant architectures across Availability Zones.",
              "Study the standard syntax pattern (`console.log('Region (e.g. ap-south-1) -> 3+ isolated Availability Zones');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Region (e.g. ap-south-1) -> 3+ isolated Availability Zones`).",
              "Avoid common pitfalls (Putting all servers and database in a single AZ), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Region (e.g. ap-south-1) -> 3+ isolated Availability Zones');",
            "examples": [
              {
                "title": "AWS Global Infrastructure (Regions & AZs) — Simple Example",
                "lang": "AWS Cloud",
                "code": "console.log('Region (e.g. ap-south-1) -> 3+ isolated Availability Zones');",
                "output": "Region (e.g. ap-south-1) -> 3+ isolated Availability Zones",
                "lineByLine": [
                  "Line 1 (`console.log('Region (e.g. ap-south-1) -> 3+ isolated Availability Zones');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Deploying across 2+ AZs keeps apps online even if one data center loses power."
                ]
              }
            ],
            "useCases": [
              "Applying AWS Global Infrastructure (Regions & AZs) in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Putting all servers and database in a single AZ. Fix: Pick regions close to your users (e.g., ap-south-1 Mumbai) for low latency."
            ],
            "bestPractices": [
              "Pick regions close to your users (e.g., ap-south-1 Mumbai) for low latency."
            ],
            "recap": "AWS Global Infrastructure (Regions & AZs) lets you design fault-tolerant architectures across availability zones in AWS Cloud. Key rule to remember: Pick regions close to your users (e.g., ap-south-1 Mumbai) for low latency.",
            "practice": "What is an Availability Zone (AZ)?",
            "solution": "One or more discrete data centers with independent power/cooling inside a Region."
          }
        ],
        "practicalTask": {
          "title": "AWS Global Infrastructure (Regions & AZs) Practice",
          "goal": "Experiment with AWS Global Infrastructure (Regions & AZs) in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how AWS Global Infrastructure (Regions & AZs) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Region (e.g. ap-south-1) -> 3+ isolated Availability Zones');",
          "expected": "Region (e.g. ap-south-1) -> 3+ isolated Availability Zones"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (AWS Global Infrastructure (Regions & AZs)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pick regions close to your users (e.g., ap-south-1 Mumbai) for low latency.",
              "Putting all servers and database in a single AZ.",
              "Skip testing edge cases and assume defaults handle AWS Global Infrastructure (Regions & AZs)",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pick regions close to your users (e.g., ap-south-1 Mumbai) for low latency."
          }
        ]
      },
      {
        "title": "2. IAM Users, Groups, Roles & Policies",
        "summary": "Apply least privilege and abolish long-lived static root keys.",
        "lessons": [
          {
            "title": "IAM Users, Groups, Roles & Policies",
            "overview": "Apply least privilege and abolish long-lived static root keys.",
            "why": "IAM Users, Groups, Roles & Policies is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: IAM Roles issue temporary credentials automatically to EC2/Lambda.",
            "steps": [
              "Start with the core goal: Apply least privilege and abolish long-lived static root keys.",
              "Study the standard syntax pattern (`{`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Grants read-only access strictly to objects inside my-bucket.`).",
              "Avoid common pitfalls (Using the AWS root account for daily development or sharing access keys), then try the Practice Exercise below before moving on."
            ],
            "syntax": "{",
            "examples": [
              {
                "title": "IAM Users, Groups, Roles & Policies — Simple Example",
                "lang": "AWS Cloud",
                "code": "{\n  \"Effect\": \"Allow\",\n  \"Action\": [\"s3:GetObject\"],\n  \"Resource\": \"arn:aws:s3:::my-bucket/*\"\n}",
                "output": "Grants read-only access strictly to objects inside my-bucket.",
                "lineByLine": [
                  "Line 1 (`{`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`\"Effect\": \"Allow\",`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`\"Action\": [\"s3:GetObject\"],`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`\"Resource\": \"arn:aws:s3:::my-bucket/*\"`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: IAM Roles issue temporary credentials automatically to EC2/Lambda."
                ]
              }
            ],
            "useCases": [
              "Applying IAM Users, Groups, Roles & Policies in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Using the AWS root account for daily development or sharing access keys. Fix: Enable MFA immediately on root and IAM accounts."
            ],
            "bestPractices": [
              "Enable MFA immediately on root and IAM accounts."
            ],
            "recap": "IAM Users, Groups, Roles & Policies lets you apply least privilege and abolish long-lived static root keys in AWS Cloud. Key rule to remember: Enable MFA immediately on root and IAM accounts.",
            "practice": "Why prefer IAM Roles over IAM Access Keys on EC2?",
            "solution": "Roles rotate short-lived credentials automatically with zero keys stored on disk."
          }
        ],
        "practicalTask": {
          "title": "IAM Users, Groups, Roles & Policies Practice",
          "goal": "Experiment with IAM Users, Groups, Roles & Policies in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how IAM Users, Groups, Roles & Policies behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "{\n  \"Effect\": \"Allow\",\n  \"Action\": [\"s3:GetObject\"],\n  \"Resource\": \"arn:aws:s3:::my-bucket/*\"\n}",
          "expected": "Grants read-only access strictly to objects inside my-bucket."
        },
        "quiz": [
          {
            "q": "In AWS Cloud (IAM Users, Groups, Roles & Policies), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable MFA immediately on root and IAM accounts.",
              "Using the AWS root account for daily development or sharing access keys.",
              "Skip testing edge cases and assume defaults handle IAM Users, Groups, Roles & Policies",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable MFA immediately on root and IAM accounts."
          }
        ]
      },
      {
        "title": "3. AWS CLI & Billing Alarms",
        "summary": "Automate AWS checks safely and prevent surprise cloud bills.",
        "lessons": [
          {
            "title": "AWS CLI & Billing Alarms",
            "overview": "Automate AWS checks safely and prevent surprise cloud bills.",
            "why": "AWS CLI & Billing Alarms is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Free Tier projects still need a $5/$10 AWS Budgets email alert!",
            "steps": [
              "Start with the core goal: Automate AWS checks safely and prevent surprise cloud bills.",
              "Study the standard syntax pattern (`aws sts get-caller-identity`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Confirms exact AWS Account ID and IAM principal before running changes.`).",
              "Avoid common pitfalls (Leaving unused NAT Gateways or large RDS instances running idle for a month), then try the Practice Exercise below before moving on."
            ],
            "syntax": "aws sts get-caller-identity",
            "examples": [
              {
                "title": "AWS CLI & Billing Alarms — Simple Example",
                "lang": "AWS Cloud",
                "code": "aws sts get-caller-identity",
                "output": "Confirms exact AWS Account ID and IAM principal before running changes.",
                "lineByLine": [
                  "Line 1 (`aws sts get-caller-identity`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Free Tier projects still need a $5/$10 AWS Budgets email alert!"
                ]
              }
            ],
            "useCases": [
              "Applying AWS CLI & Billing Alarms in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Leaving unused NAT Gateways or large RDS instances running idle for a month. Fix: Create an AWS Budgets zero-spend / $5 threshold alarm on day one."
            ],
            "bestPractices": [
              "Create an AWS Budgets zero-spend / $5 threshold alarm on day one."
            ],
            "recap": "AWS CLI & Billing Alarms lets you automate aws checks safely and prevent surprise cloud bills in AWS Cloud. Key rule to remember: Create an AWS Budgets zero-spend / $5 threshold alarm on day one.",
            "practice": "Command confirming active AWS CLI account & user?",
            "solution": "aws sts get-caller-identity"
          }
        ],
        "practicalTask": {
          "title": "AWS CLI & Billing Alarms Practice",
          "goal": "Experiment with AWS CLI & Billing Alarms in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how AWS CLI & Billing Alarms behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "aws sts get-caller-identity",
          "expected": "Confirms exact AWS Account ID and IAM principal before running changes."
        },
        "quiz": [
          {
            "q": "In AWS Cloud (AWS CLI & Billing Alarms), which practice should you follow to avoid common mistakes?",
            "options": [
              "Create an AWS Budgets zero-spend / $5 threshold alarm on day one.",
              "Leaving unused NAT Gateways or large RDS instances running idle for a month.",
              "Skip testing edge cases and assume defaults handle AWS CLI & Billing Alarms",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Create an AWS Budgets zero-spend / $5 threshold alarm on day one."
          }
        ]
      },
      {
        "title": "4. Amazon S3 (Object Storage & Security)",
        "summary": "Store static assets, backups, and media durably (11 9s durability).",
        "lessons": [
          {
            "title": "Amazon S3 (Object Storage & Security)",
            "overview": "Store static assets, backups, and media durably (11 9s durability).",
            "why": "Amazon S3 (Object Storage & Security) is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Enable 'Block All Public Access' by default and serve static sites via CloudFront OAC.",
            "steps": [
              "Start with the core goal: Store static assets, backups, and media durably (11 9s durability).",
              "Study the standard syntax pattern (`aws s3 ls s3://my-bucket/`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Lists objects inside S3 bucket cleanly.`).",
              "Avoid common pitfalls (Making S3 buckets publicly writable/listable), then try the Practice Exercise below before moving on."
            ],
            "syntax": "aws s3 ls s3://my-bucket/",
            "examples": [
              {
                "title": "Amazon S3 (Object Storage & Security) — Simple Example",
                "lang": "AWS Cloud",
                "code": "aws s3 ls s3://my-bucket/",
                "output": "Lists objects inside S3 bucket cleanly.",
                "lineByLine": [
                  "Line 1 (`aws s3 ls s3://my-bucket/`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Enable 'Block All Public Access' by default and serve static sites via CloudFront OAC."
                ]
              }
            ],
            "useCases": [
              "Applying Amazon S3 (Object Storage & Security) in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Making S3 buckets publicly writable/listable. Fix: Enable versioning and lifecycle rules to transition old backups to Glacier."
            ],
            "bestPractices": [
              "Enable versioning and lifecycle rules to transition old backups to Glacier."
            ],
            "recap": "Amazon S3 (Object Storage & Security) lets you store static assets, backups, and media durably (11 9s durability) in AWS Cloud. Key rule to remember: Enable versioning and lifecycle rules to transition old backups to Glacier.",
            "practice": "S3 durability design target?",
            "solution": "99.999999999% (11 nines)"
          }
        ],
        "practicalTask": {
          "title": "Amazon S3 (Object Storage & Security) Practice",
          "goal": "Experiment with Amazon S3 (Object Storage & Security) in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how Amazon S3 (Object Storage & Security) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "aws s3 ls s3://my-bucket/",
          "expected": "Lists objects inside S3 bucket cleanly."
        },
        "quiz": [
          {
            "q": "In AWS Cloud (Amazon S3 (Object Storage & Security)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable versioning and lifecycle rules to transition old backups to Glacier.",
              "Making S3 buckets publicly writable/listable.",
              "Skip testing edge cases and assume defaults handle Amazon S3 (Object Storage & Security)",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable versioning and lifecycle rules to transition old backups to Glacier."
          }
        ]
      },
      {
        "title": "5. CloudFront CDN & Route 53 DNS",
        "summary": "Deliver sites globally over HTTPS with edge caching.",
        "lessons": [
          {
            "title": "CloudFront CDN & Route 53 DNS",
            "overview": "Deliver sites globally over HTTPS with edge caching.",
            "why": "CloudFront CDN & Route 53 DNS is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keeps S3 private while caching assets close to users worldwide with free ACM TLS.",
            "steps": [
              "Start with the core goal: Deliver sites globally over HTTPS with edge caching.",
              "Study the standard syntax pattern (`console.log('User -> Route 53 -> CloudFront (HTTPS Edge) -> Private S3');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`User -> Route 53 -> CloudFront (HTTPS Edge) -> Private S3`).",
              "Avoid common pitfalls (Serving S3 website endpoints over plain HTTP without CloudFront TLS), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('User -> Route 53 -> CloudFront (HTTPS Edge) -> Private S3');",
            "examples": [
              {
                "title": "CloudFront CDN & Route 53 DNS — Simple Example",
                "lang": "AWS Cloud",
                "code": "console.log('User -> Route 53 -> CloudFront (HTTPS Edge) -> Private S3');",
                "output": "User -> Route 53 -> CloudFront (HTTPS Edge) -> Private S3",
                "lineByLine": [
                  "Line 1 (`console.log('User -> Route 53 -> CloudFront (HTTPS Edge) -> Private S3');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Keeps S3 private while caching assets close to users worldwide with free ACM TLS."
                ]
              }
            ],
            "useCases": [
              "Applying CloudFront CDN & Route 53 DNS in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Serving S3 website endpoints over plain HTTP without CloudFront TLS. Fix: Use Origin Access Control (OAC) between CloudFront and S3."
            ],
            "bestPractices": [
              "Use Origin Access Control (OAC) between CloudFront and S3."
            ],
            "recap": "CloudFront CDN & Route 53 DNS lets you deliver sites globally over https with edge caching in AWS Cloud. Key rule to remember: Use Origin Access Control (OAC) between CloudFront and S3.",
            "practice": "Free AWS service issuing HTTPS SSL/TLS certificates?",
            "solution": "AWS Certificate Manager (ACM)"
          }
        ],
        "practicalTask": {
          "title": "CloudFront CDN & Route 53 DNS Practice",
          "goal": "Experiment with CloudFront CDN & Route 53 DNS in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how CloudFront CDN & Route 53 DNS behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('User -> Route 53 -> CloudFront (HTTPS Edge) -> Private S3');",
          "expected": "User -> Route 53 -> CloudFront (HTTPS Edge) -> Private S3"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (CloudFront CDN & Route 53 DNS), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Origin Access Control (OAC) between CloudFront and S3.",
              "Serving S3 website endpoints over plain HTTP without CloudFront TLS.",
              "Skip testing edge cases and assume defaults handle CloudFront CDN & Route 53 DNS",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Origin Access Control (OAC) between CloudFront and S3."
          }
        ]
      },
      {
        "title": "6. VPC Networking (Subnets, IGW & NAT)",
        "summary": "Isolate public load balancers from private backend/DB subnets.",
        "lessons": [
          {
            "title": "VPC Networking (Subnets, IGW & NAT)",
            "overview": "Isolate public load balancers from private backend/DB subnets.",
            "why": "VPC Networking (Subnets, IGW & NAT) is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Private subnets have no direct inbound route from the public internet.",
            "steps": [
              "Start with the core goal: Isolate public load balancers from private backend/DB subnets.",
              "Study the standard syntax pattern (`console.log('Public Subnet (ALB) -> Private Subnet (App + RDS)');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Public Subnet (ALB) -> Private Subnet (App + RDS)`).",
              "Avoid common pitfalls (Launching RDS databases inside public subnets with 0.0.0.0/0 access), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Public Subnet (ALB) -> Private Subnet (App + RDS)');",
            "examples": [
              {
                "title": "VPC Networking (Subnets, IGW & NAT) — Simple Example",
                "lang": "AWS Cloud",
                "code": "console.log('Public Subnet (ALB) -> Private Subnet (App + RDS)');",
                "output": "Public Subnet (ALB) -> Private Subnet (App + RDS)",
                "lineByLine": [
                  "Line 1 (`console.log('Public Subnet (ALB) -> Private Subnet (App + RDS)');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Private subnets have no direct inbound route from the public internet."
                ]
              }
            ],
            "useCases": [
              "Applying VPC Networking (Subnets, IGW & NAT) in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Launching RDS databases inside public subnets with 0.0.0.0/0 access. Fix: Put databases strictly inside private subnets."
            ],
            "bestPractices": [
              "Put databases strictly inside private subnets."
            ],
            "recap": "VPC Networking (Subnets, IGW & NAT) lets you isolate public load balancers from private backend/db subnets in AWS Cloud. Key rule to remember: Put databases strictly inside private subnets.",
            "practice": "Where should RDS databases live in a VPC?",
            "solution": "Private subnets"
          }
        ],
        "practicalTask": {
          "title": "VPC Networking (Subnets, IGW & NAT) Practice",
          "goal": "Experiment with VPC Networking (Subnets, IGW & NAT) in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how VPC Networking (Subnets, IGW & NAT) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Public Subnet (ALB) -> Private Subnet (App + RDS)');",
          "expected": "Public Subnet (ALB) -> Private Subnet (App + RDS)"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (VPC Networking (Subnets, IGW & NAT)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Put databases strictly inside private subnets.",
              "Launching RDS databases inside public subnets with 0.0.0.0/0 access.",
              "Skip testing edge cases and assume defaults handle VPC Networking (Subnets, IGW & NAT)",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Put databases strictly inside private subnets."
          }
        ]
      },
      {
        "title": "7. Security Groups vs NACLs",
        "summary": "Filter traffic cleanly using stateful Security Groups.",
        "lessons": [
          {
            "title": "Security Groups vs NACLs",
            "overview": "Filter traffic cleanly using stateful Security Groups.",
            "why": "Security Groups vs NACLs is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Instead of IP ranges, App SG allows port 8000 strictly from ALB SG!",
            "steps": [
              "Start with the core goal: Filter traffic cleanly using stateful Security Groups.",
              "Study the standard syntax pattern (`// Security Group: Stateful (allows return traffic automatically), Allow-only rules`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Reference ALB Security Group ID as source on App/DB SG!`).",
              "Avoid common pitfalls (Opening port 22 SSH to 0.0.0.0/0 instead of Session Manager or bastion), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Security Group: Stateful (allows return traffic automatically), Allow-only rules",
            "examples": [
              {
                "title": "Security Groups vs NACLs — Simple Example",
                "lang": "AWS Cloud",
                "code": "// Security Group: Stateful (allows return traffic automatically), Allow-only rules\nconsole.log('Reference ALB Security Group ID as source on App/DB SG!');",
                "output": "Reference ALB Security Group ID as source on App/DB SG!",
                "lineByLine": [
                  "Line 1 (Comment): Security Group: Stateful (allows return traffic automatically), Allow-only rules",
                  "Line 2 (`console.log('Reference ALB Security Group ID as source on App/DB SG!');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Instead of IP ranges, App SG allows port 8000 strictly from ALB SG!"
                ]
              }
            ],
            "useCases": [
              "Applying Security Groups vs NACLs in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Opening port 22 SSH to 0.0.0.0/0 instead of Session Manager or bastion."
            ],
            "bestPractices": [
              "Use AWS Systems Manager Session Manager to access EC2 without opening SSH port 22 at all."
            ],
            "recap": "Security Groups vs NACLs lets you filter traffic cleanly using stateful security groups in AWS Cloud. Key rule to remember: Use AWS Systems Manager Session Manager to access EC2 without opening SSH port 22 at all.",
            "practice": "Key difference between Security Groups and NACLs?",
            "solution": "Security Groups are stateful (allow-only); NACLs are stateless (allow + deny)."
          }
        ],
        "practicalTask": {
          "title": "Security Groups vs NACLs Practice",
          "goal": "Experiment with Security Groups vs NACLs in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how Security Groups vs NACLs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Security Group: Stateful (allows return traffic automatically), Allow-only rules\nconsole.log('Reference ALB Security Group ID as source on App/DB SG!');",
          "expected": "Reference ALB Security Group ID as source on App/DB SG!"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (Security Groups vs NACLs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use AWS Systems Manager Session Manager to access EC2 without opening SSH port 22 at all.",
              "Opening port 22 SSH to 0.0.0.0/0 instead of Session Manager or bastion.",
              "Skip testing edge cases and assume defaults handle Security Groups vs NACLs",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use AWS Systems Manager Session Manager to access EC2 without opening SSH port 22 at all."
          }
        ]
      },
      {
        "title": "8. Amazon EC2 & Auto Scaling",
        "summary": "Run Linux virtual servers and scale horizontally behind an ALB.",
        "lessons": [
          {
            "title": "Amazon EC2 & Auto Scaling",
            "overview": "Run Linux virtual servers and scale horizontally behind an ALB.",
            "why": "Amazon EC2 & Auto Scaling is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Auto Scaling replaces unhealthy instances automatically across AZs.",
            "steps": [
              "Start with the core goal: Run Linux virtual servers and scale horizontally behind an ALB.",
              "Study the standard syntax pattern (`console.log('ALB -> Auto Scaling Group (2+ AZs) -> EC2');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`ALB -> Auto Scaling Group (2+ AZs) -> EC2`).",
              "Avoid common pitfalls (Running a single pet EC2 instance manually configured via SSH), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('ALB -> Auto Scaling Group (2+ AZs) -> EC2');",
            "examples": [
              {
                "title": "Amazon EC2 & Auto Scaling — Simple Example",
                "lang": "AWS Cloud",
                "code": "console.log('ALB -> Auto Scaling Group (2+ AZs) -> EC2');",
                "output": "ALB -> Auto Scaling Group (2+ AZs) -> EC2",
                "lineByLine": [
                  "Line 1 (`console.log('ALB -> Auto Scaling Group (2+ AZs) -> EC2');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Auto Scaling replaces unhealthy instances automatically across AZs."
                ]
              }
            ],
            "useCases": [
              "Applying Amazon EC2 & Auto Scaling in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Running a single pet EC2 instance manually configured via SSH. Fix: Use Launch Templates + User Data / AMIs for reproducible instances."
            ],
            "bestPractices": [
              "Use Launch Templates + User Data / AMIs for reproducible instances."
            ],
            "recap": "Amazon EC2 & Auto Scaling lets you run linux virtual servers and scale horizontally behind an alb in AWS Cloud. Key rule to remember: Use Launch Templates + User Data / AMIs for reproducible instances.",
            "practice": "Service distributing HTTP traffic across EC2 instances?",
            "solution": "Application Load Balancer (ALB)"
          }
        ],
        "practicalTask": {
          "title": "Amazon EC2 & Auto Scaling Practice",
          "goal": "Experiment with Amazon EC2 & Auto Scaling in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how Amazon EC2 & Auto Scaling behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('ALB -> Auto Scaling Group (2+ AZs) -> EC2');",
          "expected": "ALB -> Auto Scaling Group (2+ AZs) -> EC2"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (Amazon EC2 & Auto Scaling), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Launch Templates + User Data / AMIs for reproducible instances.",
              "Running a single pet EC2 instance manually configured via SSH.",
              "Skip testing edge cases and assume defaults handle Amazon EC2 & Auto Scaling",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Launch Templates + User Data / AMIs for reproducible instances."
          }
        ]
      },
      {
        "title": "9. Serverless Compute (AWS Lambda)",
        "summary": "Run event-driven Python/Node functions paying only per millisecond.",
        "lessons": [
          {
            "title": "Serverless Compute (AWS Lambda)",
            "overview": "Run event-driven Python/Node functions paying only per millisecond.",
            "why": "Serverless Compute (AWS Lambda) is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Great for APIs, image resizing, webhooks, and cron jobs.",
            "steps": [
              "Start with the core goal: Run event-driven Python/Node functions paying only per millisecond.",
              "Study the standard syntax pattern (`export const handler = async (event) => ({`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns HTTP 200 JSON through API Gateway with zero idle server cost.`).",
              "Avoid common pitfalls (Putting secrets directly in code instead of SSM Parameter Store / Secrets Manager), then try the Practice Exercise below before moving on."
            ],
            "syntax": "export const handler = async (event) => ({",
            "examples": [
              {
                "title": "Serverless Compute (AWS Lambda) — Simple Example",
                "lang": "AWS Cloud",
                "code": "export const handler = async (event) => ({\n  statusCode: 200,\n  body: JSON.stringify({ ok: true })\n});",
                "output": "Returns HTTP 200 JSON through API Gateway with zero idle server cost.",
                "lineByLine": [
                  "Line 1 (`export const handler = async (event) => ({`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`statusCode: 200,`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`body: JSON.stringify({ ok: true })`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`});`): Executes a core AWS Cloud step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Great for APIs, image resizing, webhooks, and cron jobs."
                ]
              }
            ],
            "useCases": [
              "Applying Serverless Compute (AWS Lambda) in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Putting secrets directly in code instead of SSM Parameter Store / Secrets Manager."
            ],
            "bestPractices": [
              "Keep Lambda deployment packages lean for fast cold starts."
            ],
            "recap": "Serverless Compute (AWS Lambda) lets you run event-driven python/node functions paying only per millisecond in AWS Cloud. Key rule to remember: Keep Lambda deployment packages lean for fast cold starts.",
            "practice": "Event source exposing Lambda over HTTPS?",
            "solution": "API Gateway / Lambda Function URL"
          }
        ],
        "practicalTask": {
          "title": "Serverless Compute (AWS Lambda) Practice",
          "goal": "Experiment with Serverless Compute (AWS Lambda) in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how Serverless Compute (AWS Lambda) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "export const handler = async (event) => ({\n  statusCode: 200,\n  body: JSON.stringify({ ok: true })\n});",
          "expected": "Returns HTTP 200 JSON through API Gateway with zero idle server cost."
        },
        "quiz": [
          {
            "q": "In AWS Cloud (Serverless Compute (AWS Lambda)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep Lambda deployment packages lean for fast cold starts.",
              "Putting secrets directly in code instead of SSM Parameter Store / Secrets Manager.",
              "Skip testing edge cases and assume defaults handle Serverless Compute (AWS Lambda)",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep Lambda deployment packages lean for fast cold starts."
          }
        ]
      },
      {
        "title": "10. API Gateway & DynamoDB Serverless Stack",
        "summary": "Build ultra-fast single-digit-ms NoSQL serverless APIs.",
        "lessons": [
          {
            "title": "API Gateway & DynamoDB Serverless Stack",
            "overview": "Build ultra-fast single-digit-ms NoSQL serverless APIs.",
            "why": "API Gateway & DynamoDB Serverless Stack is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Scales from 0 to millions of requests without managing server clusters.",
            "steps": [
              "Start with the core goal: Build ultra-fast single-digit-ms NoSQL serverless APIs.",
              "Study the standard syntax pattern (`// DynamoDB: Partition Key (PK) + Sort Key (SK) for O(1) lookups`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Pay-per-request On-Demand billing fits spiky student/startup apps`).",
              "Avoid common pitfalls (Using expensive DynamoDB Scan operations across huge tables instead of Query), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// DynamoDB: Partition Key (PK) + Sort Key (SK) for O(1) lookups",
            "examples": [
              {
                "title": "API Gateway & DynamoDB Serverless Stack — Simple Example",
                "lang": "AWS Cloud",
                "code": "// DynamoDB: Partition Key (PK) + Sort Key (SK) for O(1) lookups\nconsole.log('Pay-per-request On-Demand billing fits spiky student/startup apps');",
                "output": "Pay-per-request On-Demand billing fits spiky student/startup apps",
                "lineByLine": [
                  "Line 1 (Comment): DynamoDB: Partition Key (PK) + Sort Key (SK) for O(1) lookups",
                  "Line 2 (`console.log('Pay-per-request On-Demand billing fits spiky student/startup apps');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Scales from 0 to millions of requests without managing server clusters."
                ]
              }
            ],
            "useCases": [
              "Applying API Gateway & DynamoDB Serverless Stack in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Using expensive DynamoDB Scan operations across huge tables instead of Query."
            ],
            "bestPractices": [
              "Design Partition/Sort keys around exact access patterns."
            ],
            "recap": "API Gateway & DynamoDB Serverless Stack lets you build ultra-fast single-digit-ms nosql serverless apis in AWS Cloud. Key rule to remember: Design Partition/Sort keys around exact access patterns.",
            "practice": "Difference between DynamoDB Query and Scan?",
            "solution": "Query targets specific Partition Key efficiently; Scan reads every item in the table."
          }
        ],
        "practicalTask": {
          "title": "API Gateway & DynamoDB Serverless Stack Practice",
          "goal": "Experiment with API Gateway & DynamoDB Serverless Stack in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how API Gateway & DynamoDB Serverless Stack behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// DynamoDB: Partition Key (PK) + Sort Key (SK) for O(1) lookups\nconsole.log('Pay-per-request On-Demand billing fits spiky student/startup apps');",
          "expected": "Pay-per-request On-Demand billing fits spiky student/startup apps"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (API Gateway & DynamoDB Serverless Stack), which practice should you follow to avoid common mistakes?",
            "options": [
              "Design Partition/Sort keys around exact access patterns.",
              "Using expensive DynamoDB Scan operations across huge tables instead of Query.",
              "Skip testing edge cases and assume defaults handle API Gateway & DynamoDB Serverless Stack",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Design Partition/Sort keys around exact access patterns."
          }
        ]
      },
      {
        "title": "11. Managed Relational Databases (Amazon RDS)",
        "summary": "Run PostgreSQL/MySQL with automated backups and Multi-AZ failover.",
        "lessons": [
          {
            "title": "Managed Relational Databases (Amazon RDS)",
            "overview": "Run PostgreSQL/MySQL with automated backups and Multi-AZ failover.",
            "why": "Managed Relational Databases (Amazon RDS) is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: AWS handles OS patching, point-in-time recovery, and standby failover.",
            "steps": [
              "Start with the core goal: Run PostgreSQL/MySQL with automated backups and Multi-AZ failover.",
              "Study the standard syntax pattern (`console.log('Enable automated backups + Multi-AZ + private subnet for RDS');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Enable automated backups + Multi-AZ + private subnet for RDS`).",
              "Avoid common pitfalls (Turning off automated backups or skipping encryption at rest), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Enable automated backups + Multi-AZ + private subnet for RDS');",
            "examples": [
              {
                "title": "Managed Relational Databases (Amazon RDS) — Simple Example",
                "lang": "AWS Cloud",
                "code": "console.log('Enable automated backups + Multi-AZ + private subnet for RDS');",
                "output": "Enable automated backups + Multi-AZ + private subnet for RDS",
                "lineByLine": [
                  "Line 1 (`console.log('Enable automated backups + Multi-AZ + private subnet for RDS');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: AWS handles OS patching, point-in-time recovery, and standby failover."
                ]
              }
            ],
            "useCases": [
              "Applying Managed Relational Databases (Amazon RDS) in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Turning off automated backups or skipping encryption at rest. Fix: Use RDS Proxy for serverless Lambda functions connecting to Postgres."
            ],
            "bestPractices": [
              "Use RDS Proxy for serverless Lambda functions connecting to Postgres."
            ],
            "recap": "Managed Relational Databases (Amazon RDS) lets you run postgresql/mysql with automated backups and multi-az failover in AWS Cloud. Key rule to remember: Use RDS Proxy for serverless Lambda functions connecting to Postgres.",
            "practice": "Feature providing automatic standby failover in RDS?",
            "solution": "Multi-AZ deployment"
          }
        ],
        "practicalTask": {
          "title": "Managed Relational Databases (Amazon RDS) Practice",
          "goal": "Experiment with Managed Relational Databases (Amazon RDS) in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how Managed Relational Databases (Amazon RDS) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Enable automated backups + Multi-AZ + private subnet for RDS');",
          "expected": "Enable automated backups + Multi-AZ + private subnet for RDS"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (Managed Relational Databases (Amazon RDS)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use RDS Proxy for serverless Lambda functions connecting to Postgres.",
              "Turning off automated backups or skipping encryption at rest.",
              "Skip testing edge cases and assume defaults handle Managed Relational Databases (Amazon RDS)",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use RDS Proxy for serverless Lambda functions connecting to Postgres."
          }
        ]
      },
      {
        "title": "12. Containers on AWS (ECS Fargate & ECR)",
        "summary": "Run Docker containers without managing underlying EC2 servers.",
        "lessons": [
          {
            "title": "Containers on AWS (ECS Fargate & ECR)",
            "overview": "Run Docker containers without managing underlying EC2 servers.",
            "why": "Containers on AWS (ECS Fargate & ECR) is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Fargate eliminates EC2 OS patching while running standard Docker containers.",
            "steps": [
              "Start with the core goal: Run Docker containers without managing underlying EC2 servers.",
              "Study the standard syntax pattern (`console.log('Push image to ECR -> Run Tasks on serverless ECS Fargate');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Push image to ECR -> Run Tasks on serverless ECS Fargate`).",
              "Avoid common pitfalls (Spinning up complex EKS clusters when simple ECS Fargate fits cleanly), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Push image to ECR -> Run Tasks on serverless ECS Fargate');",
            "examples": [
              {
                "title": "Containers on AWS (ECS Fargate & ECR) — Simple Example",
                "lang": "AWS Cloud",
                "code": "console.log('Push image to ECR -> Run Tasks on serverless ECS Fargate');",
                "output": "Push image to ECR -> Run Tasks on serverless ECS Fargate",
                "lineByLine": [
                  "Line 1 (`console.log('Push image to ECR -> Run Tasks on serverless ECS Fargate');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Fargate eliminates EC2 OS patching while running standard Docker containers."
                ]
              }
            ],
            "useCases": [
              "Applying Containers on AWS (ECS Fargate & ECR) in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Spinning up complex EKS clusters when simple ECS Fargate fits cleanly. Fix: Scan ECR images automatically on push for vulnerabilities."
            ],
            "bestPractices": [
              "Scan ECR images automatically on push for vulnerabilities."
            ],
            "recap": "Containers on AWS (ECS Fargate & ECR) lets you run docker containers without managing underlying ec2 servers in AWS Cloud. Key rule to remember: Scan ECR images automatically on push for vulnerabilities.",
            "practice": "Private AWS Docker image registry service?",
            "solution": "Amazon ECR"
          }
        ],
        "practicalTask": {
          "title": "Containers on AWS (ECS Fargate & ECR) Practice",
          "goal": "Experiment with Containers on AWS (ECS Fargate & ECR) in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how Containers on AWS (ECS Fargate & ECR) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Push image to ECR -> Run Tasks on serverless ECS Fargate');",
          "expected": "Push image to ECR -> Run Tasks on serverless ECS Fargate"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (Containers on AWS (ECS Fargate & ECR)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Scan ECR images automatically on push for vulnerabilities.",
              "Spinning up complex EKS clusters when simple ECS Fargate fits cleanly.",
              "Skip testing edge cases and assume defaults handle Containers on AWS (ECS Fargate & ECR)",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Scan ECR images automatically on push for vulnerabilities."
          }
        ]
      },
      {
        "title": "13. Queues & Event-Driven Decoupling (SQS & SNS)",
        "summary": "Buffer traffic spikes and process slow work asynchronously.",
        "lessons": [
          {
            "title": "Queues & Event-Driven Decoupling (SQS & SNS)",
            "overview": "Buffer traffic spikes and process slow work asynchronously.",
            "why": "Queues & Event-Driven Decoupling (SQS & SNS) is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: If email/PDF workers go down briefly, SQS holds messages safely without losing orders.",
            "steps": [
              "Start with the core goal: Buffer traffic spikes and process slow work asynchronously.",
              "Study the standard syntax pattern (`console.log('API -> SQS Queue -> Worker Lambda/ECS');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`API -> SQS Queue -> Worker Lambda/ECS`).",
              "Avoid common pitfalls (Calling slow external webhooks synchronously inside user checkout requests), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('API -> SQS Queue -> Worker Lambda/ECS');",
            "examples": [
              {
                "title": "Queues & Event-Driven Decoupling (SQS & SNS) — Simple Example",
                "lang": "AWS Cloud",
                "code": "console.log('API -> SQS Queue -> Worker Lambda/ECS');",
                "output": "API -> SQS Queue -> Worker Lambda/ECS",
                "lineByLine": [
                  "Line 1 (`console.log('API -> SQS Queue -> Worker Lambda/ECS');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: If email/PDF workers go down briefly, SQS holds messages safely without losing orders."
                ]
              }
            ],
            "useCases": [
              "Applying Queues & Event-Driven Decoupling (SQS & SNS) in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Calling slow external webhooks synchronously inside user checkout requests. Fix: Configure a Dead-Letter Queue (DLQ) for failed messages."
            ],
            "bestPractices": [
              "Configure a Dead-Letter Queue (DLQ) for failed messages."
            ],
            "recap": "Queues & Event-Driven Decoupling (SQS & SNS) lets you buffer traffic spikes and process slow work asynchronously in AWS Cloud. Key rule to remember: Configure a Dead-Letter Queue (DLQ) for failed messages.",
            "practice": "SQS vs SNS?",
            "solution": "SQS is a pull-based message queue; SNS is push-based pub/sub fan-out."
          }
        ],
        "practicalTask": {
          "title": "Queues & Event-Driven Decoupling (SQS & SNS) Practice",
          "goal": "Experiment with Queues & Event-Driven Decoupling (SQS & SNS) in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how Queues & Event-Driven Decoupling (SQS & SNS) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('API -> SQS Queue -> Worker Lambda/ECS');",
          "expected": "API -> SQS Queue -> Worker Lambda/ECS"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (Queues & Event-Driven Decoupling (SQS & SNS)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Configure a Dead-Letter Queue (DLQ) for failed messages.",
              "Calling slow external webhooks synchronously inside user checkout requests.",
              "Skip testing edge cases and assume defaults handle Queues & Event-Driven Decoupling (SQS & SNS)",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Configure a Dead-Letter Queue (DLQ) for failed messages."
          }
        ]
      },
      {
        "title": "14. Observability: CloudWatch Logs, Metrics & Alarms",
        "summary": "Monitor latency, 5xx errors, and set proactive alerts.",
        "lessons": [
          {
            "title": "Observability: CloudWatch Logs, Metrics & Alarms",
            "overview": "Monitor latency, 5xx errors, and set proactive alerts.",
            "why": "Observability: CloudWatch Logs, Metrics & Alarms is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: CloudWatch Alarms notify you via SNS before users complain.",
            "steps": [
              "Start with the core goal: Monitor latency, 5xx errors, and set proactive alerts.",
              "Study the standard syntax pattern (`console.log('Structured JSON logs in CloudWatch enable fast Logs Insights queries');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Structured JSON logs in CloudWatch enable fast Logs Insights queries`).",
              "Avoid common pitfalls (Setting no log retention policy (logs pile up forever costing storage!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Structured JSON logs in CloudWatch enable fast Logs Insights queries');",
            "examples": [
              {
                "title": "Observability: CloudWatch Logs, Metrics & Alarms — Simple Example",
                "lang": "AWS Cloud",
                "code": "console.log('Structured JSON logs in CloudWatch enable fast Logs Insights queries');",
                "output": "Structured JSON logs in CloudWatch enable fast Logs Insights queries",
                "lineByLine": [
                  "Line 1 (`console.log('Structured JSON logs in CloudWatch enable fast Logs Insights queries');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: CloudWatch Alarms notify you via SNS before users complain."
                ]
              }
            ],
            "useCases": [
              "Applying Observability: CloudWatch Logs, Metrics & Alarms in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Setting no log retention policy (logs pile up forever costing storage!). Fix: Set 14–30 day log retention on dev CloudWatch Log Groups."
            ],
            "bestPractices": [
              "Set 14–30 day log retention on dev CloudWatch Log Groups."
            ],
            "recap": "Observability: CloudWatch Logs, Metrics & Alarms lets you monitor latency, 5xx errors, and set proactive alerts in AWS Cloud. Key rule to remember: Set 14–30 day log retention on dev CloudWatch Log Groups.",
            "practice": "Service analyzing CloudWatch logs with SQL-like queries?",
            "solution": "CloudWatch Logs Insights"
          }
        ],
        "practicalTask": {
          "title": "Observability: CloudWatch Logs, Metrics & Alarms Practice",
          "goal": "Experiment with Observability: CloudWatch Logs, Metrics & Alarms in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how Observability: CloudWatch Logs, Metrics & Alarms behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Structured JSON logs in CloudWatch enable fast Logs Insights queries');",
          "expected": "Structured JSON logs in CloudWatch enable fast Logs Insights queries"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (Observability: CloudWatch Logs, Metrics & Alarms), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set 14–30 day log retention on dev CloudWatch Log Groups.",
              "Setting no log retention policy (logs pile up forever costing storage!).",
              "Skip testing edge cases and assume defaults handle Observability: CloudWatch Logs, Metrics & Alarms",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set 14–30 day log retention on dev CloudWatch Log Groups."
          }
        ]
      },
      {
        "title": "15. Infrastructure as Code & Well-Architected",
        "summary": "Deploy repeatable AWS stacks via Terraform/CDK/SAM, never manual clicks.",
        "lessons": [
          {
            "title": "Infrastructure as Code & Well-Architected",
            "overview": "Deploy repeatable AWS stacks via Terraform/CDK/SAM, never manual clicks.",
            "why": "Infrastructure as Code & Well-Architected is an essential building block in AWS Cloud. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: IaC lets you tear down dev stacks completely with 1 command to pay $0 overnight.",
            "steps": [
              "Start with the core goal: Deploy repeatable AWS stacks via Terraform/CDK/SAM, never manual clicks.",
              "Study the standard syntax pattern (`console.log('Security, Reliability, Performance, Cost, Operational Excellence, Sustainability');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Security, Reliability, Performance, Cost, Operational Excellence, Sustainability`).",
              "Avoid common pitfalls (Leaving unmonitored manual resources running after testing), then try the Practice Exercise below before moving on."
            ],
            "syntax": "console.log('Security, Reliability, Performance, Cost, Operational Excellence, Sustainability');",
            "examples": [
              {
                "title": "Infrastructure as Code & Well-Architected — Simple Example",
                "lang": "AWS Cloud",
                "code": "console.log('Security, Reliability, Performance, Cost, Operational Excellence, Sustainability');",
                "output": "Security, Reliability, Performance, Cost, Operational Excellence, Sustainability",
                "lineByLine": [
                  "Line 1 (`console.log('Security, Reliability, Performance, Cost, Operational Excellence, Sustainability');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: IaC lets you tear down dev stacks completely with 1 command to pay $0 overnight."
                ]
              }
            ],
            "useCases": [
              "Applying Infrastructure as Code & Well-Architected in day-to-day AWS Cloud development",
              "Provisioning reproducible cloud infrastructure safely using declarative config and least-privilege IAM",
              "Deploying scalable web apps, storage buckets, and serverless handlers with cost-aware defaults"
            ],
            "commonErrors": [
              "Leaving unmonitored manual resources running after testing. Fix: Tag every resource with Project and Environment for cost tracking."
            ],
            "bestPractices": [
              "Tag every resource with Project and Environment for cost tracking."
            ],
            "recap": "Infrastructure as Code & Well-Architected lets you deploy repeatable aws stacks via terraform/cdk/sam, never manual clicks in AWS Cloud. Key rule to remember: Tag every resource with Project and Environment for cost tracking.",
            "practice": "Tooling natively generating AWS CloudFormation from TypeScript/Python?",
            "solution": "AWS CDK (or SAM / Terraform)"
          }
        ],
        "practicalTask": {
          "title": "Infrastructure as Code & Well-Architected Practice",
          "goal": "Experiment with Infrastructure as Code & Well-Architected in AWS Cloud.",
          "steps": [
            "Read the lesson overview and trace how Infrastructure as Code & Well-Architected behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "console.log('Security, Reliability, Performance, Cost, Operational Excellence, Sustainability');",
          "expected": "Security, Reliability, Performance, Cost, Operational Excellence, Sustainability"
        },
        "quiz": [
          {
            "q": "In AWS Cloud (Infrastructure as Code & Well-Architected), which practice should you follow to avoid common mistakes?",
            "options": [
              "Tag every resource with Project and Environment for cost tracking.",
              "Leaving unmonitored manual resources running after testing.",
              "Skip testing edge cases and assume defaults handle Infrastructure as Code & Well-Architected",
              "Copy code blindly without checking AWS Cloud output or types"
            ],
            "answer": 0,
            "explain": "Correct! Tag every resource with Project and Environment for cost tracking."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Serverless Contact API Architecture",
        "difficulty": "Intermediate",
        "description": "Design an API Gateway + AWS Lambda (Python/Node) + DynamoDB serverless endpoint using SAM or Terraform.",
        "skills": [
          "AWS Lambda",
          "API Gateway",
          "IAM Least Privilege"
        ],
        "requirements": [
          "Least-privilege DynamoDB PutItem IAM policy.",
          "Input validation in handler."
        ],
        "setup": "AWS SAM CLI or LocalStack for free local simulation.",
        "plan": [
          "Write Lambda handler.",
          "Define minimal IAM policy.",
          "Test locally with sam local invoke."
        ],
        "starterCode": "def lambda_handler(event, context): return {'statusCode': 200, 'body': 'OK'}",
        "explanation": "Lambda scales to zero when idle, keeping student projects within free tier.",
        "expectedResult": "Serverless cloud API blueprint.",
        "extensions": [
          "Add CloudWatch latency alarm."
        ]
      }
    ]
  },
  "git-github": {
    "id": "git-github",
    "title": "Git & GitHub",
    "category": "DevOps",
    "difficulty": "Beginner",
    "intro": "Git tracks every change in your source code locally; GitHub enables team collaboration with branches, pull requests, code reviews, and GitHub Pages hosting.",
    "prerequisites": [
      "None"
    ],
    "outcomes": [
      "Master init, status, add, commit, branch, switch, and merge",
      "Collaborate cleanly using Pull Requests and .gitignore",
      "Deploy static projects live on GitHub Pages"
    ],
    "modules": [
      {
        "title": "1. What is Git & Local Initialization",
        "summary": "Track every file snapshot cleanly in .git history.",
        "lessons": [
          {
            "title": "What is Git & Local Initialization",
            "overview": "Track every file snapshot cleanly in .git history.",
            "why": "What is Git & Local Initialization is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Git lets you inspect history, experiment on branches, and recover mistakes.",
            "steps": [
              "Start with the core goal: Track every file snapshot cleanly in .git history.",
              "Study the standard syntax pattern (`git init`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Initializes local repository with author identity configured.`).",
              "Avoid common pitfalls (Initializing git inside your whole User/Desktop folder by mistake), then try the Practice Exercise below before moving on."
            ],
            "syntax": "git init",
            "examples": [
              {
                "title": "What is Git & Local Initialization — Simple Example",
                "lang": "Git & GitHub",
                "code": "git init\ngit config --global user.name \"Asha\"\ngit config --global user.email \"asha@example.com\"",
                "output": "Initializes local repository with author identity configured.",
                "lineByLine": [
                  "Line 1 (`git init`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`git config --global user.name \"Asha\"`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`git config --global user.email \"asha@example.com\"`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Git lets you inspect history, experiment on branches, and recover mistakes."
                ]
              }
            ],
            "useCases": [
              "Applying What is Git & Local Initialization in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Initializing git inside your whole User/Desktop folder by mistake. Fix: Check `git status` before running adds/commits."
            ],
            "bestPractices": [
              "Check `git status` before running adds/commits."
            ],
            "recap": "What is Git & Local Initialization lets you track every file snapshot cleanly in .git history in Git & GitHub. Key rule to remember: Check `git status` before running adds/commits.",
            "practice": "Command checking current modified and untracked files?",
            "solution": "git status"
          }
        ],
        "practicalTask": {
          "title": "What is Git & Local Initialization Practice",
          "goal": "Experiment with What is Git & Local Initialization in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how What is Git & Local Initialization behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git init\ngit config --global user.name \"Asha\"\ngit config --global user.email \"asha@example.com\"",
          "expected": "Initializes local repository with author identity configured."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (What is Git & Local Initialization), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check `git status` before running adds/commits.",
              "Initializing git inside your whole User/Desktop folder by mistake.",
              "Skip testing edge cases and assume defaults handle What is Git & Local Initialization",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check `git status` before running adds/commits."
          }
        ]
      },
      {
        "title": "2. Working Tree, Staging Area & Commits",
        "summary": "Understand the 3-stage Git flow: edit -> git add -> git commit.",
        "lessons": [
          {
            "title": "Working Tree, Staging Area & Commits",
            "overview": "Understand the 3-stage Git flow: edit -> git add -> git commit.",
            "why": "Working Tree, Staging Area & Commits is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Staging lets you commit related changes together while holding back unrelated edits.",
            "steps": [
              "Start with the core goal: Understand the 3-stage Git flow: edit -> git add -> git commit.",
              "Study the standard syntax pattern (`git add index.html`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Creates a clean atomic commit snapshot.`).",
              "Avoid common pitfalls (Running `git add . && git commit -m 'fix'` dumping 20 unrelated files and secrets), then try the Practice Exercise below before moving on."
            ],
            "syntax": "git add index.html",
            "examples": [
              {
                "title": "Working Tree, Staging Area & Commits — Simple Example",
                "lang": "Git & GitHub",
                "code": "git add index.html\ngit commit -m \"Add responsive hero section\"",
                "output": "Creates a clean atomic commit snapshot.",
                "lineByLine": [
                  "Line 1 (`git add index.html`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`git commit -m \"Add responsive hero section\"`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Staging lets you commit related changes together while holding back unrelated edits."
                ]
              }
            ],
            "useCases": [
              "Applying Working Tree, Staging Area & Commits in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Running `git add . && git commit -m 'fix'` dumping 20 unrelated files and secrets. Fix: Review staged diff with `git diff --staged` before committing."
            ],
            "bestPractices": [
              "Review staged diff with `git diff --staged` before committing."
            ],
            "recap": "Working Tree, Staging Area & Commits lets you understand the 3-stage git flow: edit -> git add -> git commit in Git & GitHub. Key rule to remember: Review staged diff with `git diff --staged` before committing.",
            "practice": "Command showing exact changes already staged for commit?",
            "solution": "git diff --staged"
          }
        ],
        "practicalTask": {
          "title": "Working Tree, Staging Area & Commits Practice",
          "goal": "Experiment with Working Tree, Staging Area & Commits in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Working Tree, Staging Area & Commits behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git add index.html\ngit commit -m \"Add responsive hero section\"",
          "expected": "Creates a clean atomic commit snapshot."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Working Tree, Staging Area & Commits), which practice should you follow to avoid common mistakes?",
            "options": [
              "Review staged diff with `git diff --staged` before committing.",
              "Running `git add . && git commit -m 'fix'` dumping 20 unrelated files and secrets.",
              "Skip testing edge cases and assume defaults handle Working Tree, Staging Area & Commits",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Review staged diff with `git diff --staged` before committing."
          }
        ]
      },
      {
        "title": "3. .gitignore & Protecting Secrets",
        "summary": "Keep node_modules, .env, venv/, and OS junk out of Git forever.",
        "lessons": [
          {
            "title": ".gitignore & Protecting Secrets",
            "overview": "Keep node_modules, .env, venv/, and OS junk out of Git forever.",
            "why": ".gitignore & Protecting Secrets is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Committing .env once puts secrets in git history even if deleted later!",
            "steps": [
              "Start with the core goal: Keep node_modules, .env, venv/, and OS junk out of Git forever.",
              "Study the standard syntax pattern (`# .gitignore`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Prevents sensitive or generated files from ever entering commits.`).",
              "Avoid common pitfalls (Creating .gitignore AFTER committing node_modules/ (must also run `git rm -r --cached node_modules`)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# .gitignore",
            "examples": [
              {
                "title": ".gitignore & Protecting Secrets — Simple Example",
                "lang": "Git & GitHub",
                "code": "# .gitignore\nnode_modules/\n.env\nvenv/\n.DS_Store",
                "output": "Prevents sensitive or generated files from ever entering commits.",
                "lineByLine": [
                  "Line 1 (Comment): .gitignore",
                  "Line 2 (`node_modules/`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`.env`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`venv/`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`.DS_Store`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Committing .env once puts secrets in git history even if deleted later!"
                ]
              }
            ],
            "useCases": [
              "Applying .gitignore & Protecting Secrets in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Creating .gitignore AFTER committing node_modules/ (must also run `git rm -r --cached node_modules`). Fix: Always create .gitignore before your very first commit."
            ],
            "bestPractices": [
              "Always create .gitignore before your very first commit."
            ],
            "recap": ".gitignore & Protecting Secrets lets you keep node_modules, .env, venv/, and os junk out of git forever in Git & GitHub. Key rule to remember: Always create .gitignore before your very first commit.",
            "practice": "Command untrack a file already committed without deleting it locally?",
            "solution": "git rm --cached <file>"
          }
        ],
        "practicalTask": {
          "title": ".gitignore & Protecting Secrets Practice",
          "goal": "Experiment with .gitignore & Protecting Secrets in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how .gitignore & Protecting Secrets behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# .gitignore\nnode_modules/\n.env\nvenv/\n.DS_Store",
          "expected": "Prevents sensitive or generated files from ever entering commits."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (.gitignore & Protecting Secrets), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always create .gitignore before your very first commit.",
              "Creating .gitignore AFTER committing node_modules/ (must also run `git rm -r --cached node_modules`).",
              "Skip testing edge cases and assume defaults handle .gitignore & Protecting Secrets",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always create .gitignore before your very first commit."
          }
        ]
      },
      {
        "title": "4. Inspecting History (git log & git show)",
        "summary": "Search commits cleanly with --oneline --graph.",
        "lessons": [
          {
            "title": "Inspecting History (git log & git show)",
            "overview": "Search commits cleanly with --oneline --graph.",
            "why": "Inspecting History (git log & git show) is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Helps pinpoint exactly when a bug or feature landed.",
            "steps": [
              "Start with the core goal: Search commits cleanly with --oneline --graph.",
              "Study the standard syntax pattern (`git log -n 5 --oneline --graph --decorate`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shows concise commit graph, branches, and messages.`).",
              "Avoid common pitfalls (Writing vague commit messages like 'update', 'asdf', or 'final2'), then try the Practice Exercise below before moving on."
            ],
            "syntax": "git log -n 5 --oneline --graph --decorate",
            "examples": [
              {
                "title": "Inspecting History (git log & git show) — Simple Example",
                "lang": "Git & GitHub",
                "code": "git log -n 5 --oneline --graph --decorate",
                "output": "Shows concise commit graph, branches, and messages.",
                "lineByLine": [
                  "Line 1 (`git log -n 5 --oneline --graph --decorate`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Helps pinpoint exactly when a bug or feature landed."
                ]
              }
            ],
            "useCases": [
              "Applying Inspecting History (git log & git show) in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Writing vague commit messages like 'update', 'asdf', or 'final2'. Fix: Write imperative commit titles like 'Fix mobile navbar overflow'."
            ],
            "bestPractices": [
              "Write imperative commit titles like 'Fix mobile navbar overflow'."
            ],
            "recap": "Inspecting History (git log & git show) lets you search commits cleanly with --oneline --graph in Git & GitHub. Key rule to remember: Write imperative commit titles like 'Fix mobile navbar overflow'.",
            "practice": "Flag showing concise 1-line-per-commit history?",
            "solution": "--oneline"
          }
        ],
        "practicalTask": {
          "title": "Inspecting History (git log & git show) Practice",
          "goal": "Experiment with Inspecting History (git log & git show) in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Inspecting History (git log & git show) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git log -n 5 --oneline --graph --decorate",
          "expected": "Shows concise commit graph, branches, and messages."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Inspecting History (git log & git show)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Write imperative commit titles like 'Fix mobile navbar overflow'.",
              "Writing vague commit messages like 'update', 'asdf', or 'final2'.",
              "Skip testing edge cases and assume defaults handle Inspecting History (git log & git show)",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Write imperative commit titles like 'Fix mobile navbar overflow'."
          }
        ]
      },
      {
        "title": "5. Branching & Switching Safely",
        "summary": "Develop features cleanly on branches using git switch.",
        "lessons": [
          {
            "title": "Daily Git Workflow & Branching",
            "overview": "Git snapshots changes in commits; branches let you develop new features safely without breaking the main branch.",
            "why": "Every engineering team uses Git branches and Pull Requests to review code before merging.",
            "steps": [
              "Create a .gitignore BEFORE first commit (exclude node_modules, .env, venv).",
              "Create feature branches: git switch -c feat/login.",
              "Stage, commit with clear message, push, and open a Pull Request."
            ],
            "syntax": "git switch -c feat/search\ngit add .\ngit commit -m \"Add live technology search\"\ngit push -u origin feat/search",
            "examples": [
              {
                "title": "Clean Feature Branch Workflow",
                "lang": "Bash (Git)",
                "code": "git status\ngit switch -c fix/broken-link\n# edit index.html\ngit diff\ngit add index.html\ngit commit -m \"Fix broken course link in catalog\"\ngit push -u origin fix/broken-link",
                "output": "[fix/broken-link a1b2c3d] Fix broken course link in catalog\n 1 file changed, 2 insertions(+), 2 deletions(-)",
                "lineByLine": [
                  "git diff lets you review exact changes before committing.",
                  "Clear commit messages explain WHY/WHAT changed."
                ]
              }
            ],
            "useCases": [
              "Every software team",
              "Open-source contributions",
              "Hosting portfolios via GitHub Pages"
            ],
            "commonErrors": [
              "Committing .env or API keys—even deleting them in a later commit leaves them in git history!. Fix: Pull latest main before starting a new branch; keep commits small and focused."
            ],
            "bestPractices": [
              "Pull latest main before starting a new branch; keep commits small and focused."
            ],
            "recap": "Branch -> Commit -> Push -> Pull Request keeps repositories clean and collaborative.",
            "practice": "Which command shows unstaged line-by-line changes in your working tree?",
            "solution": "git diff"
          }
        ],
        "practicalTask": {
          "title": "Branching & Switching Safely Mini-Task",
          "goal": "Practice Branching & Switching Safely in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Daily Git Workflow & Branching behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git status\ngit switch -c fix/broken-link\n# edit index.html\ngit diff\ngit add index.html\ngit commit -m \"Fix broken course link in catalog\"\ngit push -u origin fix/broken-link",
          "expected": "[fix/broken-link a1b2c3d] Fix broken course link in catalog\n 1 file changed, 2 insertions(+), 2 deletions(-)"
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Branching & Switching Safely), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pull latest main before starting a new branch; keep commits small and focused.",
              "Committing .env or API keys—even deleting them in a later commit leaves them in git history!.",
              "Skip testing edge cases and assume defaults handle Branching & Switching Safely",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pull latest main before starting a new branch; keep commits small and focused."
          }
        ]
      },
      {
        "title": "6. Merging vs Rebasing",
        "summary": "Combine branches cleanly and understand linear vs merge history.",
        "lessons": [
          {
            "title": "Merging vs Rebasing",
            "overview": "Combine branches cleanly and understand linear vs merge history.",
            "why": "Merging vs Rebasing is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Never rebase public shared branches that teammates already pulled!",
            "steps": [
              "Start with the core goal: Combine branches cleanly and understand linear vs merge history.",
              "Study the standard syntax pattern (`git switch main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Integrates feat/search commits onto main.`).",
              "Avoid common pitfalls (Rebasing main after pushing publicly and force-pushing over teammates' commits), then try the Practice Exercise below before moving on."
            ],
            "syntax": "git switch main",
            "examples": [
              {
                "title": "Merging vs Rebasing — Simple Example",
                "lang": "Git & GitHub",
                "code": "git switch main\ngit merge feat/search",
                "output": "Integrates feat/search commits onto main.",
                "lineByLine": [
                  "Line 1 (`git switch main`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`git merge feat/search`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Never rebase public shared branches that teammates already pulled!"
                ]
              }
            ],
            "useCases": [
              "Applying Merging vs Rebasing in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Rebasing main after pushing publicly and force-pushing over teammates' commits. Fix: Use `git pull --rebase` on your own local unpushed feature work if desired."
            ],
            "bestPractices": [
              "Use `git pull --rebase` on your own local unpushed feature work if desired."
            ],
            "recap": "Merging vs Rebasing lets you combine branches cleanly and understand linear vs merge history in Git & GitHub. Key rule to remember: Use `git pull --rebase` on your own local unpushed feature work if desired.",
            "practice": "Golden rule of git rebase?",
            "solution": "Never rebase shared/public branches others have pulled."
          }
        ],
        "practicalTask": {
          "title": "Merging vs Rebasing Practice",
          "goal": "Experiment with Merging vs Rebasing in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Merging vs Rebasing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git switch main\ngit merge feat/search",
          "expected": "Integrates feat/search commits onto main."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Merging vs Rebasing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use `git pull --rebase` on your own local unpushed feature work if desired.",
              "Rebasing main after pushing publicly and force-pushing over teammates' commits.",
              "Skip testing edge cases and assume defaults handle Merging vs Rebasing",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use `git pull --rebase` on your own local unpushed feature work if desired."
          }
        ]
      },
      {
        "title": "7. Resolving Merge Conflicts Calmly",
        "summary": "Understand conflict markers <<<<<<<, =======, >>>>>>>.",
        "lessons": [
          {
            "title": "Resolving Merge Conflicts Calmly",
            "overview": "Understand conflict markers <<<<<<<, =======, >>>>>>>.",
            "why": "Resolving Merge Conflicts Calmly is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Conflicts simply mean Git asks a human which of two edits to keep.",
            "steps": [
              "Start with the core goal: Understand conflict markers <<<<<<<, =======, >>>>>>>.",
              "Study the standard syntax pattern (`// 1. Open conflicted file`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Completes the merge cleanly with zero broken markers left behind.`).",
              "Avoid common pitfalls (Committing files with literal `<<<<<<< HEAD` markers still inside!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// 1. Open conflicted file",
            "examples": [
              {
                "title": "Resolving Merge Conflicts Calmly — Simple Example",
                "lang": "Git & GitHub",
                "code": "// 1. Open conflicted file\n// 2. Keep desired code and remove <<<, ===, >>> markers\n// 3. git add <file> && git commit",
                "output": "Completes the merge cleanly with zero broken markers left behind.",
                "lineByLine": [
                  "Line 1 (Comment): 1. Open conflicted file",
                  "Line 2 (Comment): 2. Keep desired code and remove <<<, ===, >>> markers",
                  "Line 3 (Comment): 3. git add <file> && git commit",
                  "Key takeaway: Conflicts simply mean Git asks a human which of two edits to keep."
                ]
              }
            ],
            "useCases": [
              "Applying Resolving Merge Conflicts Calmly in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Committing files with literal `<<<<<<< HEAD` markers still inside!. Fix: Run your tests after resolving any merge conflict."
            ],
            "bestPractices": [
              "Run your tests after resolving any merge conflict."
            ],
            "recap": "Resolving Merge Conflicts Calmly lets you understand conflict markers <<<<<<<, =======, >>>>>>> in Git & GitHub. Key rule to remember: Run your tests after resolving any merge conflict.",
            "practice": "How do you abort a messy merge mid-way?",
            "solution": "git merge --abort"
          }
        ],
        "practicalTask": {
          "title": "Resolving Merge Conflicts Calmly Practice",
          "goal": "Experiment with Resolving Merge Conflicts Calmly in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Resolving Merge Conflicts Calmly behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// 1. Open conflicted file\n// 2. Keep desired code and remove <<<, ===, >>> markers\n// 3. git add <file> && git commit",
          "expected": "Completes the merge cleanly with zero broken markers left behind."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Resolving Merge Conflicts Calmly), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run your tests after resolving any merge conflict.",
              "Committing files with literal `<<<<<<< HEAD` markers still inside!.",
              "Skip testing edge cases and assume defaults handle Resolving Merge Conflicts Calmly",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run your tests after resolving any merge conflict."
          }
        ]
      },
      {
        "title": "8. Undoing Mistakes Safely (restore, revert, reset)",
        "summary": "Undo unstaged edits with git restore and public commits with git revert.",
        "lessons": [
          {
            "title": "Undoing Mistakes Safely (restore, revert, reset)",
            "overview": "Undo unstaged edits with git restore and public commits with git revert.",
            "why": "Undoing Mistakes Safely (restore, revert, reset) is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Never run `git reset --hard` unless you are 100% sure you want uncommitted work erased forever!",
            "steps": [
              "Start with the core goal: Undo unstaged edits with git restore and public commits with git revert.",
              "Study the standard syntax pattern (`git restore file.js        # discard unstaged local edits`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`revert creates a new inverse commit without rewriting shared history.`).",
              "Avoid common pitfalls (Running `git reset --hard` blindly and losing hours of unsaved edits), then try the Practice Exercise below before moving on."
            ],
            "syntax": "git restore file.js        # discard unstaged local edits",
            "examples": [
              {
                "title": "Undoing Mistakes Safely (restore, revert, reset) — Simple Example",
                "lang": "Git & GitHub",
                "code": "git restore file.js        # discard unstaged local edits\ngit revert a1b2c3d         # safe undo on pushed branch",
                "output": "revert creates a new inverse commit without rewriting shared history.",
                "lineByLine": [
                  "Line 1 (`git restore file.js        # discard unstaged local edits`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`git revert a1b2c3d         # safe undo on pushed branch`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Never run `git reset --hard` unless you are 100% sure you want uncommitted work erased forever!"
                ]
              }
            ],
            "useCases": [
              "Applying Undoing Mistakes Safely (restore, revert, reset) in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Running `git reset --hard` blindly and losing hours of unsaved edits. Fix: Prefer `git revert` for commits already pushed to GitHub."
            ],
            "bestPractices": [
              "Prefer `git revert` for commits already pushed to GitHub."
            ],
            "recap": "Undoing Mistakes Safely (restore, revert, reset) lets you undo unstaged edits with git restore and public commits with git revert in Git & GitHub. Key rule to remember: Prefer `git revert` for commits already pushed to GitHub.",
            "practice": "Safe undo command for commits already pushed to GitHub?",
            "solution": "git revert <sha>"
          }
        ],
        "practicalTask": {
          "title": "Undoing Mistakes Safely (restore, revert, reset) Practice",
          "goal": "Experiment with Undoing Mistakes Safely (restore, revert, reset) in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Undoing Mistakes Safely (restore, revert, reset) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git restore file.js        # discard unstaged local edits\ngit revert a1b2c3d         # safe undo on pushed branch",
          "expected": "revert creates a new inverse commit without rewriting shared history."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Undoing Mistakes Safely (restore, revert, reset)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer `git revert` for commits already pushed to GitHub.",
              "Running `git reset --hard` blindly and losing hours of unsaved edits.",
              "Skip testing edge cases and assume defaults handle Undoing Mistakes Safely (restore, revert, reset)",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer `git revert` for commits already pushed to GitHub."
          }
        ]
      },
      {
        "title": "9. Stashing Temporary Work (git stash)",
        "summary": "Switch branches cleanly mid-task without committing half-done code.",
        "lessons": [
          {
            "title": "Stashing Temporary Work (git stash)",
            "overview": "Switch branches cleanly mid-task without committing half-done code.",
            "why": "Stashing Temporary Work (git stash) is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keeps commits clean without 'WIP' noise.",
            "steps": [
              "Start with the core goal: Switch branches cleanly mid-task without committing half-done code.",
              "Study the standard syntax pattern (`git stash push -m \"wip search\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Saves and restores uncommitted changes cleanly.`).",
              "Avoid common pitfalls (Forgetting you have 10 old forgotten stashes piled up), then try the Practice Exercise below before moving on."
            ],
            "syntax": "git stash push -m \"wip search\"",
            "examples": [
              {
                "title": "Stashing Temporary Work (git stash) — Simple Example",
                "lang": "Git & GitHub",
                "code": "git stash push -m \"wip search\"\n# switch branch, fix bug, switch back\ngit stash pop",
                "output": "Saves and restores uncommitted changes cleanly.",
                "lineByLine": [
                  "Line 1 (`git stash push -m \"wip search\"`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): switch branch, fix bug, switch back",
                  "Line 3 (`git stash pop`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Keeps commits clean without 'WIP' noise."
                ]
              }
            ],
            "useCases": [
              "Applying Stashing Temporary Work (git stash) in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Forgetting you have 10 old forgotten stashes piled up. Fix: Use `git stash list` to inspect saved stashes."
            ],
            "bestPractices": [
              "Use `git stash list` to inspect saved stashes."
            ],
            "recap": "Stashing Temporary Work (git stash) lets you switch branches cleanly mid-task without committing half-done code in Git & GitHub. Key rule to remember: Use `git stash list` to inspect saved stashes.",
            "practice": "Restore and remove the most recent stash?",
            "solution": "git stash pop"
          }
        ],
        "practicalTask": {
          "title": "Stashing Temporary Work (git stash) Practice",
          "goal": "Experiment with Stashing Temporary Work (git stash) in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Stashing Temporary Work (git stash) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git stash push -m \"wip search\"\n# switch branch, fix bug, switch back\ngit stash pop",
          "expected": "Saves and restores uncommitted changes cleanly."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Stashing Temporary Work (git stash)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use `git stash list` to inspect saved stashes.",
              "Forgetting you have 10 old forgotten stashes piled up.",
              "Skip testing edge cases and assume defaults handle Stashing Temporary Work (git stash)",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use `git stash list` to inspect saved stashes."
          }
        ]
      },
      {
        "title": "10. Remotes, Fetch, Pull & Push",
        "summary": "Sync local repos with GitHub using origin, fetch, pull, and push.",
        "lessons": [
          {
            "title": "Remotes, Fetch, Pull & Push",
            "overview": "Sync local repos with GitHub using origin, fetch, pull, and push.",
            "why": "Remotes, Fetch, Pull & Push is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: git fetch downloads safely without touching your working files; git pull fetches + merges.",
            "steps": [
              "Start with the core goal: Sync local repos with GitHub using origin, fetch, pull, and push.",
              "Study the standard syntax pattern (`git fetch origin`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Downloads remote updates and pushes local branch safely.`).",
              "Avoid common pitfalls (Force-pushing (`git push -f`) to main! (use `--force-with-lease` only on personal PR branches)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "git fetch origin",
            "examples": [
              {
                "title": "Remotes, Fetch, Pull & Push — Simple Example",
                "lang": "Git & GitHub",
                "code": "git fetch origin\ngit pull origin main\ngit push -u origin main",
                "output": "Downloads remote updates and pushes local branch safely.",
                "lineByLine": [
                  "Line 1 (`git fetch origin`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`git pull origin main`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`git push -u origin main`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: git fetch downloads safely without touching your working files; git pull fetches + merges."
                ]
              }
            ],
            "useCases": [
              "Applying Remotes, Fetch, Pull & Push in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Force-pushing (`git push -f`) to main! (use `--force-with-lease` only on personal PR branches)."
            ],
            "bestPractices": [
              "Set upstream once with `-u` so future `git push` stays short."
            ],
            "recap": "Remotes, Fetch, Pull & Push lets you sync local repos with github using origin, fetch, pull, and push in Git & GitHub. Key rule to remember: Set upstream once with `-u` so future `git push` stays short.",
            "practice": "Safer alternative to git push --force?",
            "solution": "git push --force-with-lease"
          }
        ],
        "practicalTask": {
          "title": "Remotes, Fetch, Pull & Push Practice",
          "goal": "Experiment with Remotes, Fetch, Pull & Push in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Remotes, Fetch, Pull & Push behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git fetch origin\ngit pull origin main\ngit push -u origin main",
          "expected": "Downloads remote updates and pushes local branch safely."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Remotes, Fetch, Pull & Push), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set upstream once with `-u` so future `git push` stays short.",
              "Force-pushing (`git push -f`) to main! (use `--force-with-lease` only on personal PR branches).",
              "Skip testing edge cases and assume defaults handle Remotes, Fetch, Pull & Push",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set upstream once with `-u` so future `git push` stays short."
          }
        ]
      },
      {
        "title": "11. Pull Requests & Code Reviews",
        "summary": "Collaborate cleanly with focused PRs, screenshots, and reviews.",
        "lessons": [
          {
            "title": "Pull Requests & Code Reviews",
            "overview": "Collaborate cleanly with focused PRs, screenshots, and reviews.",
            "why": "Pull Requests & Code Reviews is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Small 200-line PRs get reviewed 5x faster than 3,000-line mega-PRs.",
            "steps": [
              "Start with the core goal: Collaborate cleanly with focused PRs, screenshots, and reviews.",
              "Study the standard syntax pattern (`// 1. Push feature branch`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Catches bugs and spreads knowledge across the team.`).",
              "Avoid common pitfalls (Opening massive PRs mixing formatting, refactoring, and 4 unrelated features), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// 1. Push feature branch",
            "examples": [
              {
                "title": "Pull Requests & Code Reviews — Simple Example",
                "lang": "Git & GitHub",
                "code": "// 1. Push feature branch\n// 2. Open PR against main\n// 3. Review diff -> Fix comments -> Merge",
                "output": "Catches bugs and spreads knowledge across the team.",
                "lineByLine": [
                  "Line 1 (Comment): 1. Push feature branch",
                  "Line 2 (Comment): 2. Open PR against main",
                  "Line 3 (Comment): 3. Review diff -> Fix comments -> Merge",
                  "Key takeaway: Small 200-line PRs get reviewed 5x faster than 3,000-line mega-PRs."
                ]
              }
            ],
            "useCases": [
              "Applying Pull Requests & Code Reviews in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Opening massive PRs mixing formatting, refactoring, and 4 unrelated features. Fix: Include test results and before/after screenshots in UI PRs."
            ],
            "bestPractices": [
              "Include test results and before/after screenshots in UI PRs."
            ],
            "recap": "Pull Requests & Code Reviews lets you collaborate cleanly with focused prs, screenshots, and reviews in Git & GitHub. Key rule to remember: Include test results and before/after screenshots in UI PRs.",
            "practice": "Why keep Pull Requests small and focused?",
            "solution": "Easier to review thoroughly, fewer merge conflicts, safer rollbacks."
          }
        ],
        "practicalTask": {
          "title": "Pull Requests & Code Reviews Practice",
          "goal": "Experiment with Pull Requests & Code Reviews in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Pull Requests & Code Reviews behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// 1. Push feature branch\n// 2. Open PR against main\n// 3. Review diff -> Fix comments -> Merge",
          "expected": "Catches bugs and spreads knowledge across the team."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Pull Requests & Code Reviews), which practice should you follow to avoid common mistakes?",
            "options": [
              "Include test results and before/after screenshots in UI PRs.",
              "Opening massive PRs mixing formatting, refactoring, and 4 unrelated features.",
              "Skip testing edge cases and assume defaults handle Pull Requests & Code Reviews",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Include test results and before/after screenshots in UI PRs."
          }
        ]
      },
      {
        "title": "12. Forking & Open-Source Workflow",
        "summary": "Contribute to external repos using fork + upstream remote.",
        "lessons": [
          {
            "title": "Forking & Open-Source Workflow",
            "overview": "Contribute to external repos using fork + upstream remote.",
            "why": "Forking & Open-Source Workflow is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Never work directly on your fork's main branch—use feature branches.",
            "steps": [
              "Start with the core goal: Contribute to external repos using fork + upstream remote.",
              "Study the standard syntax pattern (`git remote add upstream https://github.com/org/repo.git`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Keeps your fork synced with the original upstream repository.`).",
              "Avoid common pitfalls (Opening PRs from your fork's `main` branch), then try the Practice Exercise below before moving on."
            ],
            "syntax": "git remote add upstream https://github.com/org/repo.git",
            "examples": [
              {
                "title": "Forking & Open-Source Workflow — Simple Example",
                "lang": "Git & GitHub",
                "code": "git remote add upstream https://github.com/org/repo.git\ngit fetch upstream",
                "output": "Keeps your fork synced with the original upstream repository.",
                "lineByLine": [
                  "Line 1 (`git remote add upstream https://github.com/org/repo.git`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`git fetch upstream`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Never work directly on your fork's main branch—use feature branches."
                ]
              }
            ],
            "useCases": [
              "Applying Forking & Open-Source Workflow in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Opening PRs from your fork's `main` branch. Fix: Read CONTRIBUTING.md before opening open-source PRs."
            ],
            "bestPractices": [
              "Read CONTRIBUTING.md before opening open-source PRs."
            ],
            "recap": "Forking & Open-Source Workflow lets you contribute to external repos using fork + upstream remote in Git & GitHub. Key rule to remember: Read CONTRIBUTING.md before opening open-source PRs.",
            "practice": "Conventional remote name for the original repo you forked?",
            "solution": "upstream"
          }
        ],
        "practicalTask": {
          "title": "Forking & Open-Source Workflow Practice",
          "goal": "Experiment with Forking & Open-Source Workflow in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how Forking & Open-Source Workflow behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git remote add upstream https://github.com/org/repo.git\ngit fetch upstream",
          "expected": "Keeps your fork synced with the original upstream repository."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (Forking & Open-Source Workflow), which practice should you follow to avoid common mistakes?",
            "options": [
              "Read CONTRIBUTING.md before opening open-source PRs.",
              "Opening PRs from your fork's `main` branch.",
              "Skip testing edge cases and assume defaults handle Forking & Open-Source Workflow",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Read CONTRIBUTING.md before opening open-source PRs."
          }
        ]
      },
      {
        "title": "13. GitHub Issues, Releases & Semantic Versioning",
        "summary": "Track bugs, tag releases (v1.2.0), and document changelogs.",
        "lessons": [
          {
            "title": "GitHub Issues, Releases & Semantic Versioning",
            "overview": "Track bugs, tag releases (v1.2.0), and document changelogs.",
            "why": "GitHub Issues, Releases & Semantic Versioning is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: SemVer MAJOR.MINOR.PATCH signals breaking vs feature vs bugfix changes.",
            "steps": [
              "Start with the core goal: Track bugs, tag releases (v1.2.0), and document changelogs.",
              "Study the standard syntax pattern (`git tag -a v1.0.0 -m \"Release 1.0.0\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Publishes an immutable version tag and GitHub Release.`).",
              "Avoid common pitfalls (Shipping releases with no tags or release notes), then try the Practice Exercise below before moving on."
            ],
            "syntax": "git tag -a v1.0.0 -m \"Release 1.0.0\"",
            "examples": [
              {
                "title": "GitHub Issues, Releases & Semantic Versioning — Simple Example",
                "lang": "Git & GitHub",
                "code": "git tag -a v1.0.0 -m \"Release 1.0.0\"\ngit push origin v1.0.0",
                "output": "Publishes an immutable version tag and GitHub Release.",
                "lineByLine": [
                  "Line 1 (`git tag -a v1.0.0 -m \"Release 1.0.0\"`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`git push origin v1.0.0`): Executes a core Git & GitHub step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: SemVer MAJOR.MINOR.PATCH signals breaking vs feature vs bugfix changes."
                ]
              }
            ],
            "useCases": [
              "Applying GitHub Issues, Releases & Semantic Versioning in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Shipping releases with no tags or release notes. Fix: Link PRs to Issues with `Fixes #12` to auto-close on merge."
            ],
            "bestPractices": [
              "Link PRs to Issues with `Fixes #12` to auto-close on merge."
            ],
            "recap": "GitHub Issues, Releases & Semantic Versioning lets you track bugs, tag releases (v1.2.0), and document changelogs in Git & GitHub. Key rule to remember: Link PRs to Issues with `Fixes #12` to auto-close on merge.",
            "practice": "In SemVer 2.4.1, which number bumps for backwards-compatible new features?",
            "solution": "MINOR (2.5.0)"
          }
        ],
        "practicalTask": {
          "title": "GitHub Issues, Releases & Semantic Versioning Practice",
          "goal": "Experiment with GitHub Issues, Releases & Semantic Versioning in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how GitHub Issues, Releases & Semantic Versioning behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "git tag -a v1.0.0 -m \"Release 1.0.0\"\ngit push origin v1.0.0",
          "expected": "Publishes an immutable version tag and GitHub Release."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (GitHub Issues, Releases & Semantic Versioning), which practice should you follow to avoid common mistakes?",
            "options": [
              "Link PRs to Issues with `Fixes #12` to auto-close on merge.",
              "Shipping releases with no tags or release notes.",
              "Skip testing edge cases and assume defaults handle GitHub Issues, Releases & Semantic Versioning",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Link PRs to Issues with `Fixes #12` to auto-close on merge."
          }
        ]
      },
      {
        "title": "14. GitHub Actions CI Basics",
        "summary": "Run automated tests and linters automatically on every PR.",
        "lessons": [
          {
            "title": "GitHub Actions CI Basics",
            "overview": "Run automated tests and linters automatically on every PR.",
            "why": "GitHub Actions CI Basics is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Free for public repositories on GitHub.",
            "steps": [
              "Start with the core goal: Run automated tests and linters automatically on every PR.",
              "Study the standard syntax pattern (`// .github/workflows/ci.yml runs npm test / pytest on every push`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Prevents broken code from ever merging to main.`).",
              "Avoid common pitfalls (Storing API secrets hardcoded inside workflow YAML instead of GitHub Secrets), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// .github/workflows/ci.yml runs npm test / pytest on every push",
            "examples": [
              {
                "title": "GitHub Actions CI Basics — Simple Example",
                "lang": "Git & GitHub",
                "code": "// .github/workflows/ci.yml runs npm test / pytest on every push",
                "output": "Prevents broken code from ever merging to main.",
                "lineByLine": [
                  "Line 1 (Comment): .github/workflows/ci.yml runs npm test / pytest on every push",
                  "Key takeaway: Free for public repositories on GitHub."
                ]
              }
            ],
            "useCases": [
              "Applying GitHub Actions CI Basics in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Storing API secrets hardcoded inside workflow YAML instead of GitHub Secrets."
            ],
            "bestPractices": [
              "Require passing CI status checks on branch protection rules."
            ],
            "recap": "GitHub Actions CI Basics lets you run automated tests and linters automatically on every pr in Git & GitHub. Key rule to remember: Require passing CI status checks on branch protection rules.",
            "practice": "Where do encrypted CI keys live in GitHub?",
            "solution": "Repository Settings -> Secrets and variables -> Actions"
          }
        ],
        "practicalTask": {
          "title": "GitHub Actions CI Basics Practice",
          "goal": "Experiment with GitHub Actions CI Basics in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how GitHub Actions CI Basics behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// .github/workflows/ci.yml runs npm test / pytest on every push",
          "expected": "Prevents broken code from ever merging to main."
        },
        "quiz": [
          {
            "q": "In Git & GitHub (GitHub Actions CI Basics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Require passing CI status checks on branch protection rules.",
              "Storing API secrets hardcoded inside workflow YAML instead of GitHub Secrets.",
              "Skip testing edge cases and assume defaults handle GitHub Actions CI Basics",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Require passing CI status checks on branch protection rules."
          }
        ]
      },
      {
        "title": "15. GitHub Pages Hosting & Deployment",
        "summary": "Publish static websites free over HTTPS directly from GitHub.",
        "lessons": [
          {
            "title": "GitHub Pages Hosting & Deployment",
            "overview": "Publish static websites free over HTTPS directly from GitHub.",
            "why": "GitHub Pages Hosting & Deployment is an essential building block in Git & GitHub. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Remember GitHub Pages serves project repos under `/<repo>/` subpath!",
            "steps": [
              "Start with the core goal: Publish static websites free over HTTPS directly from GitHub.",
              "Study the standard syntax pattern (`// Settings -> Pages -> Deploy from branch: main / (root)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Live HTTPS site at https://<user>.github.io/<repo>/`).",
              "Avoid common pitfalls (Using `/css/styles.css` leading slash (404s under `/<repo>/`!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Settings -> Pages -> Deploy from branch: main / (root)",
            "examples": [
              {
                "title": "GitHub Pages Hosting & Deployment — Simple Example",
                "lang": "Git & GitHub",
                "code": "// Settings -> Pages -> Deploy from branch: main / (root)\n// Always use relative asset paths like css/styles.css!",
                "output": "Live HTTPS site at https://<user>.github.io/<repo>/",
                "lineByLine": [
                  "Line 1 (Comment): Settings -> Pages -> Deploy from branch: main / (root)",
                  "Line 2 (Comment): Always use relative asset paths like css/styles.css!",
                  "Key takeaway: Remember GitHub Pages serves project repos under `/<repo>/` subpath!"
                ]
              }
            ],
            "useCases": [
              "Applying GitHub Pages Hosting & Deployment in day-to-day Git & GitHub development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Using `/css/styles.css` leading slash (404s under `/<repo>/`!). Fix: Always test static sites with relative paths and add `.nojekyll` if serving underscore folders."
            ],
            "bestPractices": [
              "Always test static sites with relative paths and add `.nojekyll` if serving underscore folders."
            ],
            "recap": "GitHub Pages Hosting & Deployment lets you publish static websites free over https directly from github in Git & GitHub. Key rule to remember: Always test static sites with relative paths and add `.nojekyll` if serving underscore folders.",
            "practice": "Why avoid leading '/' on href/src in GitHub Pages project sites?",
            "solution": "Project sites live under /repo-name/, so leading '/' points to the root domain and 404s."
          }
        ],
        "practicalTask": {
          "title": "GitHub Pages Hosting & Deployment Practice",
          "goal": "Experiment with GitHub Pages Hosting & Deployment in Git & GitHub.",
          "steps": [
            "Read the lesson overview and trace how GitHub Pages Hosting & Deployment behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Settings -> Pages -> Deploy from branch: main / (root)\n// Always use relative asset paths like css/styles.css!",
          "expected": "Live HTTPS site at https://<user>.github.io/<repo>/"
        },
        "quiz": [
          {
            "q": "In Git & GitHub (GitHub Pages Hosting & Deployment), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always test static sites with relative paths and add `.nojekyll` if serving underscore folders.",
              "Using `/css/styles.css` leading slash (404s under `/<repo>/`!).",
              "Skip testing edge cases and assume defaults handle GitHub Pages Hosting & Deployment",
              "Copy code blindly without checking Git & GitHub output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always test static sites with relative paths and add `.nojekyll` if serving underscore folders."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "GitHub Pages Portfolio Deployment",
        "difficulty": "Beginner",
        "description": "Publish a static website to GitHub Pages using a clean branching and PR workflow.",
        "skills": [
          "Git",
          "GitHub PRs",
          "GitHub Pages"
        ],
        "requirements": [
          "Include .gitignore and descriptive README.md.",
          "Verify live URL loads without 404 assets."
        ],
        "setup": "Git + free GitHub account.",
        "plan": [
          "Push repo to GitHub.",
          "Enable Settings -> Pages -> Deploy from main branch.",
          "Verify relative ./ asset paths."
        ],
        "starterCode": "<link rel=\"stylesheet\" href=\"css/styles.css\">",
        "explanation": "Relative paths (css/styles.css, not /css/styles.css) work properly under /repo-name/ subpaths on GitHub Pages.",
        "expectedResult": "Live public HTTPS portfolio URL.",
        "extensions": [
          "Add GitHub Actions HTML validator."
        ]
      }
    ]
  },
  "linux-admin": {
    "id": "linux-admin",
    "title": "Linux Administration",
    "category": "DevOps",
    "difficulty": "Beginner",
    "intro": "Linux runs over 90% of cloud servers and containers. Master filesystem hierarchy, chmod/chown permissions, systemd services, and network diagnostics.",
    "prerequisites": [
      "Basic terminal familiarity"
    ],
    "outcomes": [
      "Navigate Linux directories (/etc, /var/log, /home)",
      "Manage file permissions (chmod, chown) safely",
      "Inspect processes, ports, and systemd services"
    ],
    "modules": [
      {
        "title": "1. Linux Filesystem Hierarchy",
        "summary": "Navigate /, /etc, /var/log, /home, /tmp, and /usr/bin confidently.",
        "lessons": [
          {
            "title": "Linux Filesystem Hierarchy",
            "overview": "Navigate /, /etc, /var/log, /home, /tmp, and /usr/bin confidently.",
            "why": "Linux Filesystem Hierarchy is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Understanding standard paths helps you find logs and configs on any distro.",
            "steps": [
              "Start with the core goal: Navigate /, /etc, /var/log, /home, /tmp, and /usr/bin confidently.",
              "Study the standard syntax pattern (`pwd`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays root directories cleanly.`).",
              "Avoid common pitfalls (Storing permanent app data inside /tmp (cleared on reboot!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "pwd",
            "examples": [
              {
                "title": "Linux Filesystem Hierarchy — Simple Example",
                "lang": "Linux Admin",
                "code": "pwd\nls -la /\necho \"Configs live in /etc, logs in /var/log\"",
                "output": "Displays root directories cleanly.",
                "lineByLine": [
                  "Line 1 (`pwd`): Executes a core Linux Admin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`ls -la /`): Executes a core Linux Admin step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`echo \"Configs live in /etc, logs in /var/log\"`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Understanding standard paths helps you find logs and configs on any distro."
                ]
              }
            ],
            "useCases": [
              "Applying Linux Filesystem Hierarchy in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Storing permanent app data inside /tmp (cleared on reboot!). Fix: Keep custom apps under /opt or /srv and configs in /etc."
            ],
            "bestPractices": [
              "Keep custom apps under /opt or /srv and configs in /etc."
            ],
            "recap": "Linux Filesystem Hierarchy lets you navigate /, /etc, /var/log, /home, /tmp, and /usr/bin confidently in Linux Administration. Key rule to remember: Keep custom apps under /opt or /srv and configs in /etc.",
            "practice": "Directory storing system and service log files?",
            "solution": "/var/log"
          }
        ],
        "practicalTask": {
          "title": "Linux Filesystem Hierarchy Practice",
          "goal": "Experiment with Linux Filesystem Hierarchy in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Linux Filesystem Hierarchy behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "pwd\nls -la /\necho \"Configs live in /etc, logs in /var/log\"",
          "expected": "Displays root directories cleanly."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Linux Filesystem Hierarchy), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep custom apps under /opt or /srv and configs in /etc.",
              "Storing permanent app data inside /tmp (cleared on reboot!).",
              "Skip testing edge cases and assume defaults handle Linux Filesystem Hierarchy",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep custom apps under /opt or /srv and configs in /etc."
          }
        ]
      },
      {
        "title": "2. Users, Groups & sudo Privilege",
        "summary": "Manage accounts safely with useradd, usermod, and sudo.",
        "lessons": [
          {
            "title": "Users, Groups & sudo Privilege",
            "overview": "Manage accounts safely with useradd, usermod, and sudo.",
            "why": "Users, Groups & sudo Privilege is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Never log in routinely as root—use a named user with sudo.",
            "steps": [
              "Start with the core goal: Manage accounts safely with useradd, usermod, and sudo.",
              "Study the standard syntax pattern (`whoami`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shows current username, UID, and group memberships.`).",
              "Avoid common pitfalls (Running everyday scripts and web servers as root), then try the Practice Exercise below before moving on."
            ],
            "syntax": "whoami",
            "examples": [
              {
                "title": "Users, Groups & sudo Privilege — Simple Example",
                "lang": "Linux Admin",
                "code": "whoami\nid\n# sudo usermod -aG sudo asha",
                "output": "Shows current username, UID, and group memberships.",
                "lineByLine": [
                  "Line 1 (`whoami`): Executes a core Linux Admin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`id`): Executes a core Linux Admin step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (Comment): sudo usermod -aG sudo asha",
                  "Key takeaway: Never log in routinely as root—use a named user with sudo."
                ]
              }
            ],
            "useCases": [
              "Applying Users, Groups & sudo Privilege in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Running everyday scripts and web servers as root. Fix: Lock down SSH root login (`PermitRootLogin no`) after verifying sudo."
            ],
            "bestPractices": [
              "Lock down SSH root login (`PermitRootLogin no`) after verifying sudo."
            ],
            "recap": "Users, Groups & sudo Privilege lets you manage accounts safely with useradd, usermod, and sudo in Linux Administration. Key rule to remember: Lock down SSH root login (`PermitRootLogin no`) after verifying sudo.",
            "practice": "Command showing UID, GID, and groups?",
            "solution": "id"
          }
        ],
        "practicalTask": {
          "title": "Users, Groups & sudo Privilege Practice",
          "goal": "Experiment with Users, Groups & sudo Privilege in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Users, Groups & sudo Privilege behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "whoami\nid\n# sudo usermod -aG sudo asha",
          "expected": "Shows current username, UID, and group memberships."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Users, Groups & sudo Privilege), which practice should you follow to avoid common mistakes?",
            "options": [
              "Lock down SSH root login (`PermitRootLogin no`) after verifying sudo.",
              "Running everyday scripts and web servers as root.",
              "Skip testing edge cases and assume defaults handle Users, Groups & sudo Privilege",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Lock down SSH root login (`PermitRootLogin no`) after verifying sudo."
          }
        ]
      },
      {
        "title": "3. Permissions (chmod, chown) & Port Checks",
        "summary": "Configure rwx permissions safely and inspect listening sockets.",
        "lessons": [
          {
            "title": "Permissions (chmod/chown), systemd & Networking",
            "overview": "Every Linux file has owner/group/other permissions for read (4), write (2), and execute (1).",
            "why": "Understanding 755 vs 600 permissions prevents both 'Permission denied' outages and dangerous world-writable server leaks.",
            "steps": [
              "Inspect permissions with ls -la.",
              "Keep SSH keys strict: chmod 600 ~/.ssh/id_ed25519.",
              "Check services with systemctl status nginx and logs with journalctl -u nginx."
            ],
            "syntax": "chmod 755 script.sh\nchmod 600 secret.env\nss -tulnp",
            "examples": [
              {
                "title": "Inspecting Listening Ports & Logs",
                "lang": "Bash (Linux)",
                "code": "# List listening TCP/UDP sockets and owning processes\nss -tulnp\n\n# Check last 20 lines of nginx service logs\njournalctl -u nginx -n 20 --no-pager",
                "output": "tcp   LISTEN 0  511  0.0.0.0:80  0.0.0.0:*  users:((\"nginx\",pid=1024,fd=6))",
                "lineByLine": [
                  "ss -tulnp replaces legacy netstat for checking open ports.",
                  "--no-pager prints logs straight to stdout."
                ]
              }
            ],
            "useCases": [
              "Cloud VPS & AWS EC2 administration",
              "Container debugging",
              "Security hardening"
            ],
            "commonErrors": [
              "Running chmod 777 on web folders—making every file world-writable and executable. Fix: Use sudo only when needed; never log in routinely as root over SSH."
            ],
            "bestPractices": [
              "Use sudo only when needed; never log in routinely as root over SSH."
            ],
            "recap": "Linux permissions, ss, systemctl, and journalctl form the core admin toolkit.",
            "practice": "What numeric chmod value gives owner rwx (7) and group/others r-x (5)?",
            "solution": "chmod 755 <file>"
          }
        ],
        "practicalTask": {
          "title": "Permissions (chmod, chown) & Port Checks Mini-Task",
          "goal": "Practice Permissions (chmod, chown) & Port Checks in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Permissions (chmod/chown), systemd & Networking behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# List listening TCP/UDP sockets and owning processes\nss -tulnp\n\n# Check last 20 lines of nginx service logs\njournalctl -u nginx -n 20 --no-pager",
          "expected": "tcp   LISTEN 0  511  0.0.0.0:80  0.0.0.0:*  users:((\"nginx\",pid=1024,fd=6))"
        },
        "quiz": [
          {
            "q": "In Linux Administration (Permissions (chmod, chown) & Port Checks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use sudo only when needed; never log in routinely as root over SSH.",
              "Running chmod 777 on web folders—making every file world-writable and executable.",
              "Skip testing edge cases and assume defaults handle Permissions (chmod, chown) & Port Checks",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use sudo only when needed; never log in routinely as root over SSH."
          }
        ]
      },
      {
        "title": "4. Process Monitoring (ps, top, htop, kill)",
        "summary": "Inspect CPU/RAM hogs and stop stuck processes gracefully.",
        "lessons": [
          {
            "title": "Process Monitoring (ps, top, htop, kill)",
            "overview": "Inspect CPU/RAM hogs and stop stuck processes gracefully.",
            "why": "Process Monitoring (ps, top, htop, kill) is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: SIGTERM (15) lets processes flush buffers and exit cleanly; SIGKILL (9) kills immediately.",
            "steps": [
              "Start with the core goal: Inspect CPU/RAM hogs and stop stuck processes gracefully.",
              "Study the standard syntax pattern (`ps aux | head -5`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shows running processes and sends clean shutdown signal.`).",
              "Avoid common pitfalls (Using `kill -9` on databases as your first option (can corrupt uncommitted state!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "ps aux | head -5",
            "examples": [
              {
                "title": "Process Monitoring (ps, top, htop, kill) — Simple Example",
                "lang": "Linux Admin",
                "code": "ps aux | head -5\n# kill -TERM <pid>   (prefer SIGTERM before SIGKILL -9!)",
                "output": "Shows running processes and sends clean shutdown signal.",
                "lineByLine": [
                  "Line 1 (`ps aux | head -5`): Executes a core Linux Admin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): kill -TERM <pid>   (prefer SIGTERM before SIGKILL -9!)",
                  "Key takeaway: SIGTERM (15) lets processes flush buffers and exit cleanly; SIGKILL (9) kills immediately."
                ]
              }
            ],
            "useCases": [
              "Applying Process Monitoring (ps, top, htop, kill) in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Using `kill -9` on databases as your first option (can corrupt uncommitted state!). Fix: Always try SIGTERM before resorting to SIGKILL (-9)."
            ],
            "bestPractices": [
              "Always try SIGTERM before resorting to SIGKILL (-9)."
            ],
            "recap": "Process Monitoring (ps, top, htop, kill) lets you inspect cpu/ram hogs and stop stuck processes gracefully in Linux Administration. Key rule to remember: Always try SIGTERM before resorting to SIGKILL (-9).",
            "practice": "Default polite termination signal sent by `kill <pid>`?",
            "solution": "SIGTERM (15)"
          }
        ],
        "practicalTask": {
          "title": "Process Monitoring (ps, top, htop, kill) Practice",
          "goal": "Experiment with Process Monitoring (ps, top, htop, kill) in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Process Monitoring (ps, top, htop, kill) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "ps aux | head -5\n# kill -TERM <pid>   (prefer SIGTERM before SIGKILL -9!)",
          "expected": "Shows running processes and sends clean shutdown signal."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Process Monitoring (ps, top, htop, kill)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always try SIGTERM before resorting to SIGKILL (-9).",
              "Using `kill -9` on databases as your first option (can corrupt uncommitted state!).",
              "Skip testing edge cases and assume defaults handle Process Monitoring (ps, top, htop, kill)",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always try SIGTERM before resorting to SIGKILL (-9)."
          }
        ]
      },
      {
        "title": "5. Package Management (apt / dnf)",
        "summary": "Install, update, and clean system software securely.",
        "lessons": [
          {
            "title": "Package Management (apt / dnf)",
            "overview": "Install, update, and clean system software securely.",
            "why": "Package Management (apt / dnf) is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keep security updates current on internet-facing servers.",
            "steps": [
              "Start with the core goal: Install, update, and clean system software securely.",
              "Study the standard syntax pattern (`# sudo apt update && sudo apt upgrade -y`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Refreshes package index and applies security patches.`).",
              "Avoid common pitfalls (Installing random curl | bash scripts as root without inspecting them), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# sudo apt update && sudo apt upgrade -y",
            "examples": [
              {
                "title": "Package Management (apt / dnf) — Simple Example",
                "lang": "Linux Admin",
                "code": "# sudo apt update && sudo apt upgrade -y\n# apt search nginx",
                "output": "Refreshes package index and applies security patches.",
                "lineByLine": [
                  "Line 1 (Comment): sudo apt update && sudo apt upgrade -y",
                  "Line 2 (Comment): apt search nginx",
                  "Key takeaway: Keep security updates current on internet-facing servers."
                ]
              }
            ],
            "useCases": [
              "Applying Package Management (apt / dnf) in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Installing random curl | bash scripts as root without inspecting them. Fix: Verify repository signatures and enable unattended-upgrades for security patches."
            ],
            "bestPractices": [
              "Verify repository signatures and enable unattended-upgrades for security patches."
            ],
            "recap": "Package Management (apt / dnf) lets you install, update, and clean system software securely in Linux Administration. Key rule to remember: Verify repository signatures and enable unattended-upgrades for security patches.",
            "practice": "Command updating Ubuntu/Debian package index first?",
            "solution": "sudo apt update"
          }
        ],
        "practicalTask": {
          "title": "Package Management (apt / dnf) Practice",
          "goal": "Experiment with Package Management (apt / dnf) in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Package Management (apt / dnf) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# sudo apt update && sudo apt upgrade -y\n# apt search nginx",
          "expected": "Refreshes package index and applies security patches."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Package Management (apt / dnf)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Verify repository signatures and enable unattended-upgrades for security patches.",
              "Installing random curl | bash scripts as root without inspecting them.",
              "Skip testing edge cases and assume defaults handle Package Management (apt / dnf)",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Verify repository signatures and enable unattended-upgrades for security patches."
          }
        ]
      },
      {
        "title": "6. Disk, Filesystem & Memory Checks (df, du, free)",
        "summary": "Diagnose full disks and memory pressure in seconds.",
        "lessons": [
          {
            "title": "Disk, Filesystem & Memory Checks (df, du, free)",
            "overview": "Diagnose full disks and memory pressure in seconds.",
            "why": "Disk, Filesystem & Memory Checks (df, du, free) is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: A 100%-full `/` disk breaks logins, databases, and logging silently!",
            "steps": [
              "Start with the core goal: Diagnose full disks and memory pressure in seconds.",
              "Study the standard syntax pattern (`df -h`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays human-readable disk usage and RAM/swap availability.`).",
              "Avoid common pitfalls (Deleting a giant open log file with `rm` (space isn't freed until the process closes it—truncate with `: > big.log` or restart!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "df -h",
            "examples": [
              {
                "title": "Disk, Filesystem & Memory Checks (df, du, free) — Simple Example",
                "lang": "Linux Admin",
                "code": "df -h\nfree -h\n# du -sh /var/log/*",
                "output": "Displays human-readable disk usage and RAM/swap availability.",
                "lineByLine": [
                  "Line 1 (`df -h`): Executes a core Linux Admin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`free -h`): Executes a core Linux Admin step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (Comment): du -sh /var/log/*",
                  "Key takeaway: A 100%-full `/` disk breaks logins, databases, and logging silently!"
                ]
              }
            ],
            "useCases": [
              "Applying Disk, Filesystem & Memory Checks (df, du, free) in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Deleting a giant open log file with `rm` (space isn't freed until the process closes it—truncate with `: > big.log` or restart!). Fix: Check `df -i` too if small temp files exhaust inodes."
            ],
            "bestPractices": [
              "Check `df -i` too if small temp files exhaust inodes."
            ],
            "recap": "Disk, Filesystem & Memory Checks (df, du, free) lets you diagnose full disks and memory pressure in seconds in Linux Administration. Key rule to remember: Check `df -i` too if small temp files exhaust inodes.",
            "practice": "Command showing directory disk usage summary?",
            "solution": "du -sh <dir>"
          }
        ],
        "practicalTask": {
          "title": "Disk, Filesystem & Memory Checks (df, du, free) Practice",
          "goal": "Experiment with Disk, Filesystem & Memory Checks (df, du, free) in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Disk, Filesystem & Memory Checks (df, du, free) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "df -h\nfree -h\n# du -sh /var/log/*",
          "expected": "Displays human-readable disk usage and RAM/swap availability."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Disk, Filesystem & Memory Checks (df, du, free)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check `df -i` too if small temp files exhaust inodes.",
              "Deleting a giant open log file with `rm` (space isn't freed until the process closes it—truncate with `: > big.log` or restart!).",
              "Skip testing edge cases and assume defaults handle Disk, Filesystem & Memory Checks (df, du, free)",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check `df -i` too if small temp files exhaust inodes."
          }
        ]
      },
      {
        "title": "7. Managing Services with systemd",
        "summary": "Start, enable on boot, and inspect daemon units.",
        "lessons": [
          {
            "title": "Managing Services with systemd",
            "overview": "Start, enable on boot, and inspect daemon units.",
            "why": "Managing Services with systemd is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Custom .service unit files under /etc/systemd/system keep your Node/Python apps running reliably.",
            "steps": [
              "Start with the core goal: Start, enable on boot, and inspect daemon units.",
              "Study the standard syntax pattern (`# sudo systemctl status nginx`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Starts nginx immediately and enables auto-start on boot.`).",
              "Avoid common pitfalls (Running web apps inside raw `nohup ... &` background shells in production), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# sudo systemctl status nginx",
            "examples": [
              {
                "title": "Managing Services with systemd — Simple Example",
                "lang": "Linux Admin",
                "code": "# sudo systemctl status nginx\n# sudo systemctl enable --now nginx",
                "output": "Starts nginx immediately and enables auto-start on boot.",
                "lineByLine": [
                  "Line 1 (Comment): sudo systemctl status nginx",
                  "Line 2 (Comment): sudo systemctl enable --now nginx",
                  "Key takeaway: Custom .service unit files under /etc/systemd/system keep your Node/Python apps running reliably."
                ]
              }
            ],
            "useCases": [
              "Applying Managing Services with systemd in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Running web apps inside raw `nohup ... &` background shells in production. Fix: Configure `Restart=on-failure` and non-root `User=` in systemd service files."
            ],
            "bestPractices": [
              "Configure `Restart=on-failure` and non-root `User=` in systemd service files."
            ],
            "recap": "Managing Services with systemd lets you start, enable on boot, and inspect daemon units in Linux Administration. Key rule to remember: Configure `Restart=on-failure` and non-root `User=` in systemd service files.",
            "practice": "systemctl command both enabling on boot and starting now?",
            "solution": "systemctl enable --now <service>"
          }
        ],
        "practicalTask": {
          "title": "Managing Services with systemd Practice",
          "goal": "Experiment with Managing Services with systemd in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Managing Services with systemd behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# sudo systemctl status nginx\n# sudo systemctl enable --now nginx",
          "expected": "Starts nginx immediately and enables auto-start on boot."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Managing Services with systemd), which practice should you follow to avoid common mistakes?",
            "options": [
              "Configure `Restart=on-failure` and non-root `User=` in systemd service files.",
              "Running web apps inside raw `nohup ... &` background shells in production.",
              "Skip testing edge cases and assume defaults handle Managing Services with systemd",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Configure `Restart=on-failure` and non-root `User=` in systemd service files."
          }
        ]
      },
      {
        "title": "8. Reading System Logs with journalctl",
        "summary": "Filter service crashes by unit and time window cleanly.",
        "lessons": [
          {
            "title": "Reading System Logs with journalctl",
            "overview": "Filter service crashes by unit and time window cleanly.",
            "why": "Reading System Logs with journalctl is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Structured journald logs include timestamps, units, and priorities.",
            "steps": [
              "Start with the core goal: Filter service crashes by unit and time window cleanly.",
              "Study the standard syntax pattern (`# journalctl -u myapp.service --since '1 hour ago' -p err`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shows recent error logs for myapp in real time.`).",
              "Avoid common pitfalls (Checking only `systemctl status` 10-line preview without full journalctl logs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# journalctl -u myapp.service --since '1 hour ago' -p err",
            "examples": [
              {
                "title": "Reading System Logs with journalctl — Simple Example",
                "lang": "Linux Admin",
                "code": "# journalctl -u myapp.service --since '1 hour ago' -p err\n# journalctl -f",
                "output": "Shows recent error logs for myapp in real time.",
                "lineByLine": [
                  "Line 1 (Comment): journalctl -u myapp.service --since '1 hour ago' -p err",
                  "Line 2 (Comment): journalctl -f",
                  "Key takeaway: Structured journald logs include timestamps, units, and priorities."
                ]
              }
            ],
            "useCases": [
              "Applying Reading System Logs with journalctl in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Checking only `systemctl status` 10-line preview without full journalctl logs. Fix: Configure journald SystemMaxUse so logs don't fill small VPS disks."
            ],
            "bestPractices": [
              "Configure journald SystemMaxUse so logs don't fill small VPS disks."
            ],
            "recap": "Reading System Logs with journalctl lets you filter service crashes by unit and time window cleanly in Linux Administration. Key rule to remember: Configure journald SystemMaxUse so logs don't fill small VPS disks.",
            "practice": "journalctl flag following live incoming logs?",
            "solution": "-f"
          }
        ],
        "practicalTask": {
          "title": "Reading System Logs with journalctl Practice",
          "goal": "Experiment with Reading System Logs with journalctl in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Reading System Logs with journalctl behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# journalctl -u myapp.service --since '1 hour ago' -p err\n# journalctl -f",
          "expected": "Shows recent error logs for myapp in real time."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Reading System Logs with journalctl), which practice should you follow to avoid common mistakes?",
            "options": [
              "Configure journald SystemMaxUse so logs don't fill small VPS disks.",
              "Checking only `systemctl status` 10-line preview without full journalctl logs.",
              "Skip testing edge cases and assume defaults handle Reading System Logs with journalctl",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Configure journald SystemMaxUse so logs don't fill small VPS disks."
          }
        ]
      },
      {
        "title": "9. SSH Keys & Server Hardening",
        "summary": "Replace weak SSH passwords with Ed25519 key pairs.",
        "lessons": [
          {
            "title": "SSH Keys & Server Hardening",
            "overview": "Replace weak SSH passwords with Ed25519 key pairs.",
            "why": "SSH Keys & Server Hardening is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Disabling PasswordAuthentication stops SSH brute-force bots cold.",
            "steps": [
              "Start with the core goal: Replace weak SSH passwords with Ed25519 key pairs.",
              "Study the standard syntax pattern (`# ssh-keygen -t ed25519 -C 'admin@techspace'`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Creates strong fast Ed25519 SSH authentication keys.`).",
              "Avoid common pitfalls (Leaving ~/.ssh/authorized_keys world-readable or chmod 777 (SSH ignores it!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# ssh-keygen -t ed25519 -C 'admin@techspace'",
            "examples": [
              {
                "title": "SSH Keys & Server Hardening — Simple Example",
                "lang": "Linux Admin",
                "code": "# ssh-keygen -t ed25519 -C 'admin@techspace'\n# Permissions: ~/.ssh = 700, authorized_keys = 600",
                "output": "Creates strong fast Ed25519 SSH authentication keys.",
                "lineByLine": [
                  "Line 1 (Comment): ssh-keygen -t ed25519 -C 'admin@techspace'",
                  "Line 2 (Comment): Permissions: ~/.ssh = 700, authorized_keys = 600",
                  "Key takeaway: Disabling PasswordAuthentication stops SSH brute-force bots cold."
                ]
              }
            ],
            "useCases": [
              "Applying SSH Keys & Server Hardening in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Leaving ~/.ssh/authorized_keys world-readable or chmod 777 (SSH ignores it!). Fix: Keep private keys strictly chmod 600 and never copy them onto remote servers."
            ],
            "bestPractices": [
              "Keep private keys strictly chmod 600 and never copy them onto remote servers."
            ],
            "recap": "SSH Keys & Server Hardening lets you replace weak ssh passwords with ed25519 key pairs in Linux Administration. Key rule to remember: Keep private keys strictly chmod 600 and never copy them onto remote servers.",
            "practice": "Modern recommended SSH key algorithm?",
            "solution": "ed25519"
          }
        ],
        "practicalTask": {
          "title": "SSH Keys & Server Hardening Practice",
          "goal": "Experiment with SSH Keys & Server Hardening in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how SSH Keys & Server Hardening behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# ssh-keygen -t ed25519 -C 'admin@techspace'\n# Permissions: ~/.ssh = 700, authorized_keys = 600",
          "expected": "Creates strong fast Ed25519 SSH authentication keys."
        },
        "quiz": [
          {
            "q": "In Linux Administration (SSH Keys & Server Hardening), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep private keys strictly chmod 600 and never copy them onto remote servers.",
              "Leaving ~/.ssh/authorized_keys world-readable or chmod 777 (SSH ignores it!).",
              "Skip testing edge cases and assume defaults handle SSH Keys & Server Hardening",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep private keys strictly chmod 600 and never copy them onto remote servers."
          }
        ]
      },
      {
        "title": "10. Firewalls with UFW & nftables",
        "summary": "Block unwanted ports while keeping SSH/HTTPS open.",
        "lessons": [
          {
            "title": "Firewalls with UFW & nftables",
            "overview": "Block unwanted ports while keeping SSH/HTTPS open.",
            "why": "Firewalls with UFW & nftables is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: UFW wraps iptables/nftables with clean human-readable rules.",
            "steps": [
              "Start with the core goal: Block unwanted ports while keeping SSH/HTTPS open.",
              "Study the standard syntax pattern (`# sudo ufw allow 22/tcp`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Allows only SSH, HTTP, and HTTPS inbound.`).",
              "Avoid common pitfalls (Enabling UFW BEFORE adding `allow 22/tcp` (locks you out of remote servers!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# sudo ufw allow 22/tcp",
            "examples": [
              {
                "title": "Firewalls with UFW & nftables — Simple Example",
                "lang": "Linux Admin",
                "code": "# sudo ufw allow 22/tcp\n# sudo ufw allow 80,443/tcp\n# sudo ufw --force enable",
                "output": "Allows only SSH, HTTP, and HTTPS inbound.",
                "lineByLine": [
                  "Line 1 (Comment): sudo ufw allow 22/tcp",
                  "Line 2 (Comment): sudo ufw allow 80,443/tcp",
                  "Line 3 (Comment): sudo ufw --force enable",
                  "Key takeaway: UFW wraps iptables/nftables with clean human-readable rules."
                ]
              }
            ],
            "useCases": [
              "Applying Firewalls with UFW & nftables in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Enabling UFW BEFORE adding `allow 22/tcp` (locks you out of remote servers!). Fix: Always allow SSH first and verify `ufw status numbered`."
            ],
            "bestPractices": [
              "Always allow SSH first and verify `ufw status numbered`."
            ],
            "recap": "Firewalls with UFW & nftables lets you block unwanted ports while keeping ssh/https open in Linux Administration. Key rule to remember: Always allow SSH first and verify `ufw status numbered`.",
            "practice": "Check active UFW firewall rules?",
            "solution": "sudo ufw status"
          }
        ],
        "practicalTask": {
          "title": "Firewalls with UFW & nftables Practice",
          "goal": "Experiment with Firewalls with UFW & nftables in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Firewalls with UFW & nftables behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# sudo ufw allow 22/tcp\n# sudo ufw allow 80,443/tcp\n# sudo ufw --force enable",
          "expected": "Allows only SSH, HTTP, and HTTPS inbound."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Firewalls with UFW & nftables), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always allow SSH first and verify `ufw status numbered`.",
              "Enabling UFW BEFORE adding `allow 22/tcp` (locks you out of remote servers!).",
              "Skip testing edge cases and assume defaults handle Firewalls with UFW & nftables",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always allow SSH first and verify `ufw status numbered`."
          }
        ]
      },
      {
        "title": "11. Networking Diagnostics (ip, ss, curl, dig)",
        "summary": "Trace DNS resolution, routing, interfaces, and HTTP headers.",
        "lessons": [
          {
            "title": "Networking Diagnostics (ip, ss, curl, dig)",
            "overview": "Trace DNS resolution, routing, interfaces, and HTTP headers.",
            "why": "Networking Diagnostics (ip, ss, curl, dig) is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Knowing ip, ss, dig, and curl solves 90% of network outages fast.",
            "steps": [
              "Start with the core goal: Trace DNS resolution, routing, interfaces, and HTTP headers.",
              "Study the standard syntax pattern (`ip -brief addr`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays active IP interfaces concisely.`).",
              "Avoid common pitfalls (Using deprecated ifconfig/netstat on modern Linux where ip/ss ship built-in), then try the Practice Exercise below before moving on."
            ],
            "syntax": "ip -brief addr",
            "examples": [
              {
                "title": "Networking Diagnostics (ip, ss, curl, dig) — Simple Example",
                "lang": "Linux Admin",
                "code": "ip -brief addr\n# ss -tulnp\n# curl -I https://example.com",
                "output": "Displays active IP interfaces concisely.",
                "lineByLine": [
                  "Line 1 (`ip -brief addr`): Executes a core Linux Admin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): ss -tulnp",
                  "Line 3 (Comment): curl -I https://example.com",
                  "Key takeaway: Knowing ip, ss, dig, and curl solves 90% of network outages fast."
                ]
              }
            ],
            "useCases": [
              "Applying Networking Diagnostics (ip, ss, curl, dig) in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Using deprecated ifconfig/netstat on modern Linux where ip/ss ship built-in. Fix: Use `curl -v` to inspect TLS handshakes and response headers."
            ],
            "bestPractices": [
              "Use `curl -v` to inspect TLS handshakes and response headers."
            ],
            "recap": "Networking Diagnostics (ip, ss, curl, dig) lets you trace dns resolution, routing, interfaces, and http headers in Linux Administration. Key rule to remember: Use `curl -v` to inspect TLS handshakes and response headers.",
            "practice": "Modern replacement for netstat on Linux?",
            "solution": "ss"
          }
        ],
        "practicalTask": {
          "title": "Networking Diagnostics (ip, ss, curl, dig) Practice",
          "goal": "Experiment with Networking Diagnostics (ip, ss, curl, dig) in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Networking Diagnostics (ip, ss, curl, dig) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "ip -brief addr\n# ss -tulnp\n# curl -I https://example.com",
          "expected": "Displays active IP interfaces concisely."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Networking Diagnostics (ip, ss, curl, dig)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use `curl -v` to inspect TLS handshakes and response headers.",
              "Using deprecated ifconfig/netstat on modern Linux where ip/ss ship built-in.",
              "Skip testing edge cases and assume defaults handle Networking Diagnostics (ip, ss, curl, dig)",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use `curl -v` to inspect TLS handshakes and response headers."
          }
        ]
      },
      {
        "title": "12. Scheduling Jobs (cron & systemd timers)",
        "summary": "Run automated maintenance reliably on schedule.",
        "lessons": [
          {
            "title": "Scheduling Jobs (cron & systemd timers)",
            "overview": "Run automated maintenance reliably on schedule.",
            "why": "Scheduling Jobs (cron & systemd timers) is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: systemd timers log automatically to journalctl and handle missed runs via Persistent=true.",
            "steps": [
              "Start with the core goal: Run automated maintenance reliably on schedule.",
              "Study the standard syntax pattern (`# crontab -e  ->  0 3 * * 0 /usr/local/bin/cleanup.sh`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Runs weekly Sunday 3:00 AM cleanup.`).",
              "Avoid common pitfalls (Forgetting that cron jobs have minimal environment variables), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# crontab -e  ->  0 3 * * 0 /usr/local/bin/cleanup.sh",
            "examples": [
              {
                "title": "Scheduling Jobs (cron & systemd timers) — Simple Example",
                "lang": "Linux Admin",
                "code": "# crontab -e  ->  0 3 * * 0 /usr/local/bin/cleanup.sh\n# Or systemd .timer units for randomized logging & dependency ordering",
                "output": "Runs weekly Sunday 3:00 AM cleanup.",
                "lineByLine": [
                  "Line 1 (Comment): crontab -e  ->  0 3 * * 0 /usr/local/bin/cleanup.sh",
                  "Line 2 (Comment): Or systemd .timer units for randomized logging & dependency ordering",
                  "Key takeaway: systemd timers log automatically to journalctl and handle missed runs via Persistent=true."
                ]
              }
            ],
            "useCases": [
              "Applying Scheduling Jobs (cron & systemd timers) in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Forgetting that cron jobs have minimal environment variables. Fix: Always verify cron output logs after creating a schedule."
            ],
            "bestPractices": [
              "Always verify cron output logs after creating a schedule."
            ],
            "recap": "Scheduling Jobs (cron & systemd timers) lets you run automated maintenance reliably on schedule in Linux Administration. Key rule to remember: Always verify cron output logs after creating a schedule.",
            "practice": "Command editing the current user's crontab?",
            "solution": "crontab -e"
          }
        ],
        "practicalTask": {
          "title": "Scheduling Jobs (cron & systemd timers) Practice",
          "goal": "Experiment with Scheduling Jobs (cron & systemd timers) in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Scheduling Jobs (cron & systemd timers) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# crontab -e  ->  0 3 * * 0 /usr/local/bin/cleanup.sh\n# Or systemd .timer units for randomized logging & dependency ordering",
          "expected": "Runs weekly Sunday 3:00 AM cleanup."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Scheduling Jobs (cron & systemd timers)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always verify cron output logs after creating a schedule.",
              "Forgetting that cron jobs have minimal environment variables.",
              "Skip testing edge cases and assume defaults handle Scheduling Jobs (cron & systemd timers)",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always verify cron output logs after creating a schedule."
          }
        ]
      },
      {
        "title": "13. Archiving & Remote Sync (tar & rsync)",
        "summary": "Back up directories efficiently over SSH using delta transfers.",
        "lessons": [
          {
            "title": "Archiving & Remote Sync (tar & rsync)",
            "overview": "Back up directories efficiently over SSH using delta transfers.",
            "why": "Archiving & Remote Sync (tar & rsync) is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: rsync resumes interrupted copies and minimizes bandwidth.",
            "steps": [
              "Start with the core goal: Back up directories efficiently over SSH using delta transfers.",
              "Study the standard syntax pattern (`# tar -czf backup.tar.gz ./site`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Compresses archives and transfers only changed file chunks via rsync.`).",
              "Avoid common pitfalls (Using `rsync --delete` without testing `--dry-run` (`-n`) first!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# tar -czf backup.tar.gz ./site",
            "examples": [
              {
                "title": "Archiving & Remote Sync (tar & rsync) — Simple Example",
                "lang": "Linux Admin",
                "code": "# tar -czf backup.tar.gz ./site\n# rsync -avz --delete ./dist/ user@server:/var/www/site/",
                "output": "Compresses archives and transfers only changed file chunks via rsync.",
                "lineByLine": [
                  "Line 1 (Comment): tar -czf backup.tar.gz ./site",
                  "Line 2 (Comment): rsync -avz --delete ./dist/ user@server:/var/www/site/",
                  "Key takeaway: rsync resumes interrupted copies and minimizes bandwidth."
                ]
              }
            ],
            "useCases": [
              "Applying Archiving & Remote Sync (tar & rsync) in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Using `rsync --delete` without testing `--dry-run` (`-n`) first!. Fix: Always run `rsync -avzn` dry-run before `--delete`."
            ],
            "bestPractices": [
              "Always run `rsync -avzn` dry-run before `--delete`."
            ],
            "recap": "Archiving & Remote Sync (tar & rsync) lets you back up directories efficiently over ssh using delta transfers in Linux Administration. Key rule to remember: Always run `rsync -avzn` dry-run before `--delete`.",
            "practice": "rsync flag previewing file changes without modifying anything?",
            "solution": "-n (--dry-run)"
          }
        ],
        "practicalTask": {
          "title": "Archiving & Remote Sync (tar & rsync) Practice",
          "goal": "Experiment with Archiving & Remote Sync (tar & rsync) in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Archiving & Remote Sync (tar & rsync) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# tar -czf backup.tar.gz ./site\n# rsync -avz --delete ./dist/ user@server:/var/www/site/",
          "expected": "Compresses archives and transfers only changed file chunks via rsync."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Archiving & Remote Sync (tar & rsync)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always run `rsync -avzn` dry-run before `--delete`.",
              "Using `rsync --delete` without testing `--dry-run` (`-n`) first!.",
              "Skip testing edge cases and assume defaults handle Archiving & Remote Sync (tar & rsync)",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always run `rsync -avzn` dry-run before `--delete`."
          }
        ]
      },
      {
        "title": "14. Reverse Proxies with Nginx",
        "summary": "Terminate HTTPS and proxy traffic safely to local Node/Python apps.",
        "lessons": [
          {
            "title": "Reverse Proxies with Nginx",
            "overview": "Terminate HTTPS and proxy traffic safely to local Node/Python apps.",
            "why": "Reverse Proxies with Nginx is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Keeps Node/Python apps bound safely to 127.0.0.1 behind Nginx TLS & rate limits.",
            "steps": [
              "Start with the core goal: Terminate HTTPS and proxy traffic safely to local Node/Python apps.",
              "Study the standard syntax pattern (`# location /api/ {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Forwards external port 443 traffic securely to internal app port 3001.`).",
              "Avoid common pitfalls (Exposing raw unencrypted dev ports publicly without TLS or Nginx), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# location /api/ {",
            "examples": [
              {
                "title": "Reverse Proxies with Nginx — Simple Example",
                "lang": "Linux Admin",
                "code": "# location /api/ {\n#   proxy_pass http://127.0.0.1:3001;\n#   proxy_set_header Host $host;\n# }",
                "output": "Forwards external port 443 traffic securely to internal app port 3001.",
                "lineByLine": [
                  "Line 1 (Comment): location /api/ {",
                  "Line 2 (Comment): proxy_pass http://127.0.0.1:3001;",
                  "Line 3 (Comment): proxy_set_header Host $host;",
                  "Line 4 (Comment): }",
                  "Key takeaway: Keeps Node/Python apps bound safely to 127.0.0.1 behind Nginx TLS & rate limits."
                ]
              }
            ],
            "useCases": [
              "Applying Reverse Proxies with Nginx in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Exposing raw unencrypted dev ports publicly without TLS or Nginx. Fix: Test config syntax with `sudo nginx -t` before `systemctl reload nginx`."
            ],
            "bestPractices": [
              "Test config syntax with `sudo nginx -t` before `systemctl reload nginx`."
            ],
            "recap": "Reverse Proxies with Nginx lets you terminate https and proxy traffic safely to local node/python apps in Linux Administration. Key rule to remember: Test config syntax with `sudo nginx -t` before `systemctl reload nginx`.",
            "practice": "Command testing Nginx config before reloading?",
            "solution": "sudo nginx -t"
          }
        ],
        "practicalTask": {
          "title": "Reverse Proxies with Nginx Practice",
          "goal": "Experiment with Reverse Proxies with Nginx in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Reverse Proxies with Nginx behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# location /api/ {\n#   proxy_pass http://127.0.0.1:3001;\n#   proxy_set_header Host $host;\n# }",
          "expected": "Forwards external port 443 traffic securely to internal app port 3001."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Reverse Proxies with Nginx), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test config syntax with `sudo nginx -t` before `systemctl reload nginx`.",
              "Exposing raw unencrypted dev ports publicly without TLS or Nginx.",
              "Skip testing edge cases and assume defaults handle Reverse Proxies with Nginx",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test config syntax with `sudo nginx -t` before `systemctl reload nginx`."
          }
        ]
      },
      {
        "title": "15. Troubleshooting & Performance Triage (USE Method)",
        "summary": "Diagnose CPU, Memory, Disk I/O, and Network bottlenecks systematically.",
        "lessons": [
          {
            "title": "Troubleshooting & Performance Triage (USE Method)",
            "overview": "Diagnose CPU, Memory, Disk I/O, and Network bottlenecks systematically.",
            "why": "Troubleshooting & Performance Triage (USE Method) is an essential building block in Linux Administration. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Checking `dmesg -T` reveals hardware/OOM killer events immediately.",
            "steps": [
              "Start with the core goal: Diagnose CPU, Memory, Disk I/O, and Network bottlenecks systematically.",
              "Study the standard syntax pattern (`# uptime (load avg) | vmstat 1 | iostat -xz 1 | dmesg -T | tail -20`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Pinpoints root causes quickly during live incidents.`).",
              "Avoid common pitfalls (Guessing and rebooting servers before checking `dmesg`, `df -h`, and `free -h`), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# uptime (load avg) | vmstat 1 | iostat -xz 1 | dmesg -T | tail -20",
            "examples": [
              {
                "title": "Troubleshooting & Performance Triage (USE Method) — Simple Example",
                "lang": "Linux Admin",
                "code": "# uptime (load avg) | vmstat 1 | iostat -xz 1 | dmesg -T | tail -20\n# Check Utilization, Saturation, and Errors across CPU/RAM/Disk/Net",
                "output": "Pinpoints root causes quickly during live incidents.",
                "lineByLine": [
                  "Line 1 (Comment): uptime (load avg) | vmstat 1 | iostat -xz 1 | dmesg -T | tail -20",
                  "Line 2 (Comment): Check Utilization, Saturation, and Errors across CPU/RAM/Disk/Net",
                  "Key takeaway: Checking `dmesg -T` reveals hardware/OOM killer events immediately."
                ]
              }
            ],
            "useCases": [
              "Applying Troubleshooting & Performance Triage (USE Method) in day-to-day Linux Administration development",
              "Packaging applications cleanly inside reproducible containers and automated CI/CD workflows",
              "Managing branches, configuration manifests, and server services without manual fragile edits"
            ],
            "commonErrors": [
              "Guessing and rebooting servers before checking `dmesg`, `df -h`, and `free -h`. Fix: Document incidents and automate fixes so the same outage never repeats."
            ],
            "bestPractices": [
              "Document incidents and automate fixes so the same outage never repeats."
            ],
            "recap": "Troubleshooting & Performance Triage (USE Method) lets you diagnose cpu, memory, disk i/o, and network bottlenecks systematically in Linux Administration. Key rule to remember: Document incidents and automate fixes so the same outage never repeats.",
            "practice": "Kernel ring buffer command revealing OOM-killer events?",
            "solution": "dmesg -T"
          }
        ],
        "practicalTask": {
          "title": "Troubleshooting & Performance Triage (USE Method) Practice",
          "goal": "Experiment with Troubleshooting & Performance Triage (USE Method) in Linux Admin.",
          "steps": [
            "Read the lesson overview and trace how Troubleshooting & Performance Triage (USE Method) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# uptime (load avg) | vmstat 1 | iostat -xz 1 | dmesg -T | tail -20\n# Check Utilization, Saturation, and Errors across CPU/RAM/Disk/Net",
          "expected": "Pinpoints root causes quickly during live incidents."
        },
        "quiz": [
          {
            "q": "In Linux Administration (Troubleshooting & Performance Triage (USE Method)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Document incidents and automate fixes so the same outage never repeats.",
              "Guessing and rebooting servers before checking `dmesg`, `df -h`, and `free -h`.",
              "Skip testing edge cases and assume defaults handle Troubleshooting & Performance Triage (USE Method)",
              "Copy code blindly without checking Linux Administration output or types"
            ],
            "answer": 0,
            "explain": "Correct! Document incidents and automate fixes so the same outage never repeats."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Hardened Linux Web Server Runbook",
        "difficulty": "Intermediate",
        "description": "Document and script basic Ubuntu/Debian server setup: non-root sudo user, UFW firewall, and Nginx status check.",
        "skills": [
          "UFW Firewall",
          "SSH Keys",
          "systemd",
          "Permissions"
        ],
        "requirements": [
          "Allow only ports 22, 80, 443 in UFW.",
          "Disable password SSH login after key verification."
        ],
        "setup": "Local Ubuntu VM or WSL.",
        "plan": [
          "Configure ufw allow OpenSSH && ufw allow 'Nginx Full'.",
          "Verify ufw status."
        ],
        "starterCode": "sudo ufw allow 22/tcp && sudo ufw allow 80,443/tcp && sudo ufw enable",
        "explanation": "Always allow SSH (22) BEFORE enabling UFW so you don't lock yourself out.",
        "expectedResult": "Clean server hardening checklist.",
        "extensions": [
          "Add fail2ban config."
        ]
      }
    ]
  }
});
