window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};
Object.assign(window.TECHSPACE_COURSES, {
  "sql": {
    "id": "sql",
    "title": "SQL",
    "category": "Databases",
    "difficulty": "Beginner",
    "intro": "SQL (Structured Query Language) is the universal language for modeling, querying, joining, and aggregating data in relational databases.",
    "prerequisites": [
      "None"
    ],
    "outcomes": [
      "Design normalized tables with PRIMARY KEY and FOREIGN KEY constraints",
      "Write SELECT, WHERE, JOIN, GROUP BY, HAVING, and CTE queries",
      "Prevent SQL injection with parameterized queries and speed up reads with indexes"
    ],
    "modules": [
      {
        "title": "1. Introduction to Relational Databases & SQL",
        "summary": "Understand tables, rows, columns, and how SQL talks to relational engines.",
        "lessons": [
          {
            "title": "What is SQL and a Relational Table",
            "overview": "SQL stores information in structured tables of rows (records) and columns (attributes).",
            "why": "Almost every web app, bank, and analytics tool stores core facts in relational tables.",
            "steps": [
              "Start with the core goal: SQL stores information in structured tables of rows (records) and columns (attributes).",
              "Study the standard syntax pattern (`SELECT 'Hello, SQL!' AS greeting;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, SQL!`).",
              "Avoid common pitfalls (Forgetting the trailing semicolon ';' in CLI tools), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT 'Hello, SQL!' AS greeting;",
            "examples": [
              {
                "title": "What is SQL and a Relational Table Example",
                "lang": "SQL",
                "code": "SELECT 'Hello, SQL!' AS greeting;",
                "output": "Hello, SQL!",
                "lineByLine": [
                  "Line 1 (`SELECT 'Hello, SQL!' AS greeting;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: AS greeting names the output column."
                ]
              }
            ],
            "useCases": [
              "Applying What is SQL and a Relational Table in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting the trailing semicolon ';' in CLI tools. Fix: Use lowercase snake_case for table and column names."
            ],
            "bestPractices": [
              "Use lowercase snake_case for table and column names."
            ],
            "recap": "What is SQL and a Relational Table helps you structure and query SQL data accurately.",
            "practice": "Write a SELECT query returning your name.",
            "solution": "SELECT 'Asha' AS student_name;"
          },
          {
            "title": "Primary Keys and Data Types",
            "overview": "Every table needs a PRIMARY KEY column that uniquely identifies each row.",
            "why": "Primary keys prevent duplicate records and let other tables link safely.",
            "steps": [
              "Start with the core goal: Every table needs a PRIMARY KEY column that uniquely identifies each row.",
              "Study the standard syntax pattern (`CREATE TABLE users (id INT PRIMARY KEY, name TEXT);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Table 'users' created.`).",
              "Avoid common pitfalls (Trying to insert two rows with the same id), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CREATE TABLE users (id INT PRIMARY KEY, name TEXT);",
            "examples": [
              {
                "title": "Primary Keys and Data Types Example",
                "lang": "SQL",
                "code": "CREATE TABLE users (id INT PRIMARY KEY, name TEXT NOT NULL);",
                "output": "Table 'users' created.",
                "lineByLine": [
                  "Line 1 (`CREATE TABLE users (id INT PRIMARY KEY, name TEXT NOT NULL);`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: NOT NULL stops empty names from being saved."
                ]
              }
            ],
            "useCases": [
              "Applying Primary Keys and Data Types in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Trying to insert two rows with the same id. Fix: Prefer integer or UUID primary keys over mutable emails."
            ],
            "bestPractices": [
              "Prefer integer or UUID primary keys over mutable emails."
            ],
            "recap": "Primary Keys and Data Types helps you structure and query SQL data accurately.",
            "practice": "Create a books table with id and title.",
            "solution": "CREATE TABLE books (id INT PRIMARY KEY, title TEXT NOT NULL);"
          }
        ],
        "practicalTask": {
          "title": "Introduction to Relational Databases & SQL Practice",
          "goal": "Apply Introduction to Relational Databases & SQL in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how What is SQL and a Relational Table behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT 'Hello, SQL!' AS greeting;",
          "expected": "Hello, SQL!"
        },
        "quiz": [
          {
            "q": "Which constraint ensures every row has a unique identifier?",
            "options": [
              "NOT NULL",
              "PRIMARY KEY",
              "ORDER BY"
            ],
            "answer": 1,
            "explanation": "PRIMARY KEY enforces uniqueness and non-null values."
          }
        ]
      },
      {
        "title": "2. Creating & Altering Tables (DDL)",
        "summary": "Create, modify, and safely drop database schemas.",
        "lessons": [
          {
            "title": "CREATE TABLE and Constraints",
            "overview": "CREATE TABLE defines columns, types, and rules like UNIQUE, CHECK, and DEFAULT.",
            "why": "Database constraints catch bad data even if a bug slips past your app code.",
            "steps": [
              "Start with the core goal: CREATE TABLE defines columns, types, and rules like UNIQUE, CHECK, and DEFAULT.",
              "Study the standard syntax pattern (`CREATE TABLE tasks (id INT PRIMARY KEY, done BOOLEAN DEFAULT FALSE);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Table created; negative prices are rejected.`).",
              "Avoid common pitfalls (Omitting constraints and cleaning corrupted rows later), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CREATE TABLE tasks (id INT PRIMARY KEY, done BOOLEAN DEFAULT FALSE);",
            "examples": [
              {
                "title": "CREATE TABLE and Constraints Example",
                "lang": "SQL",
                "code": "CREATE TABLE items (id INT PRIMARY KEY, price INT CHECK (price >= 0));",
                "output": "Table created; negative prices are rejected.",
                "lineByLine": [
                  "Line 1 (`CREATE TABLE items (id INT PRIMARY KEY, price INT CHECK (price >= 0));`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: CHECK (price >= 0) blocks invalid negative prices."
                ]
              }
            ],
            "useCases": [
              "Applying CREATE TABLE and Constraints in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Omitting constraints and cleaning corrupted rows later. Fix: Keep schema changes in numbered migration files."
            ],
            "bestPractices": [
              "Keep schema changes in numbered migration files."
            ],
            "recap": "CREATE TABLE and Constraints helps you structure and query SQL data accurately.",
            "practice": "Add a UNIQUE constraint to email.",
            "solution": "CREATE TABLE users (id INT PRIMARY KEY, email TEXT UNIQUE);"
          },
          {
            "title": "ALTER TABLE and DROP TABLE",
            "overview": "ALTER TABLE adds or renames columns on an existing table; DROP TABLE deletes it.",
            "why": "Applications evolve, so you need to add columns without losing existing rows.",
            "steps": [
              "Start with the core goal: ALTER TABLE adds or renames columns on an existing table; DROP TABLE deletes it.",
              "Study the standard syntax pattern (`ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'student';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Existing rows receive active = 1.`).",
              "Avoid common pitfalls (Running DROP TABLE in production without a backup), then try the Practice Exercise below before moving on."
            ],
            "syntax": "ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'student';",
            "examples": [
              {
                "title": "ALTER TABLE and DROP TABLE Example",
                "lang": "SQL",
                "code": "ALTER TABLE users ADD COLUMN active INT DEFAULT 1;",
                "output": "Existing rows receive active = 1.",
                "lineByLine": [
                  "Line 1 (`ALTER TABLE users ADD COLUMN active INT DEFAULT 1;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: DEFAULT fills existing rows cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying ALTER TABLE and DROP TABLE in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Running DROP TABLE in production without a backup. Fix: Use IF EXISTS with DROP TABLE."
            ],
            "bestPractices": [
              "Use IF EXISTS with DROP TABLE."
            ],
            "recap": "ALTER TABLE and DROP TABLE helps you structure and query SQL data accurately.",
            "practice": "Add a bio TEXT column to users.",
            "solution": "ALTER TABLE users ADD COLUMN bio TEXT;"
          }
        ],
        "practicalTask": {
          "title": "Creating & Altering Tables (DDL) Practice",
          "goal": "Apply Creating & Altering Tables (DDL) in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how CREATE TABLE and Constraints behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "CREATE TABLE items (id INT PRIMARY KEY, price INT CHECK (price >= 0));",
          "expected": "Table created; negative prices are rejected."
        },
        "quiz": [
          {
            "q": "In SQL (Creating & Altering Tables (DDL)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep schema changes in numbered migration files.",
              "Omitting constraints and cleaning corrupted rows later.",
              "Skip testing edge cases and assume defaults handle Creating & Altering Tables (DDL)",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep schema changes in numbered migration files."
          }
        ]
      },
      {
        "title": "3. Inserting, Updating & Deleting Data (DML)",
        "summary": "Perform safe CRUD writes with INSERT, UPDATE, and DELETE.",
        "lessons": [
          {
            "title": "INSERT INTO Single and Multiple Rows",
            "overview": "INSERT INTO adds new rows into a table by listing column names and values.",
            "why": "Listing columns explicitly protects your query if table columns are reordered later.",
            "steps": [
              "Start with the core goal: INSERT INTO adds new rows into a table by listing column names and values.",
              "Study the standard syntax pattern (`INSERT INTO users (id, name) VALUES (1, 'Asha');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`2 rows inserted.`).",
              "Avoid common pitfalls (Using double quotes \"Asha\" instead of single quotes 'Asha'), then try the Practice Exercise below before moving on."
            ],
            "syntax": "INSERT INTO users (id, name) VALUES (1, 'Asha');",
            "examples": [
              {
                "title": "INSERT INTO Single and Multiple Rows Example",
                "lang": "SQL",
                "code": "INSERT INTO students (id, name, score) VALUES (1, 'Asha', 90), (2, 'Ravi', 85);",
                "output": "2 rows inserted.",
                "lineByLine": [
                  "Line 1 (`INSERT INTO students (id, name, score) VALUES (1, 'Asha', 90), (2, 'Ravi', 85);`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Multi-row VALUES inserts faster in one statement."
                ]
              }
            ],
            "useCases": [
              "Applying INSERT INTO Single and Multiple Rows in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using double quotes \"Asha\" instead of single quotes 'Asha'."
            ],
            "bestPractices": [
              "Always list column names explicitly in INSERT."
            ],
            "recap": "INSERT INTO Single and Multiple Rows helps you structure and query SQL data accurately.",
            "practice": "Insert one student named Meera with score 95.",
            "solution": "INSERT INTO students (id, name, score) VALUES (3, 'Meera', 95);"
          },
          {
            "title": "UPDATE and DELETE with WHERE",
            "overview": "UPDATE changes existing rows and DELETE removes rows matching a WHERE filter.",
            "why": "Omitting WHERE updates or deletes EVERY row in the entire table!",
            "steps": [
              "Start with the core goal: UPDATE changes existing rows and DELETE removes rows matching a WHERE filter.",
              "Study the standard syntax pattern (`UPDATE students SET score = 95 WHERE id = 1;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1 row updated, 0 rows deleted.`).",
              "Avoid common pitfalls (Running DELETE FROM students; without a WHERE clause), then try the Practice Exercise below before moving on."
            ],
            "syntax": "UPDATE students SET score = 95 WHERE id = 1;",
            "examples": [
              {
                "title": "UPDATE and DELETE with WHERE Example",
                "lang": "SQL",
                "code": "UPDATE students SET score = score + 5 WHERE id = 2;\nDELETE FROM students WHERE id = 99;",
                "output": "1 row updated, 0 rows deleted.",
                "lineByLine": [
                  "Line 1 (`UPDATE students SET score = score + 5 WHERE id = 2;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`DELETE FROM students WHERE id = 99;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: WHERE targets only the intended id."
                ]
              }
            ],
            "useCases": [
              "Applying UPDATE and DELETE with WHERE in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Running DELETE FROM students; without a WHERE clause. Fix: Test your WHERE filter using SELECT first."
            ],
            "bestPractices": [
              "Test your WHERE filter using SELECT first."
            ],
            "recap": "UPDATE and DELETE with WHERE helps you structure and query SQL data accurately.",
            "practice": "Set score to 100 for student id 3.",
            "solution": "UPDATE students SET score = 100 WHERE id = 3;"
          }
        ],
        "practicalTask": {
          "title": "Inserting, Updating & Deleting Data (DML) Practice",
          "goal": "Apply Inserting, Updating & Deleting Data (DML) in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how INSERT INTO Single and Multiple Rows behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "INSERT INTO students (id, name, score) VALUES (1, 'Asha', 90), (2, 'Ravi', 85);",
          "expected": "2 rows inserted."
        },
        "quiz": [
          {
            "q": "In SQL (Inserting, Updating & Deleting Data (DML)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always list column names explicitly in INSERT.",
              "Using double quotes \"Asha\" instead of single quotes 'Asha'.",
              "Skip testing edge cases and assume defaults handle Inserting, Updating & Deleting Data (DML)",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always list column names explicitly in INSERT."
          }
        ]
      },
      {
        "title": "4. Querying & Filtering with SELECT and WHERE",
        "summary": "Retrieve specific columns and filter rows cleanly.",
        "lessons": [
          {
            "title": "SELECT, WHERE, AND, OR & IN",
            "overview": "SELECT picks columns; WHERE keeps only rows satisfying conditions.",
            "why": "Fetching only needed columns saves bandwidth and memory.",
            "steps": [
              "Start with the core goal: SELECT picks columns; WHERE keeps only rows satisfying conditions.",
              "Study the standard syntax pattern (`SELECT name, score FROM students WHERE score >= 80;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns matching student names.`).",
              "Avoid common pitfalls (Mixing AND and OR without parentheses (AND binds tighter than OR)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT name, score FROM students WHERE score >= 80;",
            "examples": [
              {
                "title": "SELECT, WHERE, AND, OR & IN Example",
                "lang": "SQL",
                "code": "SELECT name FROM students WHERE track IN ('AI', 'Web') AND score >= 80;",
                "output": "Returns matching student names.",
                "lineByLine": [
                  "Line 1 (`SELECT name FROM students WHERE track IN ('AI', 'Web') AND score >= 80;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: IN checks membership cleanly across a list."
                ]
              }
            ],
            "useCases": [
              "Applying SELECT, WHERE, AND, OR & IN in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Mixing AND and OR without parentheses (AND binds tighter than OR). Fix: Always group OR conditions inside parentheses (...)."
            ],
            "bestPractices": [
              "Always group OR conditions inside parentheses (...)."
            ],
            "recap": "SELECT, WHERE, AND, OR & IN helps you structure and query SQL data accurately.",
            "practice": "Select students whose score is 90 or 100.",
            "solution": "SELECT name FROM students WHERE score IN (90, 100);"
          },
          {
            "title": "Pattern Matching with LIKE and BETWEEN",
            "overview": "LIKE matches text wildcards (% for any chars, _ for 1 char); BETWEEN checks inclusive ranges.",
            "why": "Search bars and date-range filters rely on LIKE and BETWEEN.",
            "steps": [
              "Start with the core goal: LIKE matches text wildcards (% for any chars, _ for 1 char); BETWEEN checks inclusive ranges.",
              "Study the standard syntax pattern (`SELECT name FROM courses WHERE title LIKE '%SQL%';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns students scoring 80 through 95 inclusive.`).",
              "Avoid common pitfalls (Forgetting that LIKE is case-sensitive in some engines (PostgreSQL uses ILIKE)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT name FROM courses WHERE title LIKE '%SQL%';",
            "examples": [
              {
                "title": "Pattern Matching with LIKE and BETWEEN Example",
                "lang": "SQL",
                "code": "SELECT name, score FROM students WHERE score BETWEEN 80 AND 95;",
                "output": "Returns students scoring 80 through 95 inclusive.",
                "lineByLine": [
                  "Line 1 (`SELECT name, score FROM students WHERE score BETWEEN 80 AND 95;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: BETWEEN includes both endpoints 80 and 95."
                ]
              }
            ],
            "useCases": [
              "Applying Pattern Matching with LIKE and BETWEEN in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting that LIKE is case-sensitive in some engines (PostgreSQL uses ILIKE). Fix: Put leading wildcards '%term' only when needed since they bypass B-Tree indexes."
            ],
            "bestPractices": [
              "Put leading wildcards '%term' only when needed since they bypass B-Tree indexes."
            ],
            "recap": "Pattern Matching with LIKE and BETWEEN helps you structure and query SQL data accurately.",
            "practice": "Find names starting with 'A'.",
            "solution": "SELECT name FROM students WHERE name LIKE 'A%';"
          }
        ],
        "practicalTask": {
          "title": "Querying & Filtering with SELECT and WHERE Practice",
          "goal": "Apply Querying & Filtering with SELECT and WHERE in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how SELECT, WHERE, AND, OR & IN behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT name FROM students WHERE track IN ('AI', 'Web') AND score >= 80;",
          "expected": "Returns matching student names."
        },
        "quiz": [
          {
            "q": "In SQL (Querying & Filtering with SELECT and WHERE), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always group OR conditions inside parentheses (...).",
              "Mixing AND and OR without parentheses (AND binds tighter than OR).",
              "Skip testing edge cases and assume defaults handle Querying & Filtering with SELECT and WHERE",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always group OR conditions inside parentheses (...)."
          }
        ]
      },
      {
        "title": "5. Sorting, Limiting & Removing Duplicates",
        "summary": "Order results, paginate pages, and deduplicate with DISTINCT.",
        "lessons": [
          {
            "title": "ORDER BY, LIMIT and OFFSET",
            "overview": "ORDER BY sorts rows ASC or DESC; LIMIT caps how many rows return.",
            "why": "Leaderboards, recent posts, and paginated tables depend on ORDER BY + LIMIT.",
            "steps": [
              "Start with the core goal: ORDER BY sorts rows ASC or DESC; LIMIT caps how many rows return.",
              "Study the standard syntax pattern (`SELECT name, score FROM students ORDER BY score DESC LIMIT 3;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Top 5 students ordered by highest score, tie-broken A–Z.`).",
              "Avoid common pitfalls (Using LIMIT without ORDER BY (row order is not guaranteed!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT name, score FROM students ORDER BY score DESC LIMIT 3;",
            "examples": [
              {
                "title": "ORDER BY, LIMIT and OFFSET Example",
                "lang": "SQL",
                "code": "SELECT name, score FROM students ORDER BY score DESC, name ASC LIMIT 5;",
                "output": "Top 5 students ordered by highest score, tie-broken A–Z.",
                "lineByLine": [
                  "Line 1 (`SELECT name, score FROM students ORDER BY score DESC, name ASC LIMIT 5;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Multiple ORDER BY columns resolve ties deterministically."
                ]
              }
            ],
            "useCases": [
              "Applying ORDER BY, LIMIT and OFFSET in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using LIMIT without ORDER BY (row order is not guaranteed!). Fix: Always pair LIMIT with an explicit ORDER BY."
            ],
            "bestPractices": [
              "Always pair LIMIT with an explicit ORDER BY."
            ],
            "recap": "ORDER BY, LIMIT and OFFSET helps you structure and query SQL data accurately.",
            "practice": "Show the 2 lowest-scoring students.",
            "solution": "SELECT name, score FROM students ORDER BY score ASC LIMIT 2;"
          },
          {
            "title": "SELECT DISTINCT",
            "overview": "DISTINCT removes duplicate rows from query results.",
            "why": "Useful when listing unique countries, tags, or categories present in a table.",
            "steps": [
              "Start with the core goal: DISTINCT removes duplicate rows from query results.",
              "Study the standard syntax pattern (`SELECT DISTINCT track FROM students;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`AI`).",
              "Avoid common pitfalls (Thinking DISTINCT applies to only one column when selecting multiple columns), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT DISTINCT track FROM students;",
            "examples": [
              {
                "title": "SELECT DISTINCT Example",
                "lang": "SQL",
                "code": "SELECT DISTINCT track FROM students ORDER BY track;",
                "output": "AI\nWeb",
                "lineByLine": [
                  "Line 1 (`SELECT DISTINCT track FROM students ORDER BY track;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Returns each unique track once."
                ]
              }
            ],
            "useCases": [
              "Applying SELECT DISTINCT in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Thinking DISTINCT applies to only one column when selecting multiple columns. Fix: Use GROUP BY when you also want counts per unique value."
            ],
            "bestPractices": [
              "Use GROUP BY when you also want counts per unique value."
            ],
            "recap": "SELECT DISTINCT helps you structure and query SQL data accurately.",
            "practice": "List unique scores in students.",
            "solution": "SELECT DISTINCT score FROM students;"
          }
        ],
        "practicalTask": {
          "title": "Sorting, Limiting & Removing Duplicates Practice",
          "goal": "Apply Sorting, Limiting & Removing Duplicates in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how ORDER BY, LIMIT and OFFSET behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT name, score FROM students ORDER BY score DESC, name ASC LIMIT 5;",
          "expected": "Top 5 students ordered by highest score, tie-broken A–Z."
        },
        "quiz": [
          {
            "q": "In SQL (Sorting, Limiting & Removing Duplicates), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always pair LIMIT with an explicit ORDER BY.",
              "Using LIMIT without ORDER BY (row order is not guaranteed!).",
              "Skip testing edge cases and assume defaults handle Sorting, Limiting & Removing Duplicates",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always pair LIMIT with an explicit ORDER BY."
          }
        ]
      },
      {
        "title": "6. Aggregate Functions, GROUP BY & HAVING",
        "summary": "Summarize metrics per category using COUNT, SUM, AVG, MIN, MAX.",
        "lessons": [
          {
            "title": "SELECT, WHERE, ORDER BY & Aggregates",
            "overview": "SQL queries declare WHAT data you want; the query planner determines HOW to scan indexes and rows efficiently.",
            "why": "Every backend engineer and data analyst relies on SQL to retrieve accurate filtered slices from millions of rows.",
            "steps": [
              "Select explicit column names instead of SELECT *.",
              "Filter rows with WHERE before grouping.",
              "Filter grouped aggregates with HAVING."
            ],
            "syntax": "SELECT dept, COUNT(*), AVG(marks)\nFROM students\nWHERE active = 1\nGROUP BY dept\nHAVING COUNT(*) >= 2;",
            "examples": [
              {
                "title": "Student Analytics Query",
                "lang": "SQL",
                "code": "CREATE TABLE students (id INT PRIMARY KEY, name TEXT NOT NULL, track TEXT, score INT);\nINSERT INTO students VALUES (1, 'Asha', 'AI', 92), (2, 'Ravi', 'Web', 78), (3, 'Meera', 'AI', 88);\n\nSELECT track, COUNT(*) AS learners, ROUND(AVG(score), 1) AS avg_score\nFROM students\nGROUP BY track\nORDER BY avg_score DESC;",
                "output": "track | learners | avg_score\nAI    | 2        | 90.0\nWeb   | 1        | 78.0",
                "lineByLine": [
                  "GROUP BY collapses rows sharing the same track.",
                  "ORDER BY avg_score DESC puts highest-performing tracks first."
                ]
              }
            ],
            "useCases": [
              "Application backends",
              "Business intelligence dashboards",
              "Financial reporting"
            ],
            "commonErrors": [
              "Using WHERE COUNT(*) > 1 instead of HAVING COUNT(*) > 1."
            ],
            "bestPractices": [
              "Always wrap mutations in transactions and parameterize external inputs."
            ],
            "recap": "WHERE filters individual rows; GROUP BY + HAVING aggregate and filter groups.",
            "practice": "Write a SQL query selecting names of students with score BETWEEN 80 AND 95.",
            "solution": "SELECT name FROM students WHERE score BETWEEN 80 AND 95;"
          },
          {
            "title": "Filtering Groups with HAVING",
            "overview": "HAVING filters groups AFTER GROUP BY calculates aggregates.",
            "why": "Lets you ask questions like 'which departments have more than 5 students?'.",
            "steps": [
              "Start with the core goal: HAVING filters groups AFTER GROUP BY calculates aggregates.",
              "Study the standard syntax pattern (`SELECT track, COUNT(*) FROM students GROUP BY track HAVING COUNT(*) >= 2;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns only tracks averaging 85+.`).",
              "Avoid common pitfalls (Putting non-aggregate row filters in HAVING when WHERE would filter earlier and faster), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT track, COUNT(*) FROM students GROUP BY track HAVING COUNT(*) >= 2;",
            "examples": [
              {
                "title": "Filtering Groups with HAVING Example",
                "lang": "SQL",
                "code": "SELECT track, AVG(score) AS avg_s FROM students GROUP BY track HAVING AVG(score) >= 85;",
                "output": "Returns only tracks averaging 85+.",
                "lineByLine": [
                  "Line 1 (`SELECT track, AVG(score) AS avg_s FROM students GROUP BY track HAVING AVG(score) >= 85;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: HAVING runs after GROUP BY."
                ]
              }
            ],
            "useCases": [
              "Applying Filtering Groups with HAVING in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Putting non-aggregate row filters in HAVING when WHERE would filter earlier and faster. Fix: Filter individual rows with WHERE first, then HAVING."
            ],
            "bestPractices": [
              "Filter individual rows with WHERE first, then HAVING."
            ],
            "recap": "Filtering Groups with HAVING helps you structure and query SQL data accurately.",
            "practice": "Show tracks with at least 3 learners.",
            "solution": "SELECT track FROM students GROUP BY track HAVING COUNT(*) >= 3;"
          }
        ],
        "practicalTask": {
          "title": "Aggregate Functions, GROUP BY & HAVING Practice",
          "goal": "Apply Aggregate Functions, GROUP BY & HAVING in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how SELECT, WHERE, ORDER BY & Aggregates behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "CREATE TABLE students (id INT PRIMARY KEY, name TEXT NOT NULL, track TEXT, score INT);\nINSERT INTO students VALUES (1, 'Asha', 'AI', 92), (2, 'Ravi', 'Web', 78), (3, 'Meera', 'AI', 88);\n\nSELECT track, COUNT(*) AS learners, ROUND(AVG(score), 1) AS avg_score\nFROM students\nGROUP BY track\nORDER BY avg_score DESC;",
          "expected": "track | learners | avg_score\nAI    | 2        | 90.0\nWeb   | 1        | 78.0"
        },
        "quiz": [
          {
            "q": "In SQL (Aggregate Functions, GROUP BY & HAVING), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always wrap mutations in transactions and parameterize external inputs.",
              "Using WHERE COUNT(*) > 1 instead of HAVING COUNT(*) > 1.",
              "Skip testing edge cases and assume defaults handle Aggregate Functions, GROUP BY & HAVING",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always wrap mutations in transactions and parameterize external inputs."
          }
        ]
      },
      {
        "title": "7. NULL Handling & Conditional CASE",
        "summary": "Handle missing values safely and compute conditional labels.",
        "lessons": [
          {
            "title": "IS NULL, IS NOT NULL & COALESCE",
            "overview": "NULL means missing or unknown—never compare it with = NULL; use IS NULL.",
            "why": "In SQL, 5 = NULL is UNKNOWN (falsy), which silently drops rows if you forget IS NULL.",
            "steps": [
              "Start with the core goal: NULL means missing or unknown—never compare it with = NULL; use IS NULL.",
              "Study the standard syntax pattern (`SELECT name, COALESCE(phone, 'N/A') FROM users;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays 'No bio yet' wherever bio is NULL.`).",
              "Avoid common pitfalls (Writing WHERE phone = NULL (always returns 0 rows!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT name, COALESCE(phone, 'N/A') FROM users;",
            "examples": [
              {
                "title": "IS NULL, IS NOT NULL & COALESCE Example",
                "lang": "SQL",
                "code": "SELECT name, COALESCE(bio, 'No bio yet') AS summary FROM users WHERE email IS NOT NULL;",
                "output": "Displays 'No bio yet' wherever bio is NULL.",
                "lineByLine": [
                  "Line 1 (`SELECT name, COALESCE(bio, 'No bio yet') AS summary FROM users WHERE email IS NOT NULL;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: COALESCE returns the first non-null argument."
                ]
              }
            ],
            "useCases": [
              "Applying IS NULL, IS NOT NULL & COALESCE in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Writing WHERE phone = NULL (always returns 0 rows!). Fix: Use COALESCE for clean default display values."
            ],
            "bestPractices": [
              "Use COALESCE for clean default display values."
            ],
            "recap": "IS NULL, IS NOT NULL & COALESCE helps you structure and query SQL data accurately.",
            "practice": "Find users without an email.",
            "solution": "SELECT name FROM users WHERE email IS NULL;"
          },
          {
            "title": "CASE WHEN Conditional Expressions",
            "overview": "CASE WHEN acts like an inline if/elif/else inside SQL queries.",
            "why": "Categorize numbers into buckets ('Pass'/'Fail' or 'A'/'B'/'C') directly in reports.",
            "steps": [
              "Start with the core goal: CASE WHEN acts like an inline if/elif/else inside SQL queries.",
              "Study the standard syntax pattern (`SELECT name, CASE WHEN score >= 80 THEN 'Honors' ELSE 'Pass' END AS tier FROM students;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha -> A, Ravi -> B`).",
              "Avoid common pitfalls (Forgetting the END keyword at the end of CASE), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT name, CASE WHEN score >= 80 THEN 'Honors' ELSE 'Pass' END AS tier FROM students;",
            "examples": [
              {
                "title": "CASE WHEN Conditional Expressions Example",
                "lang": "SQL",
                "code": "SELECT name,\n  CASE\n    WHEN score >= 90 THEN 'A'\n    WHEN score >= 75 THEN 'B'\n    ELSE 'C'\n  END AS grade\nFROM students;",
                "output": "Asha -> A, Ravi -> B",
                "lineByLine": [
                  "Line 1 (`SELECT name,`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`CASE`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`WHEN score >= 90 THEN 'A'`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`WHEN score >= 75 THEN 'B'`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`ELSE 'C'`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 6 (`END AS grade`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Always include ELSE so unmatched rows don't turn NULL."
                ]
              }
            ],
            "useCases": [
              "Applying CASE WHEN Conditional Expressions in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting the END keyword at the end of CASE. Fix: Keep CASE labels concise and readable."
            ],
            "bestPractices": [
              "Keep CASE labels concise and readable."
            ],
            "recap": "CASE WHEN Conditional Expressions helps you structure and query SQL data accurately.",
            "practice": "Label prices >= 100 as 'Premium' else 'Standard'.",
            "solution": "SELECT CASE WHEN price >= 100 THEN 'Premium' ELSE 'Standard' END FROM items;"
          }
        ],
        "practicalTask": {
          "title": "NULL Handling & Conditional CASE Practice",
          "goal": "Apply NULL Handling & Conditional CASE in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how IS NULL, IS NOT NULL & COALESCE behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT name, COALESCE(bio, 'No bio yet') AS summary FROM users WHERE email IS NOT NULL;",
          "expected": "Displays 'No bio yet' wherever bio is NULL."
        },
        "quiz": [
          {
            "q": "In SQL (NULL Handling & Conditional CASE), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use COALESCE for clean default display values.",
              "Writing WHERE phone = NULL (always returns 0 rows!).",
              "Skip testing edge cases and assume defaults handle NULL Handling & Conditional CASE",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use COALESCE for clean default display values."
          }
        ]
      },
      {
        "title": "8. Relationships & Foreign Keys",
        "summary": "Connect normalized tables cleanly without duplicating facts.",
        "lessons": [
          {
            "title": "One-to-Many & Many-to-Many Design",
            "overview": "Store each entity in its own table and link them via FOREIGN KEY columns.",
            "why": "If a course title changes, updating 1 row in courses updates it for all 1,000 enrollments.",
            "steps": [
              "Start with the core goal: Store each entity in its own table and link them via FOREIGN KEY columns.",
              "Study the standard syntax pattern (`CREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Composite primary key blocks duplicate enrollments.`).",
              "Avoid common pitfalls (Duplicating user names and emails inside every order row), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id));",
            "examples": [
              {
                "title": "One-to-Many & Many-to-Many Design Example",
                "lang": "SQL",
                "code": "CREATE TABLE enrollments (\n  student_id INT REFERENCES students(id),\n  course_id INT REFERENCES courses(id),\n  PRIMARY KEY (student_id, course_id)\n);",
                "output": "Composite primary key blocks duplicate enrollments.",
                "lineByLine": [
                  "Line 1 (`CREATE TABLE enrollments (`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`student_id INT REFERENCES students(id),`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`course_id INT REFERENCES courses(id),`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`PRIMARY KEY (student_id, course_id)`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`);`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Each student can enroll in a course only once."
                ]
              }
            ],
            "useCases": [
              "Applying One-to-Many & Many-to-Many Design in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Duplicating user names and emails inside every order row. Fix: Normalize repeated entity details into referenced tables."
            ],
            "bestPractices": [
              "Normalize repeated entity details into referenced tables."
            ],
            "recap": "One-to-Many & Many-to-Many Design helps you structure and query SQL data accurately.",
            "practice": "Link a comments table to posts(id).",
            "solution": "CREATE TABLE comments (id INT PRIMARY KEY, post_id INT REFERENCES posts(id), body TEXT);"
          },
          {
            "title": "Relationships & Foreign Keys: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind One-to-Many & Many-to-Many Design. Here you practice applying Relationships & Foreign Keys reliably in SQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real SQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (One-to-Many & Many-to-Many Design) in this module",
              "Basic familiarity with running or testing SQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `CREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id));`.",
              "Inspect the typical pitfall developers hit here: Duplicating user names and emails inside every order row. Fix: Normalize repeated entity details into referenced tables.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "CREATE TABLE orders (id INT PRIMARY KEY, user_id INT REFERENCES users(id));",
            "examples": [
              {
                "title": "Applied Relationships & Foreign Keys & Verification in SQL",
                "lang": "SQL",
                "code": "CREATE TABLE enrollments (\n  student_id INT REFERENCES students(id),\n  course_id INT REFERENCES courses(id),\n  PRIMARY KEY (student_id, course_id)\n);\n\n-- Applied check from practice:\nCREATE TABLE comments (id INT PRIMARY KEY, post_id INT REFERENCES posts(id), body TEXT);",
                "output": "Composite primary key blocks duplicate enrollments.",
                "lineByLine": [
                  "Demonstrates combining the core One-to-Many & Many-to-Many Design pattern with verified practice logic.",
                  "Avoids pitfall: Duplicating user names and emails inside every order row. Fix: Normalize repeated entity details into referenced tables.",
                  "Applies best practice cleanly: Normalize repeated entity details into referenced tables."
                ]
              }
            ],
            "useCases": [
              "Applying One-to-Many & Many-to-Many Design in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Duplicating user names and emails inside every order row. Fix: Normalize repeated entity details into referenced tables.",
              "Forgetting to re-test Relationships & Foreign Keys behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Normalize repeated entity details into referenced tables.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Relationships & Foreign Keys syntax with defensive checks, you make your SQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In SQL (Relationships & Foreign Keys), which practice should you follow to avoid common mistakes?",
            "solution": "CREATE TABLE comments (id INT PRIMARY KEY, post_id INT REFERENCES posts(id), body TEXT);"
          }
        ],
        "practicalTask": {
          "title": "Relationships & Foreign Keys Practice",
          "goal": "Apply Relationships & Foreign Keys in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how One-to-Many & Many-to-Many Design behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "CREATE TABLE enrollments (\n  student_id INT REFERENCES students(id),\n  course_id INT REFERENCES courses(id),\n  PRIMARY KEY (student_id, course_id)\n);",
          "expected": "Composite primary key blocks duplicate enrollments."
        },
        "quiz": [
          {
            "q": "In SQL (Relationships & Foreign Keys), which practice should you follow to avoid common mistakes?",
            "options": [
              "Normalize repeated entity details into referenced tables.",
              "Duplicating user names and emails inside every order row.",
              "Skip testing edge cases and assume defaults handle Relationships & Foreign Keys",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Normalize repeated entity details into referenced tables."
          }
        ]
      },
      {
        "title": "9. Table Joins (INNER, LEFT, RIGHT, SELF)",
        "summary": "Combine related rows across two or more tables accurately.",
        "lessons": [
          {
            "title": "INNER JOIN, LEFT JOIN & Foreign Keys",
            "overview": "Relational databases split entities into separate tables linked by keys so facts are stored once without duplication.",
            "why": "INNER JOIN keeps only matching pairs; LEFT JOIN preserves every left-table row even if no match exists on the right.",
            "steps": [
              "Link child.parent_id REFERENCES parent(id).",
              "Use table aliases (s, e) for readability.",
              "Always specify explicit ON join conditions."
            ],
            "syntax": "SELECT s.name, c.title FROM students s LEFT JOIN enrollments e ON e.student_id = s.id LEFT JOIN courses c ON c.id = e.course_id;",
            "examples": [
              {
                "title": "Finding Students Without Enrollments via LEFT JOIN",
                "lang": "SQL",
                "code": "SELECT s.name\nFROM students s\nLEFT JOIN enrollments e ON e.student_id = s.id\nWHERE e.id IS NULL;",
                "output": "Returns every student who has not enrolled in any course yet.",
                "lineByLine": [
                  "Line 1 (`SELECT s.name`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`FROM students s`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`LEFT JOIN enrollments e ON e.student_id = s.id`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`WHERE e.id IS NULL;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: LEFT JOIN fills unmatched right columns with NULL, which WHERE e.id IS NULL detects."
                ]
              }
            ],
            "useCases": [
              "Applying INNER JOIN, LEFT JOIN & Foreign Keys in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Omitting the ON clause, accidentally creating a huge Cartesian CROSS JOIN. Fix: Index foreign key columns for fast join lookups."
            ],
            "bestPractices": [
              "Index foreign key columns for fast join lookups."
            ],
            "recap": "JOINs recombine normalized tables accurately using primary/foreign keys.",
            "practice": "How does INNER JOIN differ from LEFT JOIN?",
            "solution": "INNER JOIN drops unmatched rows; LEFT JOIN keeps all rows from the left table with NULLs on missing right matches."
          },
          {
            "title": "Table Joins (INNER, LEFT, RIGHT, SELF): Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind INNER JOIN, LEFT JOIN & Foreign Keys. Here you practice applying Table Joins (INNER, LEFT, RIGHT, SELF) reliably in SQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real SQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (INNER JOIN, LEFT JOIN & Foreign Keys) in this module",
              "Basic familiarity with running or testing SQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `SELECT s.name, c.title FROM students s LEFT JOIN enrollments e ON e.student_id = s.id LEFT JOIN courses c ON c.id = e.course_id;`.",
              "Inspect the typical pitfall developers hit here: Omitting the ON clause, accidentally creating a huge Cartesian CROSS JOIN. Fix: Index foreign key columns for fast join lookups.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "SELECT s.name, c.title FROM students s LEFT JOIN enrollments e ON e.student_id = s.id LEFT JOIN courses c ON c.id = e.course_id;",
            "examples": [
              {
                "title": "Applied Table Joins (INNER, LEFT, RIGHT, SELF) & Verification in SQL",
                "lang": "SQL",
                "code": "SELECT s.name\nFROM students s\nLEFT JOIN enrollments e ON e.student_id = s.id\nWHERE e.id IS NULL;\n\n-- Applied check from practice:\nINNER JOIN drops unmatched rows; LEFT JOIN keeps all rows from the left table with NULLs on missing right matches.",
                "output": "Returns every student who has not enrolled in any course yet.",
                "lineByLine": [
                  "Demonstrates combining the core INNER JOIN, LEFT JOIN & Foreign Keys pattern with verified practice logic.",
                  "Avoids pitfall: Omitting the ON clause, accidentally creating a huge Cartesian CROSS JOIN. Fix: Index foreign key columns for fast join lookups.",
                  "Applies best practice cleanly: Index foreign key columns for fast join lookups."
                ]
              }
            ],
            "useCases": [
              "Applying INNER JOIN, LEFT JOIN & Foreign Keys in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Omitting the ON clause, accidentally creating a huge Cartesian CROSS JOIN. Fix: Index foreign key columns for fast join lookups.",
              "Forgetting to re-test Table Joins (INNER, LEFT, RIGHT, SELF) behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Index foreign key columns for fast join lookups.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Table Joins (INNER, LEFT, RIGHT, SELF) syntax with defensive checks, you make your SQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In SQL (Table Joins (INNER, LEFT, RIGHT, SELF)), which practice should you follow to avoid common mistakes?",
            "solution": "INNER JOIN drops unmatched rows; LEFT JOIN keeps all rows from the left table with NULLs on missing right matches."
          }
        ],
        "practicalTask": {
          "title": "Table Joins (INNER, LEFT, RIGHT, SELF) Practice",
          "goal": "Apply Table Joins (INNER, LEFT, RIGHT, SELF) in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how INNER JOIN, LEFT JOIN & Foreign Keys behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT s.name\nFROM students s\nLEFT JOIN enrollments e ON e.student_id = s.id\nWHERE e.id IS NULL;",
          "expected": "Returns every student who has not enrolled in any course yet."
        },
        "quiz": [
          {
            "q": "In SQL (Table Joins (INNER, LEFT, RIGHT, SELF)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Index foreign key columns for fast join lookups.",
              "Omitting the ON clause, accidentally creating a huge Cartesian CROSS JOIN.",
              "Skip testing edge cases and assume defaults handle Table Joins (INNER, LEFT, RIGHT, SELF)",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Index foreign key columns for fast join lookups."
          }
        ]
      },
      {
        "title": "10. Subqueries & Common Table Expressions (CTEs)",
        "summary": "Break complex multi-step queries into readable named blocks.",
        "lessons": [
          {
            "title": "Scalar & IN Subqueries",
            "overview": "A subquery is a query nested inside another SELECT or WHERE clause.",
            "why": "Lets you filter against a computed value like the class average.",
            "steps": [
              "Start with the core goal: A subquery is a query nested inside another SELECT or WHERE clause.",
              "Study the standard syntax pattern (`SELECT name FROM students WHERE score > (SELECT AVG(score) FROM students);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns students scoring above the average.`).",
              "Avoid common pitfalls (Returning multiple columns from a scalar subquery), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT name FROM students WHERE score > (SELECT AVG(score) FROM students);",
            "examples": [
              {
                "title": "Scalar & IN Subqueries Example",
                "lang": "SQL",
                "code": "SELECT name, score FROM students WHERE score > (SELECT AVG(score) FROM students);",
                "output": "Returns students scoring above the average.",
                "lineByLine": [
                  "Line 1 (`SELECT name, score FROM students WHERE score > (SELECT AVG(score) FROM students);`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Inner SELECT computes a single scalar average first."
                ]
              }
            ],
            "useCases": [
              "Applying Scalar & IN Subqueries in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Returning multiple columns from a scalar subquery. Fix: Prefer CTEs when nesting more than one level deep."
            ],
            "bestPractices": [
              "Prefer CTEs when nesting more than one level deep."
            ],
            "recap": "Scalar & IN Subqueries helps you structure and query SQL data accurately.",
            "practice": "Find items cheaper than the max price.",
            "solution": "SELECT * FROM items WHERE price < (SELECT MAX(price) FROM items);"
          },
          {
            "title": "Readable CTEs with WITH",
            "overview": "A CTE (Common Table Expression) defines a temporary named result set using WITH.",
            "why": "Turns tangled nested subqueries into clean top-to-bottom steps.",
            "steps": [
              "Start with the core goal: A CTE (Common Table Expression) defines a temporary named result set using WITH.",
              "Study the standard syntax pattern (`WITH high_scorers AS (SELECT * FROM students WHERE score >= 85)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`AI | 2`).",
              "Avoid common pitfalls (Adding a semicolon between WITH and the main SELECT), then try the Practice Exercise below before moving on."
            ],
            "syntax": "WITH high_scorers AS (SELECT * FROM students WHERE score >= 85)\nSELECT track, COUNT(*) FROM high_scorers GROUP BY track;",
            "examples": [
              {
                "title": "Readable CTEs with WITH Example",
                "lang": "SQL",
                "code": "WITH top_students AS (\n  SELECT name, track, score FROM students WHERE score >= 85\n)\nSELECT track, COUNT(*) AS honors FROM top_students GROUP BY track;",
                "output": "AI | 2",
                "lineByLine": [
                  "Line 1 (`WITH top_students AS (`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`SELECT name, track, score FROM students WHERE score >= 85`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`)`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`SELECT track, COUNT(*) AS honors FROM top_students GROUP BY track;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: WITH makes intermediate logic self-documenting."
                ]
              }
            ],
            "useCases": [
              "Applying Readable CTEs with WITH in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Adding a semicolon between WITH and the main SELECT. Fix: Name CTEs clearly by what rows they contain."
            ],
            "bestPractices": [
              "Name CTEs clearly by what rows they contain."
            ],
            "recap": "Readable CTEs with WITH helps you structure and query SQL data accurately.",
            "practice": "Write a CTE selecting active users then counting them.",
            "solution": "WITH active_u AS (SELECT * FROM users WHERE active=1) SELECT COUNT(*) FROM active_u;"
          }
        ],
        "practicalTask": {
          "title": "Subqueries & Common Table Expressions (CTEs) Practice",
          "goal": "Apply Subqueries & Common Table Expressions (CTEs) in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how Scalar & IN Subqueries behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT name, score FROM students WHERE score > (SELECT AVG(score) FROM students);",
          "expected": "Returns students scoring above the average."
        },
        "quiz": [
          {
            "q": "In SQL (Subqueries & Common Table Expressions (CTEs)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer CTEs when nesting more than one level deep.",
              "Returning multiple columns from a scalar subquery.",
              "Skip testing edge cases and assume defaults handle Subqueries & Common Table Expressions (CTEs)",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer CTEs when nesting more than one level deep."
          }
        ]
      },
      {
        "title": "11. Window Functions (RANK, ROW_NUMBER, Running Totals)",
        "summary": "Calculate rankings and cumulative metrics without collapsing rows.",
        "lessons": [
          {
            "title": "OVER (PARTITION BY ... ORDER BY ...)",
            "overview": "Window functions compute values across related rows while keeping every individual row intact.",
            "why": "Perfect for top-N per category, leaderboards, and running revenue totals.",
            "steps": [
              "Start with the core goal: Window functions compute values across related rows while keeping every individual row intact.",
              "Study the standard syntax pattern (`SELECT name, score, RANK() OVER (ORDER BY score DESC) AS rnk FROM students;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha | AI | 92 | 1`).",
              "Avoid common pitfalls (Trying to filter a window function directly in WHERE (wrap in a CTE first!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT name, score, RANK() OVER (ORDER BY score DESC) AS rnk FROM students;",
            "examples": [
              {
                "title": "OVER (PARTITION BY ... ORDER BY ...) Example",
                "lang": "SQL",
                "code": "SELECT name, track, score,\n       ROW_NUMBER() OVER (PARTITION BY track ORDER BY score DESC) AS pos\nFROM students;",
                "output": "Asha | AI | 92 | 1\nMeera | AI | 88 | 2",
                "lineByLine": [
                  "Line 1 (`SELECT name, track, score,`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`ROW_NUMBER() OVER (PARTITION BY track ORDER BY score DESC) AS pos`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`FROM students;`): Loads the required module, header, or library namespace needed for this example.",
                  "Key takeaway: PARTITION BY track ranks each track separately."
                ]
              }
            ],
            "useCases": [
              "Applying OVER (PARTITION BY ... ORDER BY ...) in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Trying to filter a window function directly in WHERE (wrap in a CTE first!). Fix: Use DENSE_RANK() when ties should not skip numbers."
            ],
            "bestPractices": [
              "Use DENSE_RANK() when ties should not skip numbers."
            ],
            "recap": "OVER (PARTITION BY ... ORDER BY ...) helps you structure and query SQL data accurately.",
            "practice": "Compute running total of scores ordered by id.",
            "solution": "SELECT id, score, SUM(score) OVER (ORDER BY id) AS running_sum FROM students;"
          },
          {
            "title": "Window Functions (RANK, ROW_NUMBER, Running Totals): Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind OVER (PARTITION BY ... ORDER BY ...). Here you practice applying Window Functions (RANK, ROW_NUMBER, Running Totals) reliably in SQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real SQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (OVER (PARTITION BY ... ORDER BY ...)) in this module",
              "Basic familiarity with running or testing SQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `SELECT name, score, RANK() OVER (ORDER BY score DESC) AS rnk FROM students;`.",
              "Inspect the typical pitfall developers hit here: Trying to filter a window function directly in WHERE (wrap in a CTE first!). Fix: Use DENSE_RANK() when ties should not skip numbers.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "SELECT name, score, RANK() OVER (ORDER BY score DESC) AS rnk FROM students;",
            "examples": [
              {
                "title": "Applied Window Functions (RANK, ROW_NUMBER, Running Totals) & Verification in SQL",
                "lang": "SQL",
                "code": "SELECT name, track, score,\n       ROW_NUMBER() OVER (PARTITION BY track ORDER BY score DESC) AS pos\nFROM students;\n\n-- Applied check from practice:\nSELECT id, score, SUM(score) OVER (ORDER BY id) AS running_sum FROM students;",
                "output": "Asha | AI | 92 | 1\nMeera | AI | 88 | 2",
                "lineByLine": [
                  "Demonstrates combining the core OVER (PARTITION BY ... ORDER BY ...) pattern with verified practice logic.",
                  "Avoids pitfall: Trying to filter a window function directly in WHERE (wrap in a CTE first!). Fix: Use DENSE_RANK() when ties should not skip numbers.",
                  "Applies best practice cleanly: Use DENSE_RANK() when ties should not skip numbers."
                ]
              }
            ],
            "useCases": [
              "Applying OVER (PARTITION BY ... ORDER BY ...) in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Trying to filter a window function directly in WHERE (wrap in a CTE first!). Fix: Use DENSE_RANK() when ties should not skip numbers.",
              "Forgetting to re-test Window Functions (RANK, ROW_NUMBER, Running Totals) behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Use DENSE_RANK() when ties should not skip numbers.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Window Functions (RANK, ROW_NUMBER, Running Totals) syntax with defensive checks, you make your SQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In SQL (Window Functions (RANK, ROW_NUMBER, Running Totals)), which practice should you follow to avoid common mistakes?",
            "solution": "SELECT id, score, SUM(score) OVER (ORDER BY id) AS running_sum FROM students;"
          }
        ],
        "practicalTask": {
          "title": "Window Functions (RANK, ROW_NUMBER, Running Totals) Practice",
          "goal": "Apply Window Functions (RANK, ROW_NUMBER, Running Totals) in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how OVER (PARTITION BY ... ORDER BY ...) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT name, track, score,\n       ROW_NUMBER() OVER (PARTITION BY track ORDER BY score DESC) AS pos\nFROM students;",
          "expected": "Asha | AI | 92 | 1\nMeera | AI | 88 | 2"
        },
        "quiz": [
          {
            "q": "In SQL (Window Functions (RANK, ROW_NUMBER, Running Totals)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use DENSE_RANK() when ties should not skip numbers.",
              "Trying to filter a window function directly in WHERE (wrap in a CTE first!).",
              "Skip testing edge cases and assume defaults handle Window Functions (RANK, ROW_NUMBER, Running Totals)",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use DENSE_RANK() when ties should not skip numbers."
          }
        ]
      },
      {
        "title": "12. Views & Set Operations (UNION, INTERSECT)",
        "summary": "Save reusable queries as Views and combine result sets vertically.",
        "lessons": [
          {
            "title": "CREATE VIEW & UNION ALL",
            "overview": "A VIEW is a saved named query; UNION stacks two SELECTs with matching columns.",
            "why": "Views simplify complex joins for dashboards; UNION ALL combines logs fast.",
            "steps": [
              "Start with the core goal: A VIEW is a saved named query; UNION stacks two SELECTs with matching columns.",
              "Study the standard syntax pattern (`CREATE VIEW honor_students AS SELECT name, score FROM students WHERE score >= 85;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Combined vertical list of students and mentors.`).",
              "Avoid common pitfalls (Using different column counts in the two SELECT statements), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CREATE VIEW honor_students AS SELECT name, score FROM students WHERE score >= 85;",
            "examples": [
              {
                "title": "CREATE VIEW & UNION ALL Example",
                "lang": "SQL",
                "code": "SELECT name, 'Student' AS role FROM students\nUNION ALL\nSELECT name, 'Mentor' AS role FROM mentors;",
                "output": "Combined vertical list of students and mentors.",
                "lineByLine": [
                  "Line 1 (`SELECT name, 'Student' AS role FROM students`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`UNION ALL`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`SELECT name, 'Mentor' AS role FROM mentors;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: UNION ALL skips expensive deduplication sorting."
                ]
              }
            ],
            "useCases": [
              "Applying CREATE VIEW & UNION ALL in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using different column counts in the two SELECT statements. Fix: Use Views to expose clean read-only summaries."
            ],
            "bestPractices": [
              "Use Views to expose clean read-only summaries."
            ],
            "recap": "CREATE VIEW & UNION ALL helps you structure and query SQL data accurately.",
            "practice": "Create a view active_courses.",
            "solution": "CREATE VIEW active_courses AS SELECT id, title FROM courses WHERE active = 1;"
          },
          {
            "title": "Views & Set Operations (UNION, INTERSECT): Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind CREATE VIEW & UNION ALL. Here you practice applying Views & Set Operations (UNION, INTERSECT) reliably in SQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real SQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (CREATE VIEW & UNION ALL) in this module",
              "Basic familiarity with running or testing SQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `CREATE VIEW honor_students AS SELECT name, score FROM students WHERE score >= 85;`.",
              "Inspect the typical pitfall developers hit here: Using different column counts in the two SELECT statements. Fix: Use Views to expose clean read-only summaries.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "CREATE VIEW honor_students AS SELECT name, score FROM students WHERE score >= 85;",
            "examples": [
              {
                "title": "Applied Views & Set Operations (UNION, INTERSECT) & Verification in SQL",
                "lang": "SQL",
                "code": "SELECT name, 'Student' AS role FROM students\nUNION ALL\nSELECT name, 'Mentor' AS role FROM mentors;\n\n-- Applied check from practice:\nCREATE VIEW active_courses AS SELECT id, title FROM courses WHERE active = 1;",
                "output": "Combined vertical list of students and mentors.",
                "lineByLine": [
                  "Demonstrates combining the core CREATE VIEW & UNION ALL pattern with verified practice logic.",
                  "Avoids pitfall: Using different column counts in the two SELECT statements. Fix: Use Views to expose clean read-only summaries.",
                  "Applies best practice cleanly: Use Views to expose clean read-only summaries."
                ]
              }
            ],
            "useCases": [
              "Applying CREATE VIEW & UNION ALL in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using different column counts in the two SELECT statements. Fix: Use Views to expose clean read-only summaries.",
              "Forgetting to re-test Views & Set Operations (UNION, INTERSECT) behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Use Views to expose clean read-only summaries.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Views & Set Operations (UNION, INTERSECT) syntax with defensive checks, you make your SQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In SQL (Views & Set Operations (UNION, INTERSECT)), which practice should you follow to avoid common mistakes?",
            "solution": "CREATE VIEW active_courses AS SELECT id, title FROM courses WHERE active = 1;"
          }
        ],
        "practicalTask": {
          "title": "Views & Set Operations (UNION, INTERSECT) Practice",
          "goal": "Apply Views & Set Operations (UNION, INTERSECT) in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how CREATE VIEW & UNION ALL behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT name, 'Student' AS role FROM students\nUNION ALL\nSELECT name, 'Mentor' AS role FROM mentors;",
          "expected": "Combined vertical list of students and mentors."
        },
        "quiz": [
          {
            "q": "In SQL (Views & Set Operations (UNION, INTERSECT)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Views to expose clean read-only summaries.",
              "Using different column counts in the two SELECT statements.",
              "Skip testing edge cases and assume defaults handle Views & Set Operations (UNION, INTERSECT)",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Views to expose clean read-only summaries."
          }
        ]
      },
      {
        "title": "13. Transactions & ACID Guarantees",
        "summary": "Keep multi-step updates atomic with BEGIN, COMMIT, and ROLLBACK.",
        "lessons": [
          {
            "title": "BEGIN, COMMIT and ROLLBACK",
            "overview": "A transaction groups multiple SQL statements into an all-or-nothing unit.",
            "why": "Transferring money (debit A, credit B) must never leave half the update applied on crash.",
            "steps": [
              "Start with BEGIN.",
              "Run updates.",
              "Finish with COMMIT (or ROLLBACK to undo)."
            ],
            "syntax": "BEGIN;\nUPDATE accounts SET bal = bal - 100 WHERE id = 1;\nUPDATE accounts SET bal = bal + 100 WHERE id = 2;\nCOMMIT;",
            "examples": [
              {
                "title": "BEGIN, COMMIT and ROLLBACK Example",
                "lang": "SQL",
                "code": "BEGIN;\nUPDATE accounts SET bal = bal - 50 WHERE id = 1;\nUPDATE accounts SET bal = bal + 50 WHERE id = 2;\nCOMMIT;",
                "output": "Both balances update atomically together.",
                "lineByLine": [
                  "Line 1 (`BEGIN;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`UPDATE accounts SET bal = bal - 50 WHERE id = 1;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`UPDATE accounts SET bal = bal + 50 WHERE id = 2;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`COMMIT;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: If anything fails before COMMIT, ROLLBACK restores the exact prior state."
                ]
              }
            ],
            "useCases": [
              "Applying BEGIN, COMMIT and ROLLBACK in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting COMMIT and leaving locks open. Fix: Keep transactions as short as possible."
            ],
            "bestPractices": [
              "Keep transactions as short as possible."
            ],
            "recap": "BEGIN, COMMIT and ROLLBACK helps you structure and query SQL data accurately.",
            "practice": "Undo an accidental update using ROLLBACK.",
            "solution": "BEGIN; DELETE FROM tasks; ROLLBACK;"
          },
          {
            "title": "Transactions & ACID Guarantees: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind BEGIN, COMMIT and ROLLBACK. Here you practice applying Transactions & ACID Guarantees reliably in SQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real SQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (BEGIN, COMMIT and ROLLBACK) in this module",
              "Basic familiarity with running or testing SQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `BEGIN;`.",
              "Inspect the typical pitfall developers hit here: Forgetting COMMIT and leaving locks open. Fix: Keep transactions as short as possible.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "BEGIN;\nUPDATE accounts SET bal = bal - 100 WHERE id = 1;\nUPDATE accounts SET bal = bal + 100 WHERE id = 2;\nCOMMIT;",
            "examples": [
              {
                "title": "Applied Transactions & ACID Guarantees & Verification in SQL",
                "lang": "SQL",
                "code": "BEGIN;\nUPDATE accounts SET bal = bal - 50 WHERE id = 1;\nUPDATE accounts SET bal = bal + 50 WHERE id = 2;\nCOMMIT;\n\n-- Applied check from practice:\nBEGIN; DELETE FROM tasks; ROLLBACK;",
                "output": "Both balances update atomically together.",
                "lineByLine": [
                  "Demonstrates combining the core BEGIN, COMMIT and ROLLBACK pattern with verified practice logic.",
                  "Avoids pitfall: Forgetting COMMIT and leaving locks open. Fix: Keep transactions as short as possible.",
                  "Applies best practice cleanly: Keep transactions as short as possible."
                ]
              }
            ],
            "useCases": [
              "Applying BEGIN, COMMIT and ROLLBACK in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting COMMIT and leaving locks open. Fix: Keep transactions as short as possible.",
              "Forgetting to re-test Transactions & ACID Guarantees behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Keep transactions as short as possible.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Transactions & ACID Guarantees syntax with defensive checks, you make your SQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In SQL (Transactions & ACID Guarantees), which practice should you follow to avoid common mistakes?",
            "solution": "BEGIN; DELETE FROM tasks; ROLLBACK;"
          }
        ],
        "practicalTask": {
          "title": "Transactions & ACID Guarantees Practice",
          "goal": "Apply Transactions & ACID Guarantees in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how BEGIN, COMMIT and ROLLBACK behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "BEGIN;\nUPDATE accounts SET bal = bal - 50 WHERE id = 1;\nUPDATE accounts SET bal = bal + 50 WHERE id = 2;\nCOMMIT;",
          "expected": "Both balances update atomically together."
        },
        "quiz": [
          {
            "q": "In SQL (Transactions & ACID Guarantees), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep transactions as short as possible.",
              "Forgetting COMMIT and leaving locks open.",
              "Skip testing edge cases and assume defaults handle Transactions & ACID Guarantees",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep transactions as short as possible."
          }
        ]
      },
      {
        "title": "14. Indexes & Query Performance",
        "summary": "Speed up WHERE and JOIN lookups with B-Tree indexes and EXPLAIN.",
        "lessons": [
          {
            "title": "CREATE INDEX and EXPLAIN",
            "overview": "An index creates a fast sorted B-Tree lookup structure for specific columns.",
            "why": "Turns a slow million-row full table scan into a sub-millisecond index lookup.",
            "steps": [
              "Start with the core goal: An index creates a fast sorted B-Tree lookup structure for specific columns.",
              "Study the standard syntax pattern (`CREATE INDEX idx_students_track ON students(track);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Plan shows Index Scan / SEARCH USING INDEX.`).",
              "Avoid common pitfalls (Indexing every single column blindly (slows down INSERT/UPDATE)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CREATE INDEX idx_students_track ON students(track);",
            "examples": [
              {
                "title": "CREATE INDEX and EXPLAIN Example",
                "lang": "SQL",
                "code": "CREATE INDEX idx_enroll_student ON enrollments(student_id);\nEXPLAIN SELECT * FROM enrollments WHERE student_id = 5;",
                "output": "Plan shows Index Scan / SEARCH USING INDEX.",
                "lineByLine": [
                  "Line 1 (`CREATE INDEX idx_enroll_student ON enrollments(student_id);`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`EXPLAIN SELECT * FROM enrollments WHERE student_id = 5;`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Reads speed up dramatically; writes update the index slightly."
                ]
              }
            ],
            "useCases": [
              "Applying CREATE INDEX and EXPLAIN in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Indexing every single column blindly (slows down INSERT/UPDATE). Fix: Index foreign keys and high-selectivity search columns."
            ],
            "bestPractices": [
              "Index foreign keys and high-selectivity search columns."
            ],
            "recap": "CREATE INDEX and EXPLAIN helps you structure and query SQL data accurately.",
            "practice": "Create an index on users(email).",
            "solution": "CREATE UNIQUE INDEX idx_users_email ON users(email);"
          },
          {
            "title": "Indexes & Query Performance: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind CREATE INDEX and EXPLAIN. Here you practice applying Indexes & Query Performance reliably in SQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real SQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (CREATE INDEX and EXPLAIN) in this module",
              "Basic familiarity with running or testing SQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `CREATE INDEX idx_students_track ON students(track);`.",
              "Inspect the typical pitfall developers hit here: Indexing every single column blindly (slows down INSERT/UPDATE). Fix: Index foreign keys and high-selectivity search columns.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "CREATE INDEX idx_students_track ON students(track);",
            "examples": [
              {
                "title": "Applied Indexes & Query Performance & Verification in SQL",
                "lang": "SQL",
                "code": "CREATE INDEX idx_enroll_student ON enrollments(student_id);\nEXPLAIN SELECT * FROM enrollments WHERE student_id = 5;\n\n-- Applied check from practice:\nCREATE UNIQUE INDEX idx_users_email ON users(email);",
                "output": "Plan shows Index Scan / SEARCH USING INDEX.",
                "lineByLine": [
                  "Demonstrates combining the core CREATE INDEX and EXPLAIN pattern with verified practice logic.",
                  "Avoids pitfall: Indexing every single column blindly (slows down INSERT/UPDATE). Fix: Index foreign keys and high-selectivity search columns.",
                  "Applies best practice cleanly: Index foreign keys and high-selectivity search columns."
                ]
              }
            ],
            "useCases": [
              "Applying CREATE INDEX and EXPLAIN in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Indexing every single column blindly (slows down INSERT/UPDATE). Fix: Index foreign keys and high-selectivity search columns.",
              "Forgetting to re-test Indexes & Query Performance behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Index foreign keys and high-selectivity search columns.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Indexes & Query Performance syntax with defensive checks, you make your SQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In SQL (Indexes & Query Performance), which practice should you follow to avoid common mistakes?",
            "solution": "CREATE UNIQUE INDEX idx_users_email ON users(email);"
          }
        ],
        "practicalTask": {
          "title": "Indexes & Query Performance Practice",
          "goal": "Apply Indexes & Query Performance in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how CREATE INDEX and EXPLAIN behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "CREATE INDEX idx_enroll_student ON enrollments(student_id);\nEXPLAIN SELECT * FROM enrollments WHERE student_id = 5;",
          "expected": "Plan shows Index Scan / SEARCH USING INDEX."
        },
        "quiz": [
          {
            "q": "In SQL (Indexes & Query Performance), which practice should you follow to avoid common mistakes?",
            "options": [
              "Index foreign keys and high-selectivity search columns.",
              "Indexing every single column blindly (slows down INSERT/UPDATE).",
              "Skip testing edge cases and assume defaults handle Indexes & Query Performance",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Index foreign keys and high-selectivity search columns."
          }
        ]
      },
      {
        "title": "15. SQL Security & Application Integration",
        "summary": "Prevent SQL injection completely with parameterized queries.",
        "lessons": [
          {
            "title": "Parameterized Queries vs SQL Injection",
            "overview": "Always pass user values via placeholders (? or $1) rather than string concatenation.",
            "why": "String-building SQL lets attackers type `' OR '1'='1` to dump or wipe tables.",
            "steps": [
              "Start with the core goal: Always pass user values via placeholders (? or $1) rather than string concatenation.",
              "Study the standard syntax pattern (`cur.execute('SELECT * FROM users WHERE email = ?', (user_email,))`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Driver binds email strictly as data, never executable SQL.`).",
              "Avoid common pitfalls (Thinking basic input stripping replaces parameterized queries), then try the Practice Exercise below before moving on."
            ],
            "syntax": "cur.execute('SELECT * FROM users WHERE email = ?', (user_email,))",
            "examples": [
              {
                "title": "Parameterized Queries vs SQL Injection Example",
                "lang": "SQL",
                "code": "# Safe Python sqlite3 example\nemail = \"asha@example.com\"\n# cur.execute(\"SELECT id, name FROM users WHERE email = ?\", (email,))",
                "output": "Driver binds email strictly as data, never executable SQL.",
                "lineByLine": [
                  "Line 1 (Comment): Safe Python sqlite3 example",
                  "Line 2 (`email = \"asha@example.com\"`): Executes a core SQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (Comment): cur.execute(\"SELECT id, name FROM users WHERE email = ?\", (email,))",
                  "Key takeaway: Even quotes inside user input are harmlessly escaped."
                ]
              }
            ],
            "useCases": [
              "Applying Parameterized Queries vs SQL Injection in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Thinking basic input stripping replaces parameterized queries. Fix: Use parameterized queries 100% of the time in every language."
            ],
            "bestPractices": [
              "Use parameterized queries 100% of the time in every language."
            ],
            "recap": "Parameterized Queries vs SQL Injection helps you structure and query SQL data accurately.",
            "practice": "Fix: `f\"SELECT * FROM items WHERE id = {uid}\"`",
            "solution": "cur.execute(\"SELECT * FROM items WHERE id = ?\", (uid,))"
          },
          {
            "title": "SQL Security & Application Integration: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind Parameterized Queries vs SQL Injection. Here you practice applying SQL Security & Application Integration reliably in SQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real SQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (Parameterized Queries vs SQL Injection) in this module",
              "Basic familiarity with running or testing SQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `cur.execute('SELECT * FROM users WHERE email = ?', (user_email,))`.",
              "Inspect the typical pitfall developers hit here: Thinking basic input stripping replaces parameterized queries. Fix: Use parameterized queries 100% of the time in every language.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "cur.execute('SELECT * FROM users WHERE email = ?', (user_email,))",
            "examples": [
              {
                "title": "Applied SQL Security & Application Integration & Verification in SQL",
                "lang": "SQL",
                "code": "# Safe Python sqlite3 example\nemail = \"asha@example.com\"\n# cur.execute(\"SELECT id, name FROM users WHERE email = ?\", (email,))\n\n-- Applied check from practice:\ncur.execute(\"SELECT * FROM items WHERE id = ?\", (uid,))",
                "output": "Driver binds email strictly as data, never executable SQL.",
                "lineByLine": [
                  "Demonstrates combining the core Parameterized Queries vs SQL Injection pattern with verified practice logic.",
                  "Avoids pitfall: Thinking basic input stripping replaces parameterized queries. Fix: Use parameterized queries 100% of the time in every language.",
                  "Applies best practice cleanly: Use parameterized queries 100% of the time in every language."
                ]
              }
            ],
            "useCases": [
              "Applying Parameterized Queries vs SQL Injection in day-to-day SQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Thinking basic input stripping replaces parameterized queries. Fix: Use parameterized queries 100% of the time in every language.",
              "Forgetting to re-test SQL Security & Application Integration behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Use parameterized queries 100% of the time in every language.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean SQL Security & Application Integration syntax with defensive checks, you make your SQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In SQL (SQL Security & Application Integration), which practice should you follow to avoid common mistakes?",
            "solution": "cur.execute(\"SELECT * FROM items WHERE id = ?\", (uid,))"
          }
        ],
        "practicalTask": {
          "title": "SQL Security & Application Integration Practice",
          "goal": "Apply SQL Security & Application Integration in a small SQL script.",
          "steps": [
            "Read the lesson overview and trace how Parameterized Queries vs SQL Injection behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Safe Python sqlite3 example\nemail = \"asha@example.com\"\n# cur.execute(\"SELECT id, name FROM users WHERE email = ?\", (email,))",
          "expected": "Driver binds email strictly as data, never executable SQL."
        },
        "quiz": [
          {
            "q": "In SQL (SQL Security & Application Integration), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use parameterized queries 100% of the time in every language.",
              "Thinking basic input stripping replaces parameterized queries.",
              "Skip testing edge cases and assume defaults handle SQL Security & Application Integration",
              "Copy code blindly without checking SQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use parameterized queries 100% of the time in every language."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "University Course & Enrollment SQL Database",
        "difficulty": "Beginner",
        "description": "Design a 3-table schema (students, courses, enrollments) with constraints, indexes, and analytical reporting queries.",
        "skills": [
          "SQL DDL",
          "JOINs",
          "GROUP BY",
          "Indexes"
        ],
        "requirements": [
          "Prevent duplicate enrollments with UNIQUE(student_id, course_id).",
          "Query course completion rates."
        ],
        "setup": "SQLite CLI (sqlite3) or PostgreSQL.",
        "plan": [
          "Create schema.",
          "Seed 10 rows.",
          "Write 5 reporting queries."
        ],
        "starterCode": "CREATE TABLE enrollments (id INT PRIMARY KEY, student_id INT, course_id INT, UNIQUE(student_id, course_id));",
        "explanation": "Composite UNIQUE constraints enforce business rules directly inside the database.",
        "expectedResult": "Normalized relational schema + analytic queries.",
        "extensions": [
          "Add a CTE calculating rank per track using RANK() OVER (...)."
        ]
      }
    ]
  },
  "mongodb": {
    "id": "mongodb",
    "title": "MongoDB",
    "category": "Databases",
    "difficulty": "Beginner",
    "intro": "MongoDB is a leading NoSQL document database storing JSON-like BSON records in flexible collections—ideal for evolving schemas and Node/Python apps.",
    "prerequisites": [
      "JSON basics"
    ],
    "outcomes": [
      "Perform CRUD with insertOne, find, updateOne, and deleteOne",
      "Filter and project fields cleanly using query operators ($gt, $in)",
      "Summarize documents with Aggregation Pipelines ($match, $group)"
    ],
    "modules": [
      {
        "title": "1. Introduction to NoSQL & MongoDB",
        "summary": "Understand collections, BSON documents, and when document databases shine.",
        "lessons": [
          {
            "title": "Documents, Collections & Databases",
            "overview": "MongoDB stores flexible JSON-like BSON documents inside collections instead of rigid table rows.",
            "why": "Nested data like a user with a list of skills fits naturally in one document.",
            "steps": [
              "Start with the core goal: MongoDB stores flexible JSON-like BSON documents inside collections instead of rigid table rows.",
              "Study the standard syntax pattern (`db.students.insertOne({ name: 'Asha', skills: ['Python', 'SQL'] })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{ acknowledged: true, insertedId: ObjectId('...') }`).",
              "Avoid common pitfalls (Storing unbounded growing arrays (like 1M logs) inside one 16MB document), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.students.insertOne({ name: 'Asha', skills: ['Python', 'SQL'] })",
            "examples": [
              {
                "title": "Documents, Collections & Databases Example",
                "lang": "MongoDB",
                "code": "db.students.insertOne({ name: 'Asha', track: 'AI', score: 92 });",
                "output": "{ acknowledged: true, insertedId: ObjectId('...') }",
                "lineByLine": [
                  "Line 1 (`db.students.insertOne({ name: 'Asha', track: 'AI', score: 92 });`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: No fixed schema migration required before inserting."
                ]
              }
            ],
            "useCases": [
              "Applying Documents, Collections & Databases in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Storing unbounded growing arrays (like 1M logs) inside one 16MB document. Fix: Keep documents well below 16MB; reference huge child sets."
            ],
            "bestPractices": [
              "Keep documents well below 16MB; reference huge child sets."
            ],
            "recap": "Documents, Collections & Databases helps you structure and query MongoDB data accurately.",
            "practice": "Insert a course document with title and hours.",
            "solution": "db.courses.insertOne({ title: 'MongoDB', hours: 8 });"
          },
          {
            "title": "Introduction to NoSQL & MongoDB: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind Documents, Collections & Databases. Here you practice applying Introduction to NoSQL & MongoDB reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (Documents, Collections & Databases) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.students.insertOne({ name: 'Asha', skills: ['Python', 'SQL'] })`.",
              "Inspect the typical pitfall developers hit here: Storing unbounded growing arrays (like 1M logs) inside one 16MB document. Fix: Keep documents well below 16MB; reference huge child sets.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.students.insertOne({ name: 'Asha', skills: ['Python', 'SQL'] })",
            "examples": [
              {
                "title": "Applied Introduction to NoSQL & MongoDB & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.students.insertOne({ name: 'Asha', track: 'AI', score: 92 });\n\n// Applied check from practice:\ndb.courses.insertOne({ title: 'MongoDB', hours: 8 });",
                "output": "{ acknowledged: true, insertedId: ObjectId('...') }",
                "lineByLine": [
                  "Demonstrates combining the core Documents, Collections & Databases pattern with verified practice logic.",
                  "Avoids pitfall: Storing unbounded growing arrays (like 1M logs) inside one 16MB document. Fix: Keep documents well below 16MB; reference huge child sets.",
                  "Applies best practice cleanly: Keep documents well below 16MB; reference huge child sets."
                ]
              }
            ],
            "useCases": [
              "Applying Documents, Collections & Databases in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Storing unbounded growing arrays (like 1M logs) inside one 16MB document. Fix: Keep documents well below 16MB; reference huge child sets.",
              "Forgetting to re-test Introduction to NoSQL & MongoDB behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Keep documents well below 16MB; reference huge child sets.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Introduction to NoSQL & MongoDB syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Introduction to NoSQL & MongoDB), which practice should you follow to avoid common mistakes?",
            "solution": "db.courses.insertOne({ title: 'MongoDB', hours: 8 });"
          }
        ],
        "practicalTask": {
          "title": "Introduction to NoSQL & MongoDB Practice",
          "goal": "Apply Introduction to NoSQL & MongoDB in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how Documents, Collections & Databases behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.students.insertOne({ name: 'Asha', track: 'AI', score: 92 });",
          "expected": "{ acknowledged: true, insertedId: ObjectId('...') }"
        },
        "quiz": [
          {
            "q": "In MongoDB (Introduction to NoSQL & MongoDB), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep documents well below 16MB; reference huge child sets.",
              "Storing unbounded growing arrays (like 1M logs) inside one 16MB document.",
              "Skip testing edge cases and assume defaults handle Introduction to NoSQL & MongoDB",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep documents well below 16MB; reference huge child sets."
          }
        ]
      },
      {
        "title": "2. Installing MongoDB & Using mongosh",
        "summary": "Connect to local MongoDB or Atlas and inspect databases in mongosh.",
        "lessons": [
          {
            "title": "mongosh Navigation Commands",
            "overview": "Use show dbs, use <db>, and show collections to explore MongoDB interactively.",
            "why": "Quick shell inspection verifies what your backend actually saved.",
            "steps": [
              "Start with the core goal: Use show dbs, use <db>, and show collections to explore MongoDB interactively.",
              "Study the standard syntax pattern (`use techspace`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`['courses', 'students']`).",
              "Avoid common pitfalls (Forgetting that a new database appears in show dbs only after inserting 1 document), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use techspace\nshow collections",
            "examples": [
              {
                "title": "mongosh Navigation Commands Example",
                "lang": "MongoDB",
                "code": "use techspace\ndb.getCollectionNames()",
                "output": "['courses', 'students']",
                "lineByLine": [
                  "Line 1 (`use techspace`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`db.getCollectionNames()`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: db always points to the currently selected database."
                ]
              }
            ],
            "useCases": [
              "Applying mongosh Navigation Commands in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting that a new database appears in show dbs only after inserting 1 document. Fix: Use MongoDB Atlas free cluster or local Docker container."
            ],
            "bestPractices": [
              "Use MongoDB Atlas free cluster or local Docker container."
            ],
            "recap": "mongosh Navigation Commands helps you structure and query MongoDB data accurately.",
            "practice": "Switch to a database named learning.",
            "solution": "use learning"
          },
          {
            "title": "Installing MongoDB & Using mongosh: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind mongosh Navigation Commands. Here you practice applying Installing MongoDB & Using mongosh reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (mongosh Navigation Commands) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `use techspace`.",
              "Inspect the typical pitfall developers hit here: Forgetting that a new database appears in show dbs only after inserting 1 document. Fix: Use MongoDB Atlas free cluster or local Docker container.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "use techspace\nshow collections",
            "examples": [
              {
                "title": "Applied Installing MongoDB & Using mongosh & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "use techspace\ndb.getCollectionNames()\n// Key takeaway verified: use learning",
                "output": "['courses', 'students']",
                "lineByLine": [
                  "Demonstrates combining the core mongosh Navigation Commands pattern with verified practice logic.",
                  "Avoids pitfall: Forgetting that a new database appears in show dbs only after inserting 1 document. Fix: Use MongoDB Atlas free cluster or local Docker container.",
                  "Applies best practice cleanly: Use MongoDB Atlas free cluster or local Docker container."
                ]
              }
            ],
            "useCases": [
              "Applying mongosh Navigation Commands in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting that a new database appears in show dbs only after inserting 1 document. Fix: Use MongoDB Atlas free cluster or local Docker container.",
              "Forgetting to re-test Installing MongoDB & Using mongosh behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Use MongoDB Atlas free cluster or local Docker container.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Installing MongoDB & Using mongosh syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Installing MongoDB & Using mongosh), which practice should you follow to avoid common mistakes?",
            "solution": "use learning"
          }
        ],
        "practicalTask": {
          "title": "Installing MongoDB & Using mongosh Practice",
          "goal": "Apply Installing MongoDB & Using mongosh in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how mongosh Navigation Commands behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use techspace\ndb.getCollectionNames()",
          "expected": "['courses', 'students']"
        },
        "quiz": [
          {
            "q": "In MongoDB (Installing MongoDB & Using mongosh), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use MongoDB Atlas free cluster or local Docker container.",
              "Forgetting that a new database appears in show dbs only after inserting 1 document.",
              "Skip testing edge cases and assume defaults handle Installing MongoDB & Using mongosh",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use MongoDB Atlas free cluster or local Docker container."
          }
        ]
      },
      {
        "title": "3. Inserting Documents (insertOne & insertMany)",
        "summary": "Create single and batch documents cleanly.",
        "lessons": [
          {
            "title": "insertOne vs insertMany",
            "overview": "insertOne saves a single document; insertMany inserts an array in one network round-trip.",
            "why": "Batch inserts are dramatically faster when seeding catalogs or logs.",
            "steps": [
              "Start with the core goal: insertOne saves a single document; insertMany inserts an array in one network round-trip.",
              "Study the standard syntax pattern (`db.items.insertMany([{ name: 'Pen' }, { name: 'Book' }])`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{ acknowledged: true, insertedIds: { '0': ..., '1': ... } }`).",
              "Avoid common pitfalls (Passing a plain object instead of an array to insertMany), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.items.insertMany([{ name: 'Pen' }, { name: 'Book' }])",
            "examples": [
              {
                "title": "insertOne vs insertMany Example",
                "lang": "MongoDB",
                "code": "db.courses.insertMany([\n  { title: 'SQL', level: 'Beginner' },\n  { title: 'MongoDB', level: 'Beginner' }\n]);",
                "output": "{ acknowledged: true, insertedIds: { '0': ..., '1': ... } }",
                "lineByLine": [
                  "Line 1 (`db.courses.insertMany([`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`{ title: 'SQL', level: 'Beginner' },`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`{ title: 'MongoDB', level: 'Beginner' }`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`]);`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: MongoDB generates _id if omitted."
                ]
              }
            ],
            "useCases": [
              "Applying insertOne vs insertMany in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Passing a plain object instead of an array to insertMany."
            ],
            "bestPractices": [
              "Set ordered: false in insertMany to continue on duplicate-key skips."
            ],
            "recap": "insertOne vs insertMany helps you structure and query MongoDB data accurately.",
            "practice": "Insert 2 student documents with insertMany.",
            "solution": "db.students.insertMany([{ name: 'Ravi' }, { name: 'Meera' }]);"
          },
          {
            "title": "Inserting Documents (insertOne & insertMany): Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind insertOne vs insertMany. Here you practice applying Inserting Documents (insertOne & insertMany) reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (insertOne vs insertMany) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.items.insertMany([{ name: 'Pen' }, { name: 'Book' }])`.",
              "Inspect the typical pitfall developers hit here: Passing a plain object instead of an array to insertMany.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.items.insertMany([{ name: 'Pen' }, { name: 'Book' }])",
            "examples": [
              {
                "title": "Applied Inserting Documents (insertOne & insertMany) & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.courses.insertMany([\n  { title: 'SQL', level: 'Beginner' },\n  { title: 'MongoDB', level: 'Beginner' }\n]);\n\n// Applied check from practice:\ndb.students.insertMany([{ name: 'Ravi' }, { name: 'Meera' }]);",
                "output": "{ acknowledged: true, insertedIds: { '0': ..., '1': ... } }",
                "lineByLine": [
                  "Demonstrates combining the core insertOne vs insertMany pattern with verified practice logic.",
                  "Avoids pitfall: Passing a plain object instead of an array to insertMany.",
                  "Applies best practice cleanly: Set ordered: false in insertMany to continue on duplicate-key skips."
                ]
              }
            ],
            "useCases": [
              "Applying insertOne vs insertMany in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Passing a plain object instead of an array to insertMany.",
              "Forgetting to re-test Inserting Documents (insertOne & insertMany) behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Set ordered: false in insertMany to continue on duplicate-key skips.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Inserting Documents (insertOne & insertMany) syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Inserting Documents (insertOne & insertMany)), which practice should you follow to avoid common mistakes?",
            "solution": "db.students.insertMany([{ name: 'Ravi' }, { name: 'Meera' }]);"
          }
        ],
        "practicalTask": {
          "title": "Inserting Documents (insertOne & insertMany) Practice",
          "goal": "Apply Inserting Documents (insertOne & insertMany) in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how insertOne vs insertMany behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.courses.insertMany([\n  { title: 'SQL', level: 'Beginner' },\n  { title: 'MongoDB', level: 'Beginner' }\n]);",
          "expected": "{ acknowledged: true, insertedIds: { '0': ..., '1': ... } }"
        },
        "quiz": [
          {
            "q": "In MongoDB (Inserting Documents (insertOne & insertMany)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set ordered: false in insertMany to continue on duplicate-key skips.",
              "Passing a plain object instead of an array to insertMany.",
              "Skip testing edge cases and assume defaults handle Inserting Documents (insertOne & insertMany)",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set ordered: false in insertMany to continue on duplicate-key skips."
          }
        ]
      },
      {
        "title": "4. Querying Documents (find & findOne)",
        "summary": "Read documents cleanly with filters and projections.",
        "lessons": [
          {
            "title": "find(), findOne() & Projections",
            "overview": "find() returns a cursor of matching docs; the second argument chooses which fields to include (1) or exclude (0).",
            "why": "Projections reduce network payload size when documents are large.",
            "steps": [
              "Start with the core goal: find() returns a cursor of matching docs; the second argument chooses which fields to include (1) or exclude (0).",
              "Study the standard syntax pattern (`db.courses.find({ level: 'Beginner' }, { title: 1, _id: 0 })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[ { name: 'Asha', score: 92 } ]`).",
              "Avoid common pitfalls (Mixing 1 and 0 in the same projection (except _id: 0)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.courses.find({ level: 'Beginner' }, { title: 1, _id: 0 })",
            "examples": [
              {
                "title": "find(), findOne() & Projections Example",
                "lang": "MongoDB",
                "code": "db.students.find({ track: 'AI' }, { name: 1, score: 1, _id: 0 });",
                "output": "[ { name: 'Asha', score: 92 } ]",
                "lineByLine": [
                  "Line 1 (`db.students.find({ track: 'AI' }, { name: 1, score: 1, _id: 0 });`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 1 includes the field; _id is included unless set to 0."
                ]
              }
            ],
            "useCases": [
              "Applying find(), findOne() & Projections in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Mixing 1 and 0 in the same projection (except _id: 0). Fix: Use .limit(20) on user-facing queries."
            ],
            "bestPractices": [
              "Use .limit(20) on user-facing queries."
            ],
            "recap": "find(), findOne() & Projections helps you structure and query MongoDB data accurately.",
            "practice": "Find one course titled 'SQL'.",
            "solution": "db.courses.findOne({ title: 'SQL' });"
          },
          {
            "title": "Querying Documents (find & findOne): Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind find(), findOne() & Projections. Here you practice applying Querying Documents (find & findOne) reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (find(), findOne() & Projections) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.courses.find({ level: 'Beginner' }, { title: 1, _id: 0 })`.",
              "Inspect the typical pitfall developers hit here: Mixing 1 and 0 in the same projection (except _id: 0). Fix: Use .limit(20) on user-facing queries.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.courses.find({ level: 'Beginner' }, { title: 1, _id: 0 })",
            "examples": [
              {
                "title": "Applied Querying Documents (find & findOne) & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.students.find({ track: 'AI' }, { name: 1, score: 1, _id: 0 });\n\n// Applied check from practice:\ndb.courses.findOne({ title: 'SQL' });",
                "output": "[ { name: 'Asha', score: 92 } ]",
                "lineByLine": [
                  "Demonstrates combining the core find(), findOne() & Projections pattern with verified practice logic.",
                  "Avoids pitfall: Mixing 1 and 0 in the same projection (except _id: 0). Fix: Use .limit(20) on user-facing queries.",
                  "Applies best practice cleanly: Use .limit(20) on user-facing queries."
                ]
              }
            ],
            "useCases": [
              "Applying find(), findOne() & Projections in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Mixing 1 and 0 in the same projection (except _id: 0). Fix: Use .limit(20) on user-facing queries.",
              "Forgetting to re-test Querying Documents (find & findOne) behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Use .limit(20) on user-facing queries.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Querying Documents (find & findOne) syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Querying Documents (find & findOne)), which practice should you follow to avoid common mistakes?",
            "solution": "db.courses.findOne({ title: 'SQL' });"
          }
        ],
        "practicalTask": {
          "title": "Querying Documents (find & findOne) Practice",
          "goal": "Apply Querying Documents (find & findOne) in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how find(), findOne() & Projections behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.students.find({ track: 'AI' }, { name: 1, score: 1, _id: 0 });",
          "expected": "[ { name: 'Asha', score: 92 } ]"
        },
        "quiz": [
          {
            "q": "In MongoDB (Querying Documents (find & findOne)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use .limit(20) on user-facing queries.",
              "Mixing 1 and 0 in the same projection (except _id: 0).",
              "Skip testing edge cases and assume defaults handle Querying Documents (find & findOne)",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use .limit(20) on user-facing queries."
          }
        ]
      },
      {
        "title": "5. Comparison & Logical Query Operators",
        "summary": "Filter numbers, ranges, and arrays with $gt, $in, $and, $or.",
        "lessons": [
          {
            "title": "$gt, $gte, $lt, $in & $or",
            "overview": "MongoDB filter objects use $-prefixed operators for comparisons and boolean logic.",
            "why": "Express expressive range queries directly in JSON.",
            "steps": [
              "Start with the core goal: MongoDB filter objects use $-prefixed operators for comparisons and boolean logic.",
              "Study the standard syntax pattern (`db.students.find({ score: { $gte: 80, $lte: 95 } })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns AI students or anyone scoring above 90.`).",
              "Avoid common pitfalls (Writing { score: >= 80 } instead of { score: { $gte: 80 } }), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.students.find({ score: { $gte: 80, $lte: 95 } })",
            "examples": [
              {
                "title": "$gt, $gte, $lt, $in & $or Example",
                "lang": "MongoDB",
                "code": "db.students.find({ $or: [{ track: 'AI' }, { score: { $gt: 90 } }] });",
                "output": "Returns AI students or anyone scoring above 90.",
                "lineByLine": [
                  "Line 1 (`db.students.find({ $or: [{ track: 'AI' }, { score: { $gt: 90 } }] });`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: $or accepts an array of filter documents."
                ]
              }
            ],
            "useCases": [
              "Applying $gt, $gte, $lt, $in & $or in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Writing { score: >= 80 } instead of { score: { $gte: 80 } }."
            ],
            "bestPractices": [
              "Use $in instead of verbose $or on the same field."
            ],
            "recap": "$gt, $gte, $lt, $in & $or helps you structure and query MongoDB data accurately.",
            "practice": "Find courses with hours < 10.",
            "solution": "db.courses.find({ hours: { $lt: 10 } });"
          },
          {
            "title": "Comparison & Logical Query Operators: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind $gt, $gte, $lt, $in & $or. Here you practice applying Comparison & Logical Query Operators reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 ($gt, $gte, $lt, $in & $or) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.students.find({ score: { $gte: 80, $lte: 95 } })`.",
              "Inspect the typical pitfall developers hit here: Writing { score: >= 80 } instead of { score: { $gte: 80 } }.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.students.find({ score: { $gte: 80, $lte: 95 } })",
            "examples": [
              {
                "title": "Applied Comparison & Logical Query Operators & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.students.find({ $or: [{ track: 'AI' }, { score: { $gt: 90 } }] });\n\n// Applied check from practice:\ndb.courses.find({ hours: { $lt: 10 } });",
                "output": "Returns AI students or anyone scoring above 90.",
                "lineByLine": [
                  "Demonstrates combining the core $gt, $gte, $lt, $in & $or pattern with verified practice logic.",
                  "Avoids pitfall: Writing { score: >= 80 } instead of { score: { $gte: 80 } }.",
                  "Applies best practice cleanly: Use $in instead of verbose $or on the same field."
                ]
              }
            ],
            "useCases": [
              "Applying $gt, $gte, $lt, $in & $or in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Writing { score: >= 80 } instead of { score: { $gte: 80 } }.",
              "Forgetting to re-test Comparison & Logical Query Operators behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Use $in instead of verbose $or on the same field.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Comparison & Logical Query Operators syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Comparison & Logical Query Operators), which practice should you follow to avoid common mistakes?",
            "solution": "db.courses.find({ hours: { $lt: 10 } });"
          }
        ],
        "practicalTask": {
          "title": "Comparison & Logical Query Operators Practice",
          "goal": "Apply Comparison & Logical Query Operators in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how $gt, $gte, $lt, $in & $or behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.students.find({ $or: [{ track: 'AI' }, { score: { $gt: 90 } }] });",
          "expected": "Returns AI students or anyone scoring above 90."
        },
        "quiz": [
          {
            "q": "In MongoDB (Comparison & Logical Query Operators), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use $in instead of verbose $or on the same field.",
              "Writing { score: >= 80 } instead of { score: { $gte: 80 } }.",
              "Skip testing edge cases and assume defaults handle Comparison & Logical Query Operators",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use $in instead of verbose $or on the same field."
          }
        ]
      },
      {
        "title": "6. Sorting, Skipping & Limiting Results",
        "summary": "Paginate and rank query results cleanly.",
        "lessons": [
          {
            "title": "sort(), limit() & skip()",
            "overview": "Chain .sort({ field: -1 }).skip(n).limit(m) onto find() cursors.",
            "why": "Power leaderboards and paginated feeds.",
            "steps": [
              "Start with the core goal: Chain .sort({ field: -1 }).skip(n).limit(m) onto find() cursors.",
              "Study the standard syntax pattern (`db.students.find().sort({ score: -1 }).limit(3)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Top 2 students by score.`).",
              "Avoid common pitfalls (Using large .skip(100000) for deep pagination (prefer range cursors _id > lastId)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.students.find().sort({ score: -1 }).limit(3)",
            "examples": [
              {
                "title": "sort(), limit() & skip() Example",
                "lang": "MongoDB",
                "code": "db.students.find().sort({ score: -1 }).limit(2);",
                "output": "Top 2 students by score.",
                "lineByLine": [
                  "Line 1 (`db.students.find().sort({ score: -1 }).limit(2);`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Server applies sort before limit automatically."
                ]
              }
            ],
            "useCases": [
              "Applying sort(), limit() & skip() in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using large .skip(100000) for deep pagination (prefer range cursors _id > lastId). Fix: Create indexes matching your sort order."
            ],
            "bestPractices": [
              "Create indexes matching your sort order."
            ],
            "recap": "sort(), limit() & skip() helps you structure and query MongoDB data accurately.",
            "practice": "Return the 5 newest courses by _id descending.",
            "solution": "db.courses.find().sort({ _id: -1 }).limit(5);"
          },
          {
            "title": "Sorting, Skipping & Limiting Results: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind sort(), limit() & skip(). Here you practice applying Sorting, Skipping & Limiting Results reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (sort(), limit() & skip()) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.students.find().sort({ score: -1 }).limit(3)`.",
              "Inspect the typical pitfall developers hit here: Using large .skip(100000) for deep pagination (prefer range cursors _id > lastId). Fix: Create indexes matching your sort order.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.students.find().sort({ score: -1 }).limit(3)",
            "examples": [
              {
                "title": "Applied Sorting, Skipping & Limiting Results & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.students.find().sort({ score: -1 }).limit(2);\n\n// Applied check from practice:\ndb.courses.find().sort({ _id: -1 }).limit(5);",
                "output": "Top 2 students by score.",
                "lineByLine": [
                  "Demonstrates combining the core sort(), limit() & skip() pattern with verified practice logic.",
                  "Avoids pitfall: Using large .skip(100000) for deep pagination (prefer range cursors _id > lastId). Fix: Create indexes matching your sort order.",
                  "Applies best practice cleanly: Create indexes matching your sort order."
                ]
              }
            ],
            "useCases": [
              "Applying sort(), limit() & skip() in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using large .skip(100000) for deep pagination (prefer range cursors _id > lastId). Fix: Create indexes matching your sort order.",
              "Forgetting to re-test Sorting, Skipping & Limiting Results behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Create indexes matching your sort order.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Sorting, Skipping & Limiting Results syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Sorting, Skipping & Limiting Results), which practice should you follow to avoid common mistakes?",
            "solution": "db.courses.find().sort({ _id: -1 }).limit(5);"
          }
        ],
        "practicalTask": {
          "title": "Sorting, Skipping & Limiting Results Practice",
          "goal": "Apply Sorting, Skipping & Limiting Results in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how sort(), limit() & skip() behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.students.find().sort({ score: -1 }).limit(2);",
          "expected": "Top 2 students by score."
        },
        "quiz": [
          {
            "q": "In MongoDB (Sorting, Skipping & Limiting Results), which practice should you follow to avoid common mistakes?",
            "options": [
              "Create indexes matching your sort order.",
              "Using large .skip(100000) for deep pagination (prefer range cursors _id > lastId).",
              "Skip testing edge cases and assume defaults handle Sorting, Skipping & Limiting Results",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Create indexes matching your sort order."
          }
        ]
      },
      {
        "title": "7. Updating Documents ($set, $inc, $unset)",
        "summary": "Modify specific fields safely without overwriting entire documents.",
        "lessons": [
          {
            "title": "updateOne, updateMany & $set",
            "overview": "Always wrap field changes inside update operators like $set or $inc.",
            "why": "Keeps untouched fields safe and supports atomic counter increments.",
            "steps": [
              "Start with the core goal: Always wrap field changes inside update operators like $set or $inc.",
              "Study the standard syntax pattern (`db.students.updateOne({ name: 'Asha' }, { $set: { score: 96 } })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{ matchedCount: 1, modifiedCount: 1 }`).",
              "Avoid common pitfalls (Forgetting $set in updateOne, which causes an invalid atomic operator error), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.students.updateOne({ name: 'Asha' }, { $set: { score: 96 } })",
            "examples": [
              {
                "title": "updateOne, updateMany & $set Example",
                "lang": "MongoDB",
                "code": "db.courses.updateOne({ title: 'MongoDB' }, { $inc: { enrolled: 1 } });",
                "output": "{ matchedCount: 1, modifiedCount: 1 }",
                "lineByLine": [
                  "Line 1 (`db.courses.updateOne({ title: 'MongoDB' }, { $inc: { enrolled: 1 } });`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: $inc increments safely even under concurrent requests."
                ]
              }
            ],
            "useCases": [
              "Applying updateOne, updateMany & $set in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting $set in updateOne, which causes an invalid atomic operator error. Fix: Use upsert: true only when insert-if-missing is truly desired."
            ],
            "bestPractices": [
              "Use upsert: true only when insert-if-missing is truly desired."
            ],
            "recap": "updateOne, updateMany & $set helps you structure and query MongoDB data accurately.",
            "practice": "Update Ravi's track to 'Full-Stack'.",
            "solution": "db.students.updateOne({ name: 'Ravi' }, { $set: { track: 'Full-Stack' } });"
          },
          {
            "title": "Updating Documents ($set, $inc, $unset): Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind updateOne, updateMany & $set. Here you practice applying Updating Documents ($set, $inc, $unset) reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (updateOne, updateMany & $set) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.students.updateOne({ name: 'Asha' }, { $set: { score: 96 } })`.",
              "Inspect the typical pitfall developers hit here: Forgetting $set in updateOne, which causes an invalid atomic operator error. Fix: Use upsert: true only when insert-if-missing is truly desired.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.students.updateOne({ name: 'Asha' }, { $set: { score: 96 } })",
            "examples": [
              {
                "title": "Applied Updating Documents ($set, $inc, $unset) & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.courses.updateOne({ title: 'MongoDB' }, { $inc: { enrolled: 1 } });\n\n// Applied check from practice:\ndb.students.updateOne({ name: 'Ravi' }, { $set: { track: 'Full-Stack' } });",
                "output": "{ matchedCount: 1, modifiedCount: 1 }",
                "lineByLine": [
                  "Demonstrates combining the core updateOne, updateMany & $set pattern with verified practice logic.",
                  "Avoids pitfall: Forgetting $set in updateOne, which causes an invalid atomic operator error. Fix: Use upsert: true only when insert-if-missing is truly desired.",
                  "Applies best practice cleanly: Use upsert: true only when insert-if-missing is truly desired."
                ]
              }
            ],
            "useCases": [
              "Applying updateOne, updateMany & $set in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting $set in updateOne, which causes an invalid atomic operator error. Fix: Use upsert: true only when insert-if-missing is truly desired.",
              "Forgetting to re-test Updating Documents ($set, $inc, $unset) behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Use upsert: true only when insert-if-missing is truly desired.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Updating Documents ($set, $inc, $unset) syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Updating Documents ($set, $inc, $unset)), which practice should you follow to avoid common mistakes?",
            "solution": "db.students.updateOne({ name: 'Ravi' }, { $set: { track: 'Full-Stack' } });"
          }
        ],
        "practicalTask": {
          "title": "Updating Documents ($set, $inc, $unset) Practice",
          "goal": "Apply Updating Documents ($set, $inc, $unset) in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how updateOne, updateMany & $set behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.courses.updateOne({ title: 'MongoDB' }, { $inc: { enrolled: 1 } });",
          "expected": "{ matchedCount: 1, modifiedCount: 1 }"
        },
        "quiz": [
          {
            "q": "In MongoDB (Updating Documents ($set, $inc, $unset)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use upsert: true only when insert-if-missing is truly desired.",
              "Forgetting $set in updateOne, which causes an invalid atomic operator error.",
              "Skip testing edge cases and assume defaults handle Updating Documents ($set, $inc, $unset)",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use upsert: true only when insert-if-missing is truly desired."
          }
        ]
      },
      {
        "title": "8. Working with Nested Objects & Arrays",
        "summary": "Query embedded subdocuments and mutate array fields cleanly.",
        "lessons": [
          {
            "title": "Dot Notation, $push & $pull",
            "overview": "Query nested fields with 'address.city' dot notation and update arrays using $push, $addToSet, and $pull.",
            "why": "Tags, comments, and course badges live cleanly inside array fields.",
            "steps": [
              "Start with the core goal: Query nested fields with 'address.city' dot notation and update arrays using $push, $addToSet, and $pull.",
              "Study the standard syntax pattern (`db.students.updateOne({ name: 'Asha' }, { $addToSet: { skills: 'Docker' } })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Adds 'python' only once even if called twice.`).",
              "Avoid common pitfalls (Using $push when you meant $addToSet, creating duplicate tags), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.students.updateOne({ name: 'Asha' }, { $addToSet: { skills: 'Docker' } })",
            "examples": [
              {
                "title": "Dot Notation, $push & $pull Example",
                "lang": "MongoDB",
                "code": "db.students.updateOne({ name: 'Asha' }, { $addToSet: { tags: 'python' } });",
                "output": "Adds 'python' only once even if called twice.",
                "lineByLine": [
                  "Line 1 (`db.students.updateOne({ name: 'Asha' }, { $addToSet: { tags: 'python' } });`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: $pull removes matching elements from an array."
                ]
              }
            ],
            "useCases": [
              "Applying Dot Notation, $push & $pull in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using $push when you meant $addToSet, creating duplicate tags. Fix: Prefer $addToSet for unique tag lists."
            ],
            "bestPractices": [
              "Prefer $addToSet for unique tag lists."
            ],
            "recap": "Dot Notation, $push & $pull helps you structure and query MongoDB data accurately.",
            "practice": "Remove 'draft' from a tags array.",
            "solution": "db.posts.updateOne({ _id: 1 }, { $pull: { tags: 'draft' } });"
          },
          {
            "title": "Working with Nested Objects & Arrays: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind Dot Notation, $push & $pull. Here you practice applying Working with Nested Objects & Arrays reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (Dot Notation, $push & $pull) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.students.updateOne({ name: 'Asha' }, { $addToSet: { skills: 'Docker' } })`.",
              "Inspect the typical pitfall developers hit here: Using $push when you meant $addToSet, creating duplicate tags. Fix: Prefer $addToSet for unique tag lists.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.students.updateOne({ name: 'Asha' }, { $addToSet: { skills: 'Docker' } })",
            "examples": [
              {
                "title": "Applied Working with Nested Objects & Arrays & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.students.updateOne({ name: 'Asha' }, { $addToSet: { tags: 'python' } });\n\n// Applied check from practice:\ndb.posts.updateOne({ _id: 1 }, { $pull: { tags: 'draft' } });",
                "output": "Adds 'python' only once even if called twice.",
                "lineByLine": [
                  "Demonstrates combining the core Dot Notation, $push & $pull pattern with verified practice logic.",
                  "Avoids pitfall: Using $push when you meant $addToSet, creating duplicate tags. Fix: Prefer $addToSet for unique tag lists.",
                  "Applies best practice cleanly: Prefer $addToSet for unique tag lists."
                ]
              }
            ],
            "useCases": [
              "Applying Dot Notation, $push & $pull in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using $push when you meant $addToSet, creating duplicate tags. Fix: Prefer $addToSet for unique tag lists.",
              "Forgetting to re-test Working with Nested Objects & Arrays behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Prefer $addToSet for unique tag lists.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Working with Nested Objects & Arrays syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Working with Nested Objects & Arrays), which practice should you follow to avoid common mistakes?",
            "solution": "db.posts.updateOne({ _id: 1 }, { $pull: { tags: 'draft' } });"
          }
        ],
        "practicalTask": {
          "title": "Working with Nested Objects & Arrays Practice",
          "goal": "Apply Working with Nested Objects & Arrays in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how Dot Notation, $push & $pull behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.students.updateOne({ name: 'Asha' }, { $addToSet: { tags: 'python' } });",
          "expected": "Adds 'python' only once even if called twice."
        },
        "quiz": [
          {
            "q": "In MongoDB (Working with Nested Objects & Arrays), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer $addToSet for unique tag lists.",
              "Using $push when you meant $addToSet, creating duplicate tags.",
              "Skip testing edge cases and assume defaults handle Working with Nested Objects & Arrays",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer $addToSet for unique tag lists."
          }
        ]
      },
      {
        "title": "9. Deleting Documents Safely",
        "summary": "Remove targeted records with deleteOne and deleteMany.",
        "lessons": [
          {
            "title": "deleteOne and deleteMany",
            "overview": "deleteOne removes at most 1 matching document; deleteMany removes all matches.",
            "why": "Clean up expired sessions or canceled items safely.",
            "steps": [
              "Start with the core goal: deleteOne removes at most 1 matching document; deleteMany removes all matches.",
              "Study the standard syntax pattern (`db.sessions.deleteMany({ expired: true })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{ deletedCount: 1 }`).",
              "Avoid common pitfalls (Passing an empty {} filter accidentally to deleteMany), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.sessions.deleteMany({ expired: true })",
            "examples": [
              {
                "title": "deleteOne and deleteMany Example",
                "lang": "MongoDB",
                "code": "db.students.deleteOne({ name: 'TempUser' });",
                "output": "{ deletedCount: 1 }",
                "lineByLine": [
                  "Line 1 (`db.students.deleteOne({ name: 'TempUser' });`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Returns deletedCount so you know if anything matched."
                ]
              }
            ],
            "useCases": [
              "Applying deleteOne and deleteMany in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Passing an empty {} filter accidentally to deleteMany. Fix: Consider a soft-delete flag { archived: true } for important user records."
            ],
            "bestPractices": [
              "Consider a soft-delete flag { archived: true } for important user records."
            ],
            "recap": "deleteOne and deleteMany helps you structure and query MongoDB data accurately.",
            "practice": "Delete all logs older than flag archived=true.",
            "solution": "db.logs.deleteMany({ archived: true });"
          },
          {
            "title": "Deleting Documents Safely: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind deleteOne and deleteMany. Here you practice applying Deleting Documents Safely reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (deleteOne and deleteMany) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.sessions.deleteMany({ expired: true })`.",
              "Inspect the typical pitfall developers hit here: Passing an empty {} filter accidentally to deleteMany. Fix: Consider a soft-delete flag { archived: true } for important user records.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.sessions.deleteMany({ expired: true })",
            "examples": [
              {
                "title": "Applied Deleting Documents Safely & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.students.deleteOne({ name: 'TempUser' });\n\n// Applied check from practice:\ndb.logs.deleteMany({ archived: true });",
                "output": "{ deletedCount: 1 }",
                "lineByLine": [
                  "Demonstrates combining the core deleteOne and deleteMany pattern with verified practice logic.",
                  "Avoids pitfall: Passing an empty {} filter accidentally to deleteMany. Fix: Consider a soft-delete flag { archived: true } for important user records.",
                  "Applies best practice cleanly: Consider a soft-delete flag { archived: true } for important user records."
                ]
              }
            ],
            "useCases": [
              "Applying deleteOne and deleteMany in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Passing an empty {} filter accidentally to deleteMany. Fix: Consider a soft-delete flag { archived: true } for important user records.",
              "Forgetting to re-test Deleting Documents Safely behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Consider a soft-delete flag { archived: true } for important user records.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Deleting Documents Safely syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Deleting Documents Safely), which practice should you follow to avoid common mistakes?",
            "solution": "db.logs.deleteMany({ archived: true });"
          }
        ],
        "practicalTask": {
          "title": "Deleting Documents Safely Practice",
          "goal": "Apply Deleting Documents Safely in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how deleteOne and deleteMany behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.students.deleteOne({ name: 'TempUser' });",
          "expected": "{ deletedCount: 1 }"
        },
        "quiz": [
          {
            "q": "In MongoDB (Deleting Documents Safely), which practice should you follow to avoid common mistakes?",
            "options": [
              "Consider a soft-delete flag { archived: true } for important user records.",
              "Passing an empty {} filter accidentally to deleteMany.",
              "Skip testing edge cases and assume defaults handle Deleting Documents Safely",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Consider a soft-delete flag { archived: true } for important user records."
          }
        ]
      },
      {
        "title": "10. Data Modeling: Embedding vs Referencing",
        "summary": "Design fast MongoDB schemas tailored to query patterns.",
        "lessons": [
          {
            "title": "When to Embed vs Reference",
            "overview": "Embed data that is read together and bounded (order items); reference unbounded or shared data (users, huge logs).",
            "why": "Good schema modeling avoids slow application-side joins and 16MB document bloat.",
            "steps": [
              "Start with the core goal: Embed data that is read together and bounded (order items); reference unbounded or shared data (users, huge logs).",
              "Study the standard syntax pattern (`{ orderId: 1, items: [{ sku: 'A1', qty: 2 }] }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Fetched in a single disk read without joins.`).",
              "Avoid common pitfalls (Embedding 50,000 comments inside a blog post document), then try the Practice Exercise below before moving on."
            ],
            "syntax": "{ orderId: 1, items: [{ sku: 'A1', qty: 2 }] }",
            "examples": [
              {
                "title": "When to Embed vs Reference Example",
                "lang": "MongoDB",
                "code": "// Embedded address\n{ name: 'Asha', address: { city: 'Guntur', country: 'IN' } }",
                "output": "Fetched in a single disk read without joins.",
                "lineByLine": [
                  "Line 1 (Comment): Embedded address",
                  "Line 2 (`{ name: 'Asha', address: { city: 'Guntur', country: 'IN' } }`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Keep frequently accessed small objects embedded."
                ]
              }
            ],
            "useCases": [
              "Applying When to Embed vs Reference in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Embedding 50,000 comments inside a blog post document. Fix: Design your schema around your app's most frequent read queries."
            ],
            "bestPractices": [
              "Design your schema around your app's most frequent read queries."
            ],
            "recap": "When to Embed vs Reference helps you structure and query MongoDB data accurately.",
            "practice": "Would you embed or reference 100,000 sensor readings?",
            "solution": "Reference them in a separate readings collection with deviceId + timestamp."
          },
          {
            "title": "Data Modeling: Embedding vs Referencing: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind When to Embed vs Reference. Here you practice applying Data Modeling: Embedding vs Referencing reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (When to Embed vs Reference) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `{ orderId: 1, items: [{ sku: 'A1', qty: 2 }] }`.",
              "Inspect the typical pitfall developers hit here: Embedding 50,000 comments inside a blog post document. Fix: Design your schema around your app's most frequent read queries.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "{ orderId: 1, items: [{ sku: 'A1', qty: 2 }] }",
            "examples": [
              {
                "title": "Applied Data Modeling: Embedding vs Referencing & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "// Embedded address\n{ name: 'Asha', address: { city: 'Guntur', country: 'IN' } }\n// Key takeaway verified: Reference them in a separate readings collection with deviceId + timestamp.",
                "output": "Fetched in a single disk read without joins.",
                "lineByLine": [
                  "Demonstrates combining the core When to Embed vs Reference pattern with verified practice logic.",
                  "Avoids pitfall: Embedding 50,000 comments inside a blog post document. Fix: Design your schema around your app's most frequent read queries.",
                  "Applies best practice cleanly: Design your schema around your app's most frequent read queries."
                ]
              }
            ],
            "useCases": [
              "Applying When to Embed vs Reference in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Embedding 50,000 comments inside a blog post document. Fix: Design your schema around your app's most frequent read queries.",
              "Forgetting to re-test Data Modeling: Embedding vs Referencing behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Design your schema around your app's most frequent read queries.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Data Modeling: Embedding vs Referencing syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Data Modeling: Embedding vs Referencing), which practice should you follow to avoid common mistakes?",
            "solution": "Reference them in a separate readings collection with deviceId + timestamp."
          }
        ],
        "practicalTask": {
          "title": "Data Modeling: Embedding vs Referencing Practice",
          "goal": "Apply Data Modeling: Embedding vs Referencing in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how When to Embed vs Reference behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Embedded address\n{ name: 'Asha', address: { city: 'Guntur', country: 'IN' } }",
          "expected": "Fetched in a single disk read without joins."
        },
        "quiz": [
          {
            "q": "In MongoDB (Data Modeling: Embedding vs Referencing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Design your schema around your app's most frequent read queries.",
              "Embedding 50,000 comments inside a blog post document.",
              "Skip testing edge cases and assume defaults handle Data Modeling: Embedding vs Referencing",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Design your schema around your app's most frequent read queries."
          }
        ]
      },
      {
        "title": "11. Indexing for Fast Queries",
        "summary": "Eliminate slow collection scans with single, compound, and unique indexes.",
        "lessons": [
          {
            "title": "createIndex & explain('executionStats')",
            "overview": "Indexes store sorted B-Tree pointers so MongoDB jumps straight to matching documents.",
            "why": "Without indexes, every query scans 100% of documents (COLLSCAN).",
            "steps": [
              "Start with the core goal: Indexes store sorted B-Tree pointers so MongoDB jumps straight to matching documents.",
              "Study the standard syntax pattern (`db.users.createIndex({ email: 1 }, { unique: true })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`'category_1_hours_-1'`).",
              "Avoid common pitfalls (Creating redundant indexes on every field (slows writes and eats RAM)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.users.createIndex({ email: 1 }, { unique: true })",
            "examples": [
              {
                "title": "createIndex & explain('executionStats') Example",
                "lang": "MongoDB",
                "code": "db.courses.createIndex({ category: 1, hours: -1 });",
                "output": "'category_1_hours_-1'",
                "lineByLine": [
                  "Line 1 (`db.courses.createIndex({ category: 1, hours: -1 });`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Supports fast filtering by category sorted by hours."
                ]
              }
            ],
            "useCases": [
              "Applying createIndex & explain('executionStats') in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Creating redundant indexes on every field (slows writes and eats RAM). Fix: Check .explain('executionStats') to confirm IXSCAN."
            ],
            "bestPractices": [
              "Check .explain('executionStats') to confirm IXSCAN."
            ],
            "recap": "createIndex & explain('executionStats') helps you structure and query MongoDB data accurately.",
            "practice": "Create a unique index on username.",
            "solution": "db.users.createIndex({ username: 1 }, { unique: true });"
          },
          {
            "title": "Indexing for Fast Queries: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind createIndex & explain('executionStats'). Here you practice applying Indexing for Fast Queries reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (createIndex & explain('executionStats')) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.users.createIndex({ email: 1 }, { unique: true })`.",
              "Inspect the typical pitfall developers hit here: Creating redundant indexes on every field (slows writes and eats RAM). Fix: Check .explain('executionStats') to confirm IXSCAN.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.users.createIndex({ email: 1 }, { unique: true })",
            "examples": [
              {
                "title": "Applied Indexing for Fast Queries & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.courses.createIndex({ category: 1, hours: -1 });\n\n// Applied check from practice:\ndb.users.createIndex({ username: 1 }, { unique: true });",
                "output": "'category_1_hours_-1'",
                "lineByLine": [
                  "Demonstrates combining the core createIndex & explain('executionStats') pattern with verified practice logic.",
                  "Avoids pitfall: Creating redundant indexes on every field (slows writes and eats RAM). Fix: Check .explain('executionStats') to confirm IXSCAN.",
                  "Applies best practice cleanly: Check .explain('executionStats') to confirm IXSCAN."
                ]
              }
            ],
            "useCases": [
              "Applying createIndex & explain('executionStats') in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Creating redundant indexes on every field (slows writes and eats RAM). Fix: Check .explain('executionStats') to confirm IXSCAN.",
              "Forgetting to re-test Indexing for Fast Queries behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Check .explain('executionStats') to confirm IXSCAN.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Indexing for Fast Queries syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Indexing for Fast Queries), which practice should you follow to avoid common mistakes?",
            "solution": "db.users.createIndex({ username: 1 }, { unique: true });"
          }
        ],
        "practicalTask": {
          "title": "Indexing for Fast Queries Practice",
          "goal": "Apply Indexing for Fast Queries in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how createIndex & explain('executionStats') behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.courses.createIndex({ category: 1, hours: -1 });",
          "expected": "'category_1_hours_-1'"
        },
        "quiz": [
          {
            "q": "In MongoDB (Indexing for Fast Queries), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check .explain('executionStats') to confirm IXSCAN.",
              "Creating redundant indexes on every field (slows writes and eats RAM).",
              "Skip testing edge cases and assume defaults handle Indexing for Fast Queries",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check .explain('executionStats') to confirm IXSCAN."
          }
        ]
      },
      {
        "title": "12. Aggregation Pipeline Fundamentals",
        "summary": "Transform and summarize collections stage by stage.",
        "lessons": [
          {
            "title": "CRUD Queries & Aggregation Pipeline",
            "overview": "Each document is a self-contained JSON-like object with an automatic _id; aggregation stages ($match, $group, $sort) process documents like an assembly line.",
            "why": "Hierarchical objects (a post with tags, or an order with line items) fit naturally in a single document without multi-table joins.",
            "steps": [
              "Use $set in updateOne so you don't overwrite the whole document.",
              "Create indexes on frequently filtered fields.",
              "Filter early with $match at the start of aggregation pipelines."
            ],
            "syntax": "db.courses.updateOne({ _id: 1 }, { $set: { active: true } })",
            "examples": [
              {
                "title": "Aggregation Pipeline: Courses per Category",
                "lang": "MongoDB Shell (mongosh)",
                "code": "db.courses.insertMany([\n  { title: 'MongoDB', category: 'Databases', hours: 6 },\n  { title: 'SQL', category: 'Databases', hours: 10 },\n  { title: 'Docker', category: 'DevOps', hours: 8 }\n]);\n\ndb.courses.aggregate([\n  { $match: { hours: { $gte: 6 } } },\n  { $group: { _id: '$category', totalHours: { $sum: '$hours' }, count: { $sum: 1 } } },\n  { $sort: { totalHours: -1 } }\n]);",
                "output": "[ { _id: 'Databases', totalHours: 16, count: 2 }, { _id: 'DevOps', totalHours: 8, count: 1 } ]",
                "lineByLine": [
                  "$match filters first so fewer documents enter $group.",
                  "$sum: 1 counts documents per group."
                ]
              }
            ],
            "useCases": [
              "Content management & catalogs",
              "IoT event streams",
              "MERN stack apps"
            ],
            "commonErrors": [
              "Calling updateOne(filter, { name: 'New' }) without $set, which fails or replaces the entire document. Fix: Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments)."
            ],
            "bestPractices": [
              "Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments)."
            ],
            "recap": "MongoDB pairs flexible BSON documents with $set updates and staged aggregation pipelines.",
            "practice": "Write a MongoDB find() query matching courses with hours > 5, returning only title.",
            "solution": "db.courses.find({ hours: { $gt: 5 } }, { title: 1, _id: 0 })"
          },
          {
            "title": "Aggregation Pipeline Fundamentals: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind CRUD Queries & Aggregation Pipeline. Here you practice applying Aggregation Pipeline Fundamentals reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (CRUD Queries & Aggregation Pipeline) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.courses.updateOne({ _id: 1 }, { $set: { active: true } })`.",
              "Inspect the typical pitfall developers hit here: Calling updateOne(filter, { name: 'New' }) without $set, which fails or replaces the entire document. Fix: Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments).",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.courses.updateOne({ _id: 1 }, { $set: { active: true } })",
            "examples": [
              {
                "title": "Applied Aggregation Pipeline Fundamentals & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.courses.insertMany([\n  { title: 'MongoDB', category: 'Databases', hours: 6 },\n  { title: 'SQL', category: 'Databases', hours: 10 },\n  { title: 'Docker', category: 'DevOps', hours: 8 }\n]);\n\ndb.courses.aggregate([\n  { $match: { hours: { $gte: 6 } } },\n  { $group: { _id: '$category', totalHours: { $sum: '$hours' }, count: { $sum: 1 } } },\n  { $sort: { totalHours: -1 } }\n]);\n\n// Applied check from practice:\ndb.courses.find({ hours: { $gt: 5 } }, { title: 1, _id: 0 })",
                "output": "[ { _id: 'Databases', totalHours: 16, count: 2 }, { _id: 'DevOps', totalHours: 8, count: 1 } ]",
                "lineByLine": [
                  "Demonstrates combining the core CRUD Queries & Aggregation Pipeline pattern with verified practice logic.",
                  "Avoids pitfall: Calling updateOne(filter, { name: 'New' }) without $set, which fails or replaces the entire document. Fix: Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments).",
                  "Applies best practice cleanly: Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments)."
                ]
              }
            ],
            "useCases": [
              "Content management & catalogs",
              "IoT event streams",
              "MERN stack apps"
            ],
            "commonErrors": [
              "Calling updateOne(filter, { name: 'New' }) without $set, which fails or replaces the entire document. Fix: Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments).",
              "Forgetting to re-test Aggregation Pipeline Fundamentals behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments).",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Aggregation Pipeline Fundamentals syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Aggregation Pipeline Fundamentals), which practice should you follow to avoid common mistakes?",
            "solution": "db.courses.find({ hours: { $gt: 5 } }, { title: 1, _id: 0 })"
          }
        ],
        "practicalTask": {
          "title": "Aggregation Pipeline Fundamentals Practice",
          "goal": "Apply Aggregation Pipeline Fundamentals in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how CRUD Queries & Aggregation Pipeline behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.courses.insertMany([\n  { title: 'MongoDB', category: 'Databases', hours: 6 },\n  { title: 'SQL', category: 'Databases', hours: 10 },\n  { title: 'Docker', category: 'DevOps', hours: 8 }\n]);\n\ndb.courses.aggregate([\n  { $match: { hours: { $gte: 6 } } },\n  { $group: { _id: '$category', totalHours: { $sum: '$hours' }, count: { $sum: 1 } } },\n  { $sort: { totalHours: -1 } }\n]);",
          "expected": "[ { _id: 'Databases', totalHours: 16, count: 2 }, { _id: 'DevOps', totalHours: 8, count: 1 } ]"
        },
        "quiz": [
          {
            "q": "In MongoDB (Aggregation Pipeline Fundamentals), which practice should you follow to avoid common mistakes?",
            "options": [
              "Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments).",
              "Calling updateOne(filter, { name: 'New' }) without $set, which fails or replaces the entire document.",
              "Skip testing edge cases and assume defaults handle Aggregation Pipeline Fundamentals",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Embed bounded sub-data (like 3 tags), reference unbounded collections (like 100k comments)."
          }
        ]
      },
      {
        "title": "13. Advanced Aggregation ($unwind & $lookup)",
        "summary": "Flatten arrays and join related collections when needed.",
        "lessons": [
          {
            "title": "$unwind and $lookup",
            "overview": "$unwind splits each array item into its own document; $lookup performs a left outer join with another collection.",
            "why": "Count tag popularity across courses or attach author details to posts.",
            "steps": [
              "Start with the core goal: $unwind splits each array item into its own document; $lookup performs a left outer join with another collection.",
              "Study the standard syntax pattern (`db.courses.aggregate([{ $unwind: '$tags' }, { $group: { _id: '$tags', n: { $sum: 1 } } }])`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Attaches matching user document array as 'author'.`).",
              "Avoid common pitfalls (Using $lookup constantly like SQL (re-evaluate embedding if joining on every read)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.courses.aggregate([{ $unwind: '$tags' }, { $group: { _id: '$tags', n: { $sum: 1 } } }])",
            "examples": [
              {
                "title": "$unwind and $lookup Example",
                "lang": "MongoDB",
                "code": "db.posts.aggregate([\n  { $lookup: { from: 'users', localField: 'authorId', foreignField: '_id', as: 'author' } }\n]);",
                "output": "Attaches matching user document array as 'author'.",
                "lineByLine": [
                  "Line 1 (`db.posts.aggregate([`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`{ $lookup: { from: 'users', localField: 'authorId', foreignField: '_id', as: 'author' } }`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`]);`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Index foreignField in the target collection so $lookup stays fast."
                ]
              }
            ],
            "useCases": [
              "Applying $unwind and $lookup in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using $lookup constantly like SQL (re-evaluate embedding if joining on every read). Fix: Keep foreign keys indexed."
            ],
            "bestPractices": [
              "Keep foreign keys indexed."
            ],
            "recap": "$unwind and $lookup helps you structure and query MongoDB data accurately.",
            "practice": "Count occurrences of each skill in students.skills.",
            "solution": "db.students.aggregate([{ $unwind: '$skills' }, { $group: { _id: '$skills', c: { $sum: 1 } } }]);"
          },
          {
            "title": "Advanced Aggregation ($unwind & $lookup): Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind $unwind and $lookup. Here you practice applying Advanced Aggregation ($unwind & $lookup) reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 ($unwind and $lookup) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.courses.aggregate([{ $unwind: '$tags' }, { $group: { _id: '$tags', n: { $sum: 1 } } }])`.",
              "Inspect the typical pitfall developers hit here: Using $lookup constantly like SQL (re-evaluate embedding if joining on every read). Fix: Keep foreign keys indexed.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.courses.aggregate([{ $unwind: '$tags' }, { $group: { _id: '$tags', n: { $sum: 1 } } }])",
            "examples": [
              {
                "title": "Applied Advanced Aggregation ($unwind & $lookup) & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.posts.aggregate([\n  { $lookup: { from: 'users', localField: 'authorId', foreignField: '_id', as: 'author' } }\n]);\n\n// Applied check from practice:\ndb.students.aggregate([{ $unwind: '$skills' }, { $group: { _id: '$skills', c: { $sum: 1 } } }]);",
                "output": "Attaches matching user document array as 'author'.",
                "lineByLine": [
                  "Demonstrates combining the core $unwind and $lookup pattern with verified practice logic.",
                  "Avoids pitfall: Using $lookup constantly like SQL (re-evaluate embedding if joining on every read). Fix: Keep foreign keys indexed.",
                  "Applies best practice cleanly: Keep foreign keys indexed."
                ]
              }
            ],
            "useCases": [
              "Applying $unwind and $lookup in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using $lookup constantly like SQL (re-evaluate embedding if joining on every read). Fix: Keep foreign keys indexed.",
              "Forgetting to re-test Advanced Aggregation ($unwind & $lookup) behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Keep foreign keys indexed.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Advanced Aggregation ($unwind & $lookup) syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Advanced Aggregation ($unwind & $lookup)), which practice should you follow to avoid common mistakes?",
            "solution": "db.students.aggregate([{ $unwind: '$skills' }, { $group: { _id: '$skills', c: { $sum: 1 } } }]);"
          }
        ],
        "practicalTask": {
          "title": "Advanced Aggregation ($unwind & $lookup) Practice",
          "goal": "Apply Advanced Aggregation ($unwind & $lookup) in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how $unwind and $lookup behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.posts.aggregate([\n  { $lookup: { from: 'users', localField: 'authorId', foreignField: '_id', as: 'author' } }\n]);",
          "expected": "Attaches matching user document array as 'author'."
        },
        "quiz": [
          {
            "q": "In MongoDB (Advanced Aggregation ($unwind & $lookup)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep foreign keys indexed.",
              "Using $lookup constantly like SQL (re-evaluate embedding if joining on every read).",
              "Skip testing edge cases and assume defaults handle Advanced Aggregation ($unwind & $lookup)",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep foreign keys indexed."
          }
        ]
      },
      {
        "title": "14. Schema Validation & Transactions",
        "summary": "Enforce document rules and multi-document ACID writes.",
        "lessons": [
          {
            "title": "JSON Schema Validation",
            "overview": "Collections can enforce $jsonSchema rules on required fields and types.",
            "why": "Protects your database against malformed writes from buggy scripts.",
            "steps": [
              "Start with the core goal: Collections can enforce $jsonSchema rules on required fields and types.",
              "Study the standard syntax pattern (`db.createCollection('users', { validator: { $jsonSchema: { required: ['email'] } } })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{ ok: 1 }`).",
              "Avoid common pitfalls (Assuming NoSQL means zero validation), then try the Practice Exercise below before moving on."
            ],
            "syntax": "db.createCollection('users', { validator: { $jsonSchema: { required: ['email'] } } })",
            "examples": [
              {
                "title": "JSON Schema Validation Example",
                "lang": "MongoDB",
                "code": "db.runCommand({ collMod: 'students', validator: { $jsonSchema: { bsonType: 'object', required: ['name'], properties: { name: { bsonType: 'string' } } } } });",
                "output": "{ ok: 1 }",
                "lineByLine": [
                  "Line 1 (`db.runCommand({ collMod: 'students', validator: { $jsonSchema: { bsonType: 'object', required: ['name'], properties: { name: { bsonType: 'string' } } } } });`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Rejects documents missing a string 'name' field."
                ]
              }
            ],
            "useCases": [
              "Applying JSON Schema Validation in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Assuming NoSQL means zero validation. Fix: Combine backend validation (Zod/Pydantic) with DB schema rules."
            ],
            "bestPractices": [
              "Combine backend validation (Zod/Pydantic) with DB schema rules."
            ],
            "recap": "JSON Schema Validation helps you structure and query MongoDB data accurately.",
            "practice": "Require 'title' string on courses.",
            "solution": "required: ['title'], properties: { title: { bsonType: 'string' } }"
          },
          {
            "title": "Schema Validation & Transactions: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind JSON Schema Validation. Here you practice applying Schema Validation & Transactions reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (JSON Schema Validation) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `db.createCollection('users', { validator: { $jsonSchema: { required: ['email'] } } })`.",
              "Inspect the typical pitfall developers hit here: Assuming NoSQL means zero validation. Fix: Combine backend validation (Zod/Pydantic) with DB schema rules.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "db.createCollection('users', { validator: { $jsonSchema: { required: ['email'] } } })",
            "examples": [
              {
                "title": "Applied Schema Validation & Transactions & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "db.runCommand({ collMod: 'students', validator: { $jsonSchema: { bsonType: 'object', required: ['name'], properties: { name: { bsonType: 'string' } } } } });\n\n// Applied check from practice:\nrequired: ['title'], properties: { title: { bsonType: 'string' } }",
                "output": "{ ok: 1 }",
                "lineByLine": [
                  "Demonstrates combining the core JSON Schema Validation pattern with verified practice logic.",
                  "Avoids pitfall: Assuming NoSQL means zero validation. Fix: Combine backend validation (Zod/Pydantic) with DB schema rules.",
                  "Applies best practice cleanly: Combine backend validation (Zod/Pydantic) with DB schema rules."
                ]
              }
            ],
            "useCases": [
              "Applying JSON Schema Validation in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Assuming NoSQL means zero validation. Fix: Combine backend validation (Zod/Pydantic) with DB schema rules.",
              "Forgetting to re-test Schema Validation & Transactions behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Combine backend validation (Zod/Pydantic) with DB schema rules.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Schema Validation & Transactions syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Schema Validation & Transactions), which practice should you follow to avoid common mistakes?",
            "solution": "required: ['title'], properties: { title: { bsonType: 'string' } }"
          }
        ],
        "practicalTask": {
          "title": "Schema Validation & Transactions Practice",
          "goal": "Apply Schema Validation & Transactions in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how JSON Schema Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "db.runCommand({ collMod: 'students', validator: { $jsonSchema: { bsonType: 'object', required: ['name'], properties: { name: { bsonType: 'string' } } } } });",
          "expected": "{ ok: 1 }"
        },
        "quiz": [
          {
            "q": "In MongoDB (Schema Validation & Transactions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Combine backend validation (Zod/Pydantic) with DB schema rules.",
              "Assuming NoSQL means zero validation.",
              "Skip testing edge cases and assume defaults handle Schema Validation & Transactions",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Combine backend validation (Zod/Pydantic) with DB schema rules."
          }
        ]
      },
      {
        "title": "15. Connecting MongoDB with Node.js & Python",
        "summary": "Read and write MongoDB safely from Mongoose/PyMongo apps.",
        "lessons": [
          {
            "title": "Safe Driver Connections & Env URIs",
            "overview": "Connect once at app startup using process.env.MONGO_URI or os.environ['MONGO_URI'].",
            "why": "Creating a new MongoClient on every HTTP request exhausts database sockets.",
            "steps": [
              "Start with the core goal: Connect once at app startup using process.env.MONGO_URI or os.environ['MONGO_URI'].",
              "Study the standard syntax pattern (`const client = new MongoClient(process.env.MONGO_URI);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Connecting safely via env URI`).",
              "Avoid common pitfalls (Hardcoding Atlas username/password strings in repo code), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const client = new MongoClient(process.env.MONGO_URI);",
            "examples": [
              {
                "title": "Safe Driver Connections & Env URIs Example",
                "lang": "MongoDB",
                "code": "import os\n# from pymongo import MongoClient\nuri = os.getenv('MONGO_URI', 'mongodb://localhost:27017')\nprint('Connecting safely via env URI')",
                "output": "Connecting safely via env URI",
                "lineByLine": [
                  "Line 1 (`import os`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (Comment): from pymongo import MongoClient",
                  "Line 3 (`uri = os.getenv('MONGO_URI', 'mongodb://localhost:27017')`): Executes a core MongoDB step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print('Connecting safely via env URI')`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Fallback defaults work locally while production uses env vars."
                ]
              }
            ],
            "useCases": [
              "Applying Safe Driver Connections & Env URIs in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Hardcoding Atlas username/password strings in repo code. Fix: Enable IP allowlists + TLS + least-privilege DB users."
            ],
            "bestPractices": [
              "Enable IP allowlists + TLS + least-privilege DB users."
            ],
            "recap": "Safe Driver Connections & Env URIs helps you structure and query MongoDB data accurately.",
            "practice": "Where should your MongoDB password live?",
            "solution": "In server-side environment variables (.env excluded from Git)."
          },
          {
            "title": "Connecting MongoDB with Node.js & Python: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind Safe Driver Connections & Env URIs. Here you practice applying Connecting MongoDB with Node.js & Python reliably in MongoDB, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real MongoDB projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (Safe Driver Connections & Env URIs) in this module",
              "Basic familiarity with running or testing MongoDB snippets"
            ],
            "steps": [
              "Review the core syntax rule: `const client = new MongoClient(process.env.MONGO_URI);`.",
              "Inspect the typical pitfall developers hit here: Hardcoding Atlas username/password strings in repo code. Fix: Enable IP allowlists + TLS + least-privilege DB users.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "const client = new MongoClient(process.env.MONGO_URI);",
            "examples": [
              {
                "title": "Applied Connecting MongoDB with Node.js & Python & Verification in MongoDB",
                "lang": "MongoDB",
                "code": "import os\n# from pymongo import MongoClient\nuri = os.getenv('MONGO_URI', 'mongodb://localhost:27017')\nprint('Connecting safely via env URI')\n\n// Applied check from practice:\nIn server-side environment variables (.env excluded from Git).",
                "output": "Connecting safely via env URI",
                "lineByLine": [
                  "Demonstrates combining the core Safe Driver Connections & Env URIs pattern with verified practice logic.",
                  "Avoids pitfall: Hardcoding Atlas username/password strings in repo code. Fix: Enable IP allowlists + TLS + least-privilege DB users.",
                  "Applies best practice cleanly: Enable IP allowlists + TLS + least-privilege DB users."
                ]
              }
            ],
            "useCases": [
              "Applying Safe Driver Connections & Env URIs in day-to-day MongoDB development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Hardcoding Atlas username/password strings in repo code. Fix: Enable IP allowlists + TLS + least-privilege DB users.",
              "Forgetting to re-test Connecting MongoDB with Node.js & Python behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Enable IP allowlists + TLS + least-privilege DB users.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Connecting MongoDB with Node.js & Python syntax with defensive checks, you make your MongoDB code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In MongoDB (Connecting MongoDB with Node.js & Python), which practice should you follow to avoid common mistakes?",
            "solution": "In server-side environment variables (.env excluded from Git)."
          }
        ],
        "practicalTask": {
          "title": "Connecting MongoDB with Node.js & Python Practice",
          "goal": "Apply Connecting MongoDB with Node.js & Python in a small MongoDB script.",
          "steps": [
            "Read the lesson overview and trace how Safe Driver Connections & Env URIs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import os\n# from pymongo import MongoClient\nuri = os.getenv('MONGO_URI', 'mongodb://localhost:27017')\nprint('Connecting safely via env URI')",
          "expected": "Connecting safely via env URI"
        },
        "quiz": [
          {
            "q": "In MongoDB (Connecting MongoDB with Node.js & Python), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable IP allowlists + TLS + least-privilege DB users.",
              "Hardcoding Atlas username/password strings in repo code.",
              "Skip testing edge cases and assume defaults handle Connecting MongoDB with Node.js & Python",
              "Copy code blindly without checking MongoDB output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable IP allowlists + TLS + least-privilege DB users."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Product Catalog & Analytics Pipeline",
        "difficulty": "Beginner",
        "description": "Design a MongoDB schema for products and reviews with text indexing and category aggregations.",
        "skills": [
          "MongoDB CRUD",
          "Aggregation",
          "Indexes"
        ],
        "requirements": [
          "Create index on sku (unique).",
          "Aggregate average rating per category."
        ],
        "setup": "MongoDB Atlas free tier or local mongod + mongosh.",
        "plan": [
          "Insert sample products.",
          "Create unique index.",
          "Run $group/$avg pipeline."
        ],
        "starterCode": "db.products.createIndex({ sku: 1 }, { unique: true })",
        "explanation": "Unique indexes prevent duplicate SKUs safely even under concurrent writes.",
        "expectedResult": "Fast indexed document store.",
        "extensions": [
          "Connect via Node Mongoose or Python pymongo."
        ]
      }
    ]
  },
  "postgresql": {
    "id": "postgresql",
    "title": "PostgreSQL",
    "category": "Databases",
    "difficulty": "Intermediate",
    "intro": "PostgreSQL is the world's most advanced open-source relational database—offering ACID transactions, JSONB, Window Functions, CTEs, and GIN indexes.",
    "prerequisites": [
      "Basic SQL (SELECT, JOIN, GROUP BY)"
    ],
    "outcomes": [
      "Write readable CTEs (WITH) and Window Functions (ROW_NUMBER, RANK)",
      "Store and query semi-structured JSONB alongside strict relational columns",
      "Analyze performance with EXPLAIN ANALYZE"
    ],
    "modules": [
      {
        "title": "1. PostgreSQL Architecture & psql Basics",
        "summary": "Understand Postgres databases, schemas, and essential psql meta-commands.",
        "lessons": [
          {
            "title": "Why PostgreSQL & psql Essentials",
            "overview": "PostgreSQL is an enterprise-grade ACID object-relational database supporting rich types, JSONB, and extensions.",
            "why": "Startups and enterprises trust Postgres for data integrity and advanced SQL.",
            "steps": [
              "Start with the core goal: PostgreSQL is an enterprise-grade ACID object-relational database supporting rich types, JSONB, and extensions.",
              "Study the standard syntax pattern (`\\dt`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`techspace | postgres`).",
              "Avoid common pitfalls (Forgetting semicolons on multi-line SQL statements in psql), then try the Practice Exercise below before moving on."
            ],
            "syntax": "\\dt\nSELECT version();",
            "examples": [
              {
                "title": "Why PostgreSQL & psql Essentials Example",
                "lang": "PostgreSQL",
                "code": "SELECT current_database(), current_user;",
                "output": "techspace | postgres",
                "lineByLine": [
                  "Line 1 (`SELECT current_database(), current_user;`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: psql backslash commands don't need semicolons."
                ]
              }
            ],
            "useCases": [
              "Applying Why PostgreSQL & psql Essentials in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting semicolons on multi-line SQL statements in psql. Fix: Use separate schemas or databases per project."
            ],
            "bestPractices": [
              "Use separate schemas or databases per project."
            ],
            "recap": "Why PostgreSQL & psql Essentials helps you structure and query PostgreSQL data accurately.",
            "practice": "Which psql command lists all tables?",
            "solution": "\\dt"
          },
          {
            "title": "PostgreSQL Architecture & psql Basics: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind Why PostgreSQL & psql Essentials. Here you practice applying PostgreSQL Architecture & psql Basics reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (Why PostgreSQL & psql Essentials) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `\\dt`.",
              "Inspect the typical pitfall developers hit here: Forgetting semicolons on multi-line SQL statements in psql. Fix: Use separate schemas or databases per project.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "\\dt\nSELECT version();",
            "examples": [
              {
                "title": "Applied PostgreSQL Architecture & psql Basics & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "SELECT current_database(), current_user;\n-- Key takeaway verified: \\dt",
                "output": "techspace | postgres",
                "lineByLine": [
                  "Demonstrates combining the core Why PostgreSQL & psql Essentials pattern with verified practice logic.",
                  "Avoids pitfall: Forgetting semicolons on multi-line SQL statements in psql. Fix: Use separate schemas or databases per project.",
                  "Applies best practice cleanly: Use separate schemas or databases per project."
                ]
              }
            ],
            "useCases": [
              "Applying Why PostgreSQL & psql Essentials in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting semicolons on multi-line SQL statements in psql. Fix: Use separate schemas or databases per project.",
              "Forgetting to re-test PostgreSQL Architecture & psql Basics behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Use separate schemas or databases per project.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean PostgreSQL Architecture & psql Basics syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (PostgreSQL Architecture & psql Basics), which practice should you follow to avoid common mistakes?",
            "solution": "\\dt"
          }
        ],
        "practicalTask": {
          "title": "PostgreSQL Architecture & psql Basics Practice",
          "goal": "Apply PostgreSQL Architecture & psql Basics in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how Why PostgreSQL & psql Essentials behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT current_database(), current_user;",
          "expected": "techspace | postgres"
        },
        "quiz": [
          {
            "q": "In PostgreSQL (PostgreSQL Architecture & psql Basics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use separate schemas or databases per project.",
              "Forgetting semicolons on multi-line SQL statements in psql.",
              "Skip testing edge cases and assume defaults handle PostgreSQL Architecture & psql Basics",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use separate schemas or databases per project."
          }
        ]
      },
      {
        "title": "2. Rich Data Types (SERIAL, UUID, TIMESTAMPTZ)",
        "summary": "Choose exact Postgres column types for IDs, money, and timezones.",
        "lessons": [
          {
            "title": "GENERATED ALWAYS AS IDENTITY & TIMESTAMPTZ",
            "overview": "Modern Postgres prefers GENERATED ALWAYS AS IDENTITY over legacy SERIAL, and TIMESTAMPTZ over TIMESTAMP.",
            "why": "TIMESTAMPTZ stores UTC instants safely regardless of server timezone.",
            "steps": [
              "Start with the core goal: Modern Postgres prefers GENERATED ALWAYS AS IDENTITY over legacy SERIAL, and TIMESTAMPTZ over TIMESTAMP.",
              "Study the standard syntax pattern (`CREATE TABLE orders (id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, total NUMERIC(10,2));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Table 'events' created with UTC-aware timestamp.`).",
              "Avoid common pitfalls (Using FLOAT/DOUBLE PRECISION for financial prices), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CREATE TABLE orders (id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, total NUMERIC(10,2));",
            "examples": [
              {
                "title": "GENERATED ALWAYS AS IDENTITY & TIMESTAMPTZ Example",
                "lang": "PostgreSQL",
                "code": "CREATE TABLE events (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  created_at TIMESTAMPTZ DEFAULT NOW()\n);",
                "output": "Table 'events' created with UTC-aware timestamp.",
                "lineByLine": [
                  "Line 1 (`CREATE TABLE events (`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`created_at TIMESTAMPTZ DEFAULT NOW()`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`);`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: NUMERIC avoids binary floating-point rounding errors on currency."
                ]
              }
            ],
            "useCases": [
              "Applying GENERATED ALWAYS AS IDENTITY & TIMESTAMPTZ in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using FLOAT/DOUBLE PRECISION for financial prices. Fix: Prefer TEXT over arbitrary VARCHAR(255) in Postgres (same internal speed!)."
            ],
            "bestPractices": [
              "Prefer TEXT over arbitrary VARCHAR(255) in Postgres (same internal speed!)."
            ],
            "recap": "GENERATED ALWAYS AS IDENTITY & TIMESTAMPTZ helps you structure and query PostgreSQL data accurately.",
            "practice": "Create a table with UUID primary key.",
            "solution": "CREATE TABLE tokens (id UUID PRIMARY KEY DEFAULT gen_random_uuid());"
          },
          {
            "title": "Rich Data Types (SERIAL, UUID, TIMESTAMPTZ): Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind GENERATED ALWAYS AS IDENTITY & TIMESTAMPTZ. Here you practice applying Rich Data Types (SERIAL, UUID, TIMESTAMPTZ) reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (GENERATED ALWAYS AS IDENTITY & TIMESTAMPTZ) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `CREATE TABLE orders (id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, total NUMERIC(10,2));`.",
              "Inspect the typical pitfall developers hit here: Using FLOAT/DOUBLE PRECISION for financial prices. Fix: Prefer TEXT over arbitrary VARCHAR(255) in Postgres (same internal speed!).",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "CREATE TABLE orders (id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, total NUMERIC(10,2));",
            "examples": [
              {
                "title": "Applied Rich Data Types (SERIAL, UUID, TIMESTAMPTZ) & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "CREATE TABLE events (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  created_at TIMESTAMPTZ DEFAULT NOW()\n);\n\n-- Applied check from practice:\nCREATE TABLE tokens (id UUID PRIMARY KEY DEFAULT gen_random_uuid());",
                "output": "Table 'events' created with UTC-aware timestamp.",
                "lineByLine": [
                  "Demonstrates combining the core GENERATED ALWAYS AS IDENTITY & TIMESTAMPTZ pattern with verified practice logic.",
                  "Avoids pitfall: Using FLOAT/DOUBLE PRECISION for financial prices. Fix: Prefer TEXT over arbitrary VARCHAR(255) in Postgres (same internal speed!).",
                  "Applies best practice cleanly: Prefer TEXT over arbitrary VARCHAR(255) in Postgres (same internal speed!)."
                ]
              }
            ],
            "useCases": [
              "Applying GENERATED ALWAYS AS IDENTITY & TIMESTAMPTZ in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using FLOAT/DOUBLE PRECISION for financial prices. Fix: Prefer TEXT over arbitrary VARCHAR(255) in Postgres (same internal speed!).",
              "Forgetting to re-test Rich Data Types (SERIAL, UUID, TIMESTAMPTZ) behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Prefer TEXT over arbitrary VARCHAR(255) in Postgres (same internal speed!).",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Rich Data Types (SERIAL, UUID, TIMESTAMPTZ) syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Rich Data Types (SERIAL, UUID, TIMESTAMPTZ)), which practice should you follow to avoid common mistakes?",
            "solution": "CREATE TABLE tokens (id UUID PRIMARY KEY DEFAULT gen_random_uuid());"
          }
        ],
        "practicalTask": {
          "title": "Rich Data Types (SERIAL, UUID, TIMESTAMPTZ) Practice",
          "goal": "Apply Rich Data Types (SERIAL, UUID, TIMESTAMPTZ) in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how GENERATED ALWAYS AS IDENTITY & TIMESTAMPTZ behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "CREATE TABLE events (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  created_at TIMESTAMPTZ DEFAULT NOW()\n);",
          "expected": "Table 'events' created with UTC-aware timestamp."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Rich Data Types (SERIAL, UUID, TIMESTAMPTZ)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer TEXT over arbitrary VARCHAR(255) in Postgres (same internal speed!).",
              "Using FLOAT/DOUBLE PRECISION for financial prices.",
              "Skip testing edge cases and assume defaults handle Rich Data Types (SERIAL, UUID, TIMESTAMPTZ)",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer TEXT over arbitrary VARCHAR(255) in Postgres (same internal speed!)."
          }
        ]
      },
      {
        "title": "3. Constraints & Domain Integrity",
        "summary": "Enforce business rules directly with CHECK, UNIQUE, and FOREIGN KEY.",
        "lessons": [
          {
            "title": "CHECK, UNIQUE & ON DELETE CASCADE",
            "overview": "Postgres constraints guarantee invalid rows never enter your database.",
            "why": "Foreign keys with ON DELETE RESTRICT prevent accidental orphan records.",
            "steps": [
              "Start with the core goal: Postgres constraints guarantee invalid rows never enter your database.",
              "Study the standard syntax pattern (`CREATE TABLE scores (id INT PRIMARY KEY, marks INT CHECK (marks BETWEEN 0 AND 100));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Deleting a user removes enrollments; deleting an enrolled course is blocked.`).",
              "Avoid common pitfalls (Putting ON DELETE CASCADE blindly on audit logs or invoices), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CREATE TABLE scores (id INT PRIMARY KEY, marks INT CHECK (marks BETWEEN 0 AND 100));",
            "examples": [
              {
                "title": "CHECK, UNIQUE & ON DELETE CASCADE Example",
                "lang": "PostgreSQL",
                "code": "CREATE TABLE enrollments (\n  user_id INT REFERENCES users(id) ON DELETE CASCADE,\n  course_id INT REFERENCES courses(id) ON DELETE RESTRICT\n);",
                "output": "Deleting a user removes enrollments; deleting an enrolled course is blocked.",
                "lineByLine": [
                  "Line 1 (`CREATE TABLE enrollments (`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`user_id INT REFERENCES users(id) ON DELETE CASCADE,`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`course_id INT REFERENCES courses(id) ON DELETE RESTRICT`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`);`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: ON DELETE RESTRICT guards against accidental catalog deletion."
                ]
              }
            ],
            "useCases": [
              "Applying CHECK, UNIQUE & ON DELETE CASCADE in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Putting ON DELETE CASCADE blindly on audit logs or invoices. Fix: Name constraints explicitly for readable error messages."
            ],
            "bestPractices": [
              "Name constraints explicitly for readable error messages."
            ],
            "recap": "CHECK, UNIQUE & ON DELETE CASCADE helps you structure and query PostgreSQL data accurately.",
            "practice": "Ensure discount_pct stays between 0 and 90.",
            "solution": "CHECK (discount_pct >= 0 AND discount_pct <= 90)"
          },
          {
            "title": "Constraints & Domain Integrity: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind CHECK, UNIQUE & ON DELETE CASCADE. Here you practice applying Constraints & Domain Integrity reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (CHECK, UNIQUE & ON DELETE CASCADE) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `CREATE TABLE scores (id INT PRIMARY KEY, marks INT CHECK (marks BETWEEN 0 AND 100));`.",
              "Inspect the typical pitfall developers hit here: Putting ON DELETE CASCADE blindly on audit logs or invoices. Fix: Name constraints explicitly for readable error messages.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "CREATE TABLE scores (id INT PRIMARY KEY, marks INT CHECK (marks BETWEEN 0 AND 100));",
            "examples": [
              {
                "title": "Applied Constraints & Domain Integrity & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "CREATE TABLE enrollments (\n  user_id INT REFERENCES users(id) ON DELETE CASCADE,\n  course_id INT REFERENCES courses(id) ON DELETE RESTRICT\n);\n\n-- Applied check from practice:\nCHECK (discount_pct >= 0 AND discount_pct <= 90)",
                "output": "Deleting a user removes enrollments; deleting an enrolled course is blocked.",
                "lineByLine": [
                  "Demonstrates combining the core CHECK, UNIQUE & ON DELETE CASCADE pattern with verified practice logic.",
                  "Avoids pitfall: Putting ON DELETE CASCADE blindly on audit logs or invoices. Fix: Name constraints explicitly for readable error messages.",
                  "Applies best practice cleanly: Name constraints explicitly for readable error messages."
                ]
              }
            ],
            "useCases": [
              "Applying CHECK, UNIQUE & ON DELETE CASCADE in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Putting ON DELETE CASCADE blindly on audit logs or invoices. Fix: Name constraints explicitly for readable error messages.",
              "Forgetting to re-test Constraints & Domain Integrity behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Name constraints explicitly for readable error messages.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Constraints & Domain Integrity syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Constraints & Domain Integrity), which practice should you follow to avoid common mistakes?",
            "solution": "CHECK (discount_pct >= 0 AND discount_pct <= 90)"
          }
        ],
        "practicalTask": {
          "title": "Constraints & Domain Integrity Practice",
          "goal": "Apply Constraints & Domain Integrity in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how CHECK, UNIQUE & ON DELETE CASCADE behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "CREATE TABLE enrollments (\n  user_id INT REFERENCES users(id) ON DELETE CASCADE,\n  course_id INT REFERENCES courses(id) ON DELETE RESTRICT\n);",
          "expected": "Deleting a user removes enrollments; deleting an enrolled course is blocked."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Constraints & Domain Integrity), which practice should you follow to avoid common mistakes?",
            "options": [
              "Name constraints explicitly for readable error messages.",
              "Putting ON DELETE CASCADE blindly on audit logs or invoices.",
              "Skip testing edge cases and assume defaults handle Constraints & Domain Integrity",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Name constraints explicitly for readable error messages."
          }
        ]
      },
      {
        "title": "4. UPSERT with ON CONFLICT",
        "summary": "Insert or update atomically without race conditions.",
        "lessons": [
          {
            "title": "INSERT ... ON CONFLICT DO UPDATE",
            "overview": "UPSERT atomically inserts a row or updates it if a unique conflict occurs.",
            "why": "Prevents race conditions when two requests try to create or increment the same record.",
            "steps": [
              "Start with the core goal: UPSERT atomically inserts a row or updates it if a unique conflict occurs.",
              "Study the standard syntax pattern (`INSERT INTO stats (day, hits) VALUES ('2026-12-17', 1) ON CONFLICT (day) DO UPDATE SET hits = stats.hits + 1;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Upserted row cleanly with zero duplicate-key errors.`).",
              "Avoid common pitfalls (Using ON CONFLICT on a column without a UNIQUE index), then try the Practice Exercise below before moving on."
            ],
            "syntax": "INSERT INTO stats (day, hits) VALUES ('2026-12-17', 1) ON CONFLICT (day) DO UPDATE SET hits = stats.hits + 1;",
            "examples": [
              {
                "title": "INSERT ... ON CONFLICT DO UPDATE Example",
                "lang": "PostgreSQL",
                "code": "INSERT INTO progress (user_id, lesson, done)\nVALUES (1, 'intro', true)\nON CONFLICT (user_id, lesson)\nDO UPDATE SET done = EXCLUDED.done;",
                "output": "Upserted row cleanly with zero duplicate-key errors.",
                "lineByLine": [
                  "Line 1 (`INSERT INTO progress (user_id, lesson, done)`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`VALUES (1, 'intro', true)`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`ON CONFLICT (user_id, lesson)`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`DO UPDATE SET done = EXCLUDED.done;`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: EXCLUDED holds the incoming row values."
                ]
              }
            ],
            "useCases": [
              "Applying INSERT ... ON CONFLICT DO UPDATE in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using ON CONFLICT on a column without a UNIQUE index. Fix: Use DO NOTHING when you simply want idempotent inserts."
            ],
            "bestPractices": [
              "Use DO NOTHING when you simply want idempotent inserts."
            ],
            "recap": "INSERT ... ON CONFLICT DO UPDATE helps you structure and query PostgreSQL data accurately.",
            "practice": "Write an idempotent insert ignoring duplicate emails.",
            "solution": "INSERT INTO subscribers(email) VALUES ('a@b.com') ON CONFLICT (email) DO NOTHING;"
          },
          {
            "title": "UPSERT with ON CONFLICT: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind INSERT ... ON CONFLICT DO UPDATE. Here you practice applying UPSERT with ON CONFLICT reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (INSERT ... ON CONFLICT DO UPDATE) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `INSERT INTO stats (day, hits) VALUES ('2026-12-17', 1) ON CONFLICT (day) DO UPDATE SET hits = stats.hits + 1;`.",
              "Inspect the typical pitfall developers hit here: Using ON CONFLICT on a column without a UNIQUE index. Fix: Use DO NOTHING when you simply want idempotent inserts.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "INSERT INTO stats (day, hits) VALUES ('2026-12-17', 1) ON CONFLICT (day) DO UPDATE SET hits = stats.hits + 1;",
            "examples": [
              {
                "title": "Applied UPSERT with ON CONFLICT & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "INSERT INTO progress (user_id, lesson, done)\nVALUES (1, 'intro', true)\nON CONFLICT (user_id, lesson)\nDO UPDATE SET done = EXCLUDED.done;\n\n-- Applied check from practice:\nINSERT INTO subscribers(email) VALUES ('a@b.com') ON CONFLICT (email) DO NOTHING;",
                "output": "Upserted row cleanly with zero duplicate-key errors.",
                "lineByLine": [
                  "Demonstrates combining the core INSERT ... ON CONFLICT DO UPDATE pattern with verified practice logic.",
                  "Avoids pitfall: Using ON CONFLICT on a column without a UNIQUE index. Fix: Use DO NOTHING when you simply want idempotent inserts.",
                  "Applies best practice cleanly: Use DO NOTHING when you simply want idempotent inserts."
                ]
              }
            ],
            "useCases": [
              "Applying INSERT ... ON CONFLICT DO UPDATE in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using ON CONFLICT on a column without a UNIQUE index. Fix: Use DO NOTHING when you simply want idempotent inserts.",
              "Forgetting to re-test UPSERT with ON CONFLICT behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Use DO NOTHING when you simply want idempotent inserts.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean UPSERT with ON CONFLICT syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (UPSERT with ON CONFLICT), which practice should you follow to avoid common mistakes?",
            "solution": "INSERT INTO subscribers(email) VALUES ('a@b.com') ON CONFLICT (email) DO NOTHING;"
          }
        ],
        "practicalTask": {
          "title": "UPSERT with ON CONFLICT Practice",
          "goal": "Apply UPSERT with ON CONFLICT in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how INSERT ... ON CONFLICT DO UPDATE behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "INSERT INTO progress (user_id, lesson, done)\nVALUES (1, 'intro', true)\nON CONFLICT (user_id, lesson)\nDO UPDATE SET done = EXCLUDED.done;",
          "expected": "Upserted row cleanly with zero duplicate-key errors."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (UPSERT with ON CONFLICT), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use DO NOTHING when you simply want idempotent inserts.",
              "Using ON CONFLICT on a column without a UNIQUE index.",
              "Skip testing edge cases and assume defaults handle UPSERT with ON CONFLICT",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use DO NOTHING when you simply want idempotent inserts."
          }
        ]
      },
      {
        "title": "5. RETURNING Clauses & Safe Mutations",
        "summary": "Get generated IDs and updated rows back in one query.",
        "lessons": [
          {
            "title": "INSERT/UPDATE ... RETURNING",
            "overview": "Postgres lets INSERT, UPDATE, and DELETE return affected columns immediately via RETURNING.",
            "why": "Saves an extra SELECT round-trip to learn a newly generated row ID.",
            "steps": [
              "Start with the core goal: Postgres lets INSERT, UPDATE, and DELETE return affected columns immediately via RETURNING.",
              "Study the standard syntax pattern (`INSERT INTO users (name) VALUES ('Asha') RETURNING id;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`id=1 | title='PostgreSQL'`).",
              "Avoid common pitfalls (Running a separate SELECT MAX(id) after INSERT (unsafe under concurrency!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "INSERT INTO users (name) VALUES ('Asha') RETURNING id;",
            "examples": [
              {
                "title": "INSERT/UPDATE ... RETURNING Example",
                "lang": "PostgreSQL",
                "code": "INSERT INTO courses (title) VALUES ('PostgreSQL') RETURNING id, title;",
                "output": "id=1 | title='PostgreSQL'",
                "lineByLine": [
                  "Line 1 (`INSERT INTO courses (title) VALUES ('PostgreSQL') RETURNING id, title;`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Returns the exact auto-generated id cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying INSERT/UPDATE ... RETURNING in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Running a separate SELECT MAX(id) after INSERT (unsafe under concurrency!). Fix: Always use RETURNING id in backend code."
            ],
            "bestPractices": [
              "Always use RETURNING id in backend code."
            ],
            "recap": "INSERT/UPDATE ... RETURNING helps you structure and query PostgreSQL data accurately.",
            "practice": "Update score and return the new score.",
            "solution": "UPDATE students SET score = score + 5 WHERE id = 1 RETURNING score;"
          },
          {
            "title": "RETURNING Clauses & Safe Mutations: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind INSERT/UPDATE ... RETURNING. Here you practice applying RETURNING Clauses & Safe Mutations reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (INSERT/UPDATE ... RETURNING) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `INSERT INTO users (name) VALUES ('Asha') RETURNING id;`.",
              "Inspect the typical pitfall developers hit here: Running a separate SELECT MAX(id) after INSERT (unsafe under concurrency!). Fix: Always use RETURNING id in backend code.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "INSERT INTO users (name) VALUES ('Asha') RETURNING id;",
            "examples": [
              {
                "title": "Applied RETURNING Clauses & Safe Mutations & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "INSERT INTO courses (title) VALUES ('PostgreSQL') RETURNING id, title;\n\n-- Applied check from practice:\nUPDATE students SET score = score + 5 WHERE id = 1 RETURNING score;",
                "output": "id=1 | title='PostgreSQL'",
                "lineByLine": [
                  "Demonstrates combining the core INSERT/UPDATE ... RETURNING pattern with verified practice logic.",
                  "Avoids pitfall: Running a separate SELECT MAX(id) after INSERT (unsafe under concurrency!). Fix: Always use RETURNING id in backend code.",
                  "Applies best practice cleanly: Always use RETURNING id in backend code."
                ]
              }
            ],
            "useCases": [
              "Applying INSERT/UPDATE ... RETURNING in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Running a separate SELECT MAX(id) after INSERT (unsafe under concurrency!). Fix: Always use RETURNING id in backend code.",
              "Forgetting to re-test RETURNING Clauses & Safe Mutations behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Always use RETURNING id in backend code.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean RETURNING Clauses & Safe Mutations syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (RETURNING Clauses & Safe Mutations), which practice should you follow to avoid common mistakes?",
            "solution": "UPDATE students SET score = score + 5 WHERE id = 1 RETURNING score;"
          }
        ],
        "practicalTask": {
          "title": "RETURNING Clauses & Safe Mutations Practice",
          "goal": "Apply RETURNING Clauses & Safe Mutations in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how INSERT/UPDATE ... RETURNING behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "INSERT INTO courses (title) VALUES ('PostgreSQL') RETURNING id, title;",
          "expected": "id=1 | title='PostgreSQL'"
        },
        "quiz": [
          {
            "q": "In PostgreSQL (RETURNING Clauses & Safe Mutations), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always use RETURNING id in backend code.",
              "Running a separate SELECT MAX(id) after INSERT (unsafe under concurrency!).",
              "Skip testing edge cases and assume defaults handle RETURNING Clauses & Safe Mutations",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always use RETURNING id in backend code."
          }
        ]
      },
      {
        "title": "6. Advanced Filtering & Pattern Matching",
        "summary": "Filter text case-insensitively with ILIKE and regex (~).",
        "lessons": [
          {
            "title": "ILIKE, SIMILAR TO & Regex (~)",
            "overview": "PostgreSQL provides ILIKE for case-insensitive matching and ~ / ~* for POSIX regex.",
            "why": "Makes search bars intuitive regardless of capitalization.",
            "steps": [
              "Start with the core goal: PostgreSQL provides ILIKE for case-insensitive matching and ~ / ~* for POSIX regex.",
              "Study the standard syntax pattern (`SELECT title FROM courses WHERE title ILIKE '%post%';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches Gmail addresses case-insensitively.`).",
              "Avoid common pitfalls (Using standard LIKE expecting case-insensitivity (Postgres LIKE is case-sensitive!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT title FROM courses WHERE title ILIKE '%post%';",
            "examples": [
              {
                "title": "ILIKE, SIMILAR TO & Regex (~) Example",
                "lang": "PostgreSQL",
                "code": "SELECT name FROM users WHERE email ~* '^[a-z0-9._%+-]+@gmail\\.com$';",
                "output": "Matches Gmail addresses case-insensitively.",
                "lineByLine": [
                  "Line 1 (`SELECT name FROM users WHERE email ~* '^[a-z0-9._%+-]+@gmail\\.com$';`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: ~* is case-insensitive regex in Postgres."
                ]
              }
            ],
            "useCases": [
              "Applying ILIKE, SIMILAR TO & Regex (~) in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using standard LIKE expecting case-insensitivity (Postgres LIKE is case-sensitive!). Fix: Add pg_trgm GIN index for fast %substring% ILIKE queries."
            ],
            "bestPractices": [
              "Add pg_trgm GIN index for fast %substring% ILIKE queries."
            ],
            "recap": "ILIKE, SIMILAR TO & Regex (~) helps you structure and query PostgreSQL data accurately.",
            "practice": "Search courses containing 'sql' in any case.",
            "solution": "SELECT title FROM courses WHERE title ILIKE '%sql%';"
          },
          {
            "title": "Advanced Filtering & Pattern Matching: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind ILIKE, SIMILAR TO & Regex (~). Here you practice applying Advanced Filtering & Pattern Matching reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (ILIKE, SIMILAR TO & Regex (~)) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `SELECT title FROM courses WHERE title ILIKE '%post%';`.",
              "Inspect the typical pitfall developers hit here: Using standard LIKE expecting case-insensitivity (Postgres LIKE is case-sensitive!). Fix: Add pg_trgm GIN index for fast %substring% ILIKE queries.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "SELECT title FROM courses WHERE title ILIKE '%post%';",
            "examples": [
              {
                "title": "Applied Advanced Filtering & Pattern Matching & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "SELECT name FROM users WHERE email ~* '^[a-z0-9._%+-]+@gmail\\.com$';\n\n-- Applied check from practice:\nSELECT title FROM courses WHERE title ILIKE '%sql%';",
                "output": "Matches Gmail addresses case-insensitively.",
                "lineByLine": [
                  "Demonstrates combining the core ILIKE, SIMILAR TO & Regex (~) pattern with verified practice logic.",
                  "Avoids pitfall: Using standard LIKE expecting case-insensitivity (Postgres LIKE is case-sensitive!). Fix: Add pg_trgm GIN index for fast %substring% ILIKE queries.",
                  "Applies best practice cleanly: Add pg_trgm GIN index for fast %substring% ILIKE queries."
                ]
              }
            ],
            "useCases": [
              "Applying ILIKE, SIMILAR TO & Regex (~) in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using standard LIKE expecting case-insensitivity (Postgres LIKE is case-sensitive!). Fix: Add pg_trgm GIN index for fast %substring% ILIKE queries.",
              "Forgetting to re-test Advanced Filtering & Pattern Matching behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Add pg_trgm GIN index for fast %substring% ILIKE queries.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Advanced Filtering & Pattern Matching syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Advanced Filtering & Pattern Matching), which practice should you follow to avoid common mistakes?",
            "solution": "SELECT title FROM courses WHERE title ILIKE '%sql%';"
          }
        ],
        "practicalTask": {
          "title": "Advanced Filtering & Pattern Matching Practice",
          "goal": "Apply Advanced Filtering & Pattern Matching in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how ILIKE, SIMILAR TO & Regex (~) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT name FROM users WHERE email ~* '^[a-z0-9._%+-]+@gmail\\.com$';",
          "expected": "Matches Gmail addresses case-insensitively."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Advanced Filtering & Pattern Matching), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add pg_trgm GIN index for fast %substring% ILIKE queries.",
              "Using standard LIKE expecting case-insensitivity (Postgres LIKE is case-sensitive!).",
              "Skip testing edge cases and assume defaults handle Advanced Filtering & Pattern Matching",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add pg_trgm GIN index for fast %substring% ILIKE queries."
          }
        ]
      },
      {
        "title": "7. Joins & Lateral Queries",
        "summary": "Combine tables and run correlated per-row subqueries with LATERAL.",
        "lessons": [
          {
            "title": "JOINs and LATERAL Subqueries",
            "overview": "CROSS JOIN LATERAL lets a right-hand subquery reference columns from the left-hand table.",
            "why": "Ideal for 'get the latest 2 orders for each customer' cleanly.",
            "steps": [
              "Start with the core goal: CROSS JOIN LATERAL lets a right-hand subquery reference columns from the left-hand table.",
              "Study the standard syntax pattern (`SELECT u.name, o.id FROM users u LEFT JOIN LATERAL (SELECT id FROM orders WHERE user_id = u.id ORDER BY created_at DESC LIMIT 2) o ON true;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns enrolled student-course pairs.`).",
              "Avoid common pitfalls (Forgetting ON true with LEFT JOIN LATERAL), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT u.name, o.id FROM users u LEFT JOIN LATERAL (SELECT id FROM orders WHERE user_id = u.id ORDER BY created_at DESC LIMIT 2) o ON true;",
            "examples": [
              {
                "title": "JOINs and LATERAL Subqueries Example",
                "lang": "PostgreSQL",
                "code": "SELECT s.name, c.title FROM students s JOIN enrollments e ON e.student_id = s.id JOIN courses c ON c.id = e.course_id;",
                "output": "Returns enrolled student-course pairs.",
                "lineByLine": [
                  "Line 1 (`SELECT s.name, c.title FROM students s JOIN enrollments e ON e.student_id = s.id JOIN courses c ON c.id = e.course_id;`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: LATERAL ON true keeps left rows if using LEFT JOIN LATERAL."
                ]
              }
            ],
            "useCases": [
              "Applying JOINs and LATERAL Subqueries in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting ON true with LEFT JOIN LATERAL. Fix: Keep inner LATERAL ORDER BY indexed."
            ],
            "bestPractices": [
              "Keep inner LATERAL ORDER BY indexed."
            ],
            "recap": "JOINs and LATERAL Subqueries helps you structure and query PostgreSQL data accurately.",
            "practice": "Write a LEFT JOIN returning all users and any orders.",
            "solution": "SELECT u.name, o.id FROM users u LEFT JOIN orders o ON o.user_id = u.id;"
          },
          {
            "title": "Joins & Lateral Queries: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind JOINs and LATERAL Subqueries. Here you practice applying Joins & Lateral Queries reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (JOINs and LATERAL Subqueries) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `SELECT u.name, o.id FROM users u LEFT JOIN LATERAL (SELECT id FROM orders WHERE user_id = u.id ORDER BY created_at DESC LIMIT 2) o ON true;`.",
              "Inspect the typical pitfall developers hit here: Forgetting ON true with LEFT JOIN LATERAL. Fix: Keep inner LATERAL ORDER BY indexed.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "SELECT u.name, o.id FROM users u LEFT JOIN LATERAL (SELECT id FROM orders WHERE user_id = u.id ORDER BY created_at DESC LIMIT 2) o ON true;",
            "examples": [
              {
                "title": "Applied Joins & Lateral Queries & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "SELECT s.name, c.title FROM students s JOIN enrollments e ON e.student_id = s.id JOIN courses c ON c.id = e.course_id;\n\n-- Applied check from practice:\nSELECT u.name, o.id FROM users u LEFT JOIN orders o ON o.user_id = u.id;",
                "output": "Returns enrolled student-course pairs.",
                "lineByLine": [
                  "Demonstrates combining the core JOINs and LATERAL Subqueries pattern with verified practice logic.",
                  "Avoids pitfall: Forgetting ON true with LEFT JOIN LATERAL. Fix: Keep inner LATERAL ORDER BY indexed.",
                  "Applies best practice cleanly: Keep inner LATERAL ORDER BY indexed."
                ]
              }
            ],
            "useCases": [
              "Applying JOINs and LATERAL Subqueries in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Forgetting ON true with LEFT JOIN LATERAL. Fix: Keep inner LATERAL ORDER BY indexed.",
              "Forgetting to re-test Joins & Lateral Queries behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Keep inner LATERAL ORDER BY indexed.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Joins & Lateral Queries syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Joins & Lateral Queries), which practice should you follow to avoid common mistakes?",
            "solution": "SELECT u.name, o.id FROM users u LEFT JOIN orders o ON o.user_id = u.id;"
          }
        ],
        "practicalTask": {
          "title": "Joins & Lateral Queries Practice",
          "goal": "Apply Joins & Lateral Queries in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how JOINs and LATERAL Subqueries behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT s.name, c.title FROM students s JOIN enrollments e ON e.student_id = s.id JOIN courses c ON c.id = e.course_id;",
          "expected": "Returns enrolled student-course pairs."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Joins & Lateral Queries), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep inner LATERAL ORDER BY indexed.",
              "Forgetting ON true with LEFT JOIN LATERAL.",
              "Skip testing edge cases and assume defaults handle Joins & Lateral Queries",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep inner LATERAL ORDER BY indexed."
          }
        ]
      },
      {
        "title": "8. CTEs & Recursive Queries",
        "summary": "Structure readable queries and traverse trees/hierarchies.",
        "lessons": [
          {
            "title": "WITH CTEs & WITH RECURSIVE",
            "overview": "WITH defines named query blocks; WITH RECURSIVE traverses parent-child trees like org charts or comments.",
            "why": "Solves multi-level folder/category trees in a single SQL query.",
            "steps": [
              "Start with the core goal: WITH defines named query blocks; WITH RECURSIVE traverses parent-child trees like org charts or comments.",
              "Study the standard syntax pattern (`WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n+1 FROM nums WHERE n < 5) SELECT * FROM nums;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1`).",
              "Avoid common pitfalls (Omitting WHERE depth limit in recursive CTE, causing infinite recursion), then try the Practice Exercise below before moving on."
            ],
            "syntax": "WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n+1 FROM nums WHERE n < 5) SELECT * FROM nums;",
            "examples": [
              {
                "title": "WITH CTEs & WITH RECURSIVE Example",
                "lang": "PostgreSQL",
                "code": "WITH RECURSIVE nums AS (\n  SELECT 1 AS n\n  UNION ALL\n  SELECT n + 1 FROM nums WHERE n < 4\n)\nSELECT * FROM nums;",
                "output": "1\n2\n3\n4",
                "lineByLine": [
                  "Line 1 (`WITH RECURSIVE nums AS (`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`SELECT 1 AS n`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`UNION ALL`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`SELECT n + 1 FROM nums WHERE n < 4`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`)`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`SELECT * FROM nums;`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Stops cleanly when n < 4 becomes false."
                ]
              }
            ],
            "useCases": [
              "Applying WITH CTEs & WITH RECURSIVE in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Omitting WHERE depth limit in recursive CTE, causing infinite recursion. Fix: Always add a depth counter or cycle check."
            ],
            "bestPractices": [
              "Always add a depth counter or cycle check."
            ],
            "recap": "WITH CTEs & WITH RECURSIVE helps you structure and query PostgreSQL data accurately.",
            "practice": "Generate numbers 1 to 3 with WITH RECURSIVE.",
            "solution": "WITH RECURSIVE t AS (SELECT 1 n UNION ALL SELECT n+1 FROM t WHERE n<3) SELECT * FROM t;"
          },
          {
            "title": "CTEs & Recursive Queries: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind WITH CTEs & WITH RECURSIVE. Here you practice applying CTEs & Recursive Queries reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (WITH CTEs & WITH RECURSIVE) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n+1 FROM nums WHERE n < 5) SELECT * FROM nums;`.",
              "Inspect the typical pitfall developers hit here: Omitting WHERE depth limit in recursive CTE, causing infinite recursion. Fix: Always add a depth counter or cycle check.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "WITH RECURSIVE nums AS (SELECT 1 AS n UNION ALL SELECT n+1 FROM nums WHERE n < 5) SELECT * FROM nums;",
            "examples": [
              {
                "title": "Applied CTEs & Recursive Queries & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "WITH RECURSIVE nums AS (\n  SELECT 1 AS n\n  UNION ALL\n  SELECT n + 1 FROM nums WHERE n < 4\n)\nSELECT * FROM nums;\n\n-- Applied check from practice:\nWITH RECURSIVE t AS (SELECT 1 n UNION ALL SELECT n+1 FROM t WHERE n<3) SELECT * FROM t;",
                "output": "1\n2\n3\n4",
                "lineByLine": [
                  "Demonstrates combining the core WITH CTEs & WITH RECURSIVE pattern with verified practice logic.",
                  "Avoids pitfall: Omitting WHERE depth limit in recursive CTE, causing infinite recursion. Fix: Always add a depth counter or cycle check.",
                  "Applies best practice cleanly: Always add a depth counter or cycle check."
                ]
              }
            ],
            "useCases": [
              "Applying WITH CTEs & WITH RECURSIVE in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Omitting WHERE depth limit in recursive CTE, causing infinite recursion. Fix: Always add a depth counter or cycle check.",
              "Forgetting to re-test CTEs & Recursive Queries behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Always add a depth counter or cycle check.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean CTEs & Recursive Queries syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (CTEs & Recursive Queries), which practice should you follow to avoid common mistakes?",
            "solution": "WITH RECURSIVE t AS (SELECT 1 n UNION ALL SELECT n+1 FROM t WHERE n<3) SELECT * FROM t;"
          }
        ],
        "practicalTask": {
          "title": "CTEs & Recursive Queries Practice",
          "goal": "Apply CTEs & Recursive Queries in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how WITH CTEs & WITH RECURSIVE behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "WITH RECURSIVE nums AS (\n  SELECT 1 AS n\n  UNION ALL\n  SELECT n + 1 FROM nums WHERE n < 4\n)\nSELECT * FROM nums;",
          "expected": "1\n2\n3\n4"
        },
        "quiz": [
          {
            "q": "In PostgreSQL (CTEs & Recursive Queries), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always add a depth counter or cycle check.",
              "Omitting WHERE depth limit in recursive CTE, causing infinite recursion.",
              "Skip testing edge cases and assume defaults handle CTEs & Recursive Queries",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always add a depth counter or cycle check."
          }
        ]
      },
      {
        "title": "9. Window Functions & Analytics",
        "summary": "Master RANK, DENSE_RANK, LAG, LEAD, and FILTER (WHERE ...).",
        "lessons": [
          {
            "title": "Window Functions & JSONB Indexing",
            "overview": "Window functions compute rankings or running totals across rows WITHOUT collapsing them into a single GROUP BY row; JSONB stores indexed binary JSON.",
            "why": "Leaderboard rankings, running balances, and flexible metadata columns become effortless in one ACID database.",
            "steps": [
              "Use WITH cte_name AS (...) to break complex queries into named steps.",
              "Use OVER (PARTITION BY ... ORDER BY ...) for window analytics.",
              "Use JSONB with @> containment and GIN indexes."
            ],
            "syntax": "SELECT name, track, score, RANK() OVER (PARTITION BY track ORDER BY score DESC) FROM students;",
            "examples": [
              {
                "title": "Top Scorers per Track + JSONB Query",
                "lang": "PostgreSQL",
                "code": "WITH ranked AS (\n  SELECT name, track, score,\n         DENSE_RANK() OVER (PARTITION BY track ORDER BY score DESC) AS rnk\n  FROM students\n)\nSELECT * FROM ranked WHERE rnk <= 2;\n\n-- JSONB containment query\nSELECT title FROM courses WHERE meta @> '{\"free\": true}'::jsonb;",
                "output": "Returns top 2 students in every track plus courses whose JSONB meta contains free: true.",
                "lineByLine": [
                  "PARTITION BY track resets ranking independently for each track.",
                  "@> checks JSONB containment and uses GIN indexes."
                ]
              }
            ],
            "useCases": [
              "Production SaaS backends",
              "Financial ledgers (SERIALIZABLE/READ COMMITTED)",
              "Geospatial (PostGIS) & vector search (pgvector)"
            ],
            "commonErrors": [
              "Using JSON instead of JSONB (JSON stores raw text without indexing or deduplication)."
            ],
            "bestPractices": [
              "Inspect slow queries with EXPLAIN (ANALYZE, BUFFERS) before guessing indexes."
            ],
            "recap": "PostgreSQL combines rock-solid ACID relational integrity with CTEs, Window Functions, and JSONB.",
            "practice": "Write a Window Function calculating running total of daily_revenue ordered by day.",
            "solution": "SELECT day, daily_revenue, SUM(daily_revenue) OVER (ORDER BY day) AS running_total FROM sales;"
          },
          {
            "title": "Window Functions & Analytics: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind Window Functions & JSONB Indexing. Here you practice applying Window Functions & Analytics reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (Window Functions & JSONB Indexing) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `SELECT name, track, score, RANK() OVER (PARTITION BY track ORDER BY score DESC) FROM students;`.",
              "Inspect the typical pitfall developers hit here: Using JSON instead of JSONB (JSON stores raw text without indexing or deduplication).",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "SELECT name, track, score, RANK() OVER (PARTITION BY track ORDER BY score DESC) FROM students;",
            "examples": [
              {
                "title": "Applied Window Functions & Analytics & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "WITH ranked AS (\n  SELECT name, track, score,\n         DENSE_RANK() OVER (PARTITION BY track ORDER BY score DESC) AS rnk\n  FROM students\n)\nSELECT * FROM ranked WHERE rnk <= 2;\n\n-- JSONB containment query\nSELECT title FROM courses WHERE meta @> '{\"free\": true}'::jsonb;\n\n-- Applied check from practice:\nSELECT day, daily_revenue, SUM(daily_revenue) OVER (ORDER BY day) AS running_total FROM sales;",
                "output": "Returns top 2 students in every track plus courses whose JSONB meta contains free: true.",
                "lineByLine": [
                  "Demonstrates combining the core Window Functions & JSONB Indexing pattern with verified practice logic.",
                  "Avoids pitfall: Using JSON instead of JSONB (JSON stores raw text without indexing or deduplication).",
                  "Applies best practice cleanly: Inspect slow queries with EXPLAIN (ANALYZE, BUFFERS) before guessing indexes."
                ]
              }
            ],
            "useCases": [
              "Production SaaS backends",
              "Financial ledgers (SERIALIZABLE/READ COMMITTED)",
              "Geospatial (PostGIS) & vector search (pgvector)"
            ],
            "commonErrors": [
              "Using JSON instead of JSONB (JSON stores raw text without indexing or deduplication).",
              "Forgetting to re-test Window Functions & Analytics behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Inspect slow queries with EXPLAIN (ANALYZE, BUFFERS) before guessing indexes.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Window Functions & Analytics syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Window Functions & Analytics), which practice should you follow to avoid common mistakes?",
            "solution": "SELECT day, daily_revenue, SUM(daily_revenue) OVER (ORDER BY day) AS running_total FROM sales;"
          }
        ],
        "practicalTask": {
          "title": "Window Functions & Analytics Practice",
          "goal": "Apply Window Functions & Analytics in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how Window Functions & JSONB Indexing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "WITH ranked AS (\n  SELECT name, track, score,\n         DENSE_RANK() OVER (PARTITION BY track ORDER BY score DESC) AS rnk\n  FROM students\n)\nSELECT * FROM ranked WHERE rnk <= 2;\n\n-- JSONB containment query\nSELECT title FROM courses WHERE meta @> '{\"free\": true}'::jsonb;",
          "expected": "Returns top 2 students in every track plus courses whose JSONB meta contains free: true."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Window Functions & Analytics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Inspect slow queries with EXPLAIN (ANALYZE, BUFFERS) before guessing indexes.",
              "Using JSON instead of JSONB (JSON stores raw text without indexing or deduplication).",
              "Skip testing edge cases and assume defaults handle Window Functions & Analytics",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Inspect slow queries with EXPLAIN (ANALYZE, BUFFERS) before guessing indexes."
          }
        ]
      },
      {
        "title": "10. Arrays & JSONB Semi-Structured Data",
        "summary": "Store indexed JSONB and native Postgres arrays cleanly.",
        "lessons": [
          {
            "title": "JSONB Operators (->, ->>, @>) & Arrays",
            "overview": "JSONB parses JSON into indexed binary; -> gets JSON, ->> gets text, and @> checks containment.",
            "why": "Blend strict relational foreign keys with flexible metadata attributes.",
            "steps": [
              "Start with the core goal: JSONB parses JSON into indexed binary; -> gets JSON, ->> gets text, and @> checks containment.",
              "Study the standard syntax pattern (`SELECT title, meta->>'author' FROM courses WHERE meta @> '{\"free\": true}';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns courses tagged both sql and backend.`).",
              "Avoid common pitfalls (Using JSON instead of JSONB (loses GIN indexing)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT title, meta->>'author' FROM courses WHERE meta @> '{\"free\": true}';",
            "examples": [
              {
                "title": "JSONB Operators (->, ->>, @>) & Arrays Example",
                "lang": "PostgreSQL",
                "code": "SELECT title FROM courses WHERE tags @> ARRAY['sql', 'backend'];",
                "output": "Returns courses tagged both sql and backend.",
                "lineByLine": [
                  "Line 1 (`SELECT title FROM courses WHERE tags @> ARRAY['sql', 'backend'];`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Native TEXT[] arrays also support GIN indexing."
                ]
              }
            ],
            "useCases": [
              "Applying JSONB Operators (->, ->>, @>) & Arrays in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using JSON instead of JSONB (loses GIN indexing)."
            ],
            "bestPractices": [
              "Validate JSONB shapes with CHECK constraints."
            ],
            "recap": "JSONB Operators (->, ->>, @>) & Arrays helps you structure and query PostgreSQL data accurately.",
            "practice": "Check if JSONB column prefs contains theme='dark'.",
            "solution": "SELECT * FROM users WHERE prefs @> '{\"theme\":\"dark\"}'::jsonb;"
          },
          {
            "title": "Arrays & JSONB Semi-Structured Data: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind JSONB Operators (->, ->>, @>) & Arrays. Here you practice applying Arrays & JSONB Semi-Structured Data reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (JSONB Operators (->, ->>, @>) & Arrays) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `SELECT title, meta->>'author' FROM courses WHERE meta @> '{\"free\": true}';`.",
              "Inspect the typical pitfall developers hit here: Using JSON instead of JSONB (loses GIN indexing).",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "SELECT title, meta->>'author' FROM courses WHERE meta @> '{\"free\": true}';",
            "examples": [
              {
                "title": "Applied Arrays & JSONB Semi-Structured Data & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "SELECT title FROM courses WHERE tags @> ARRAY['sql', 'backend'];\n\n-- Applied check from practice:\nSELECT * FROM users WHERE prefs @> '{\"theme\":\"dark\"}'::jsonb;",
                "output": "Returns courses tagged both sql and backend.",
                "lineByLine": [
                  "Demonstrates combining the core JSONB Operators (->, ->>, @>) & Arrays pattern with verified practice logic.",
                  "Avoids pitfall: Using JSON instead of JSONB (loses GIN indexing).",
                  "Applies best practice cleanly: Validate JSONB shapes with CHECK constraints."
                ]
              }
            ],
            "useCases": [
              "Applying JSONB Operators (->, ->>, @>) & Arrays in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using JSON instead of JSONB (loses GIN indexing).",
              "Forgetting to re-test Arrays & JSONB Semi-Structured Data behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Validate JSONB shapes with CHECK constraints.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Arrays & JSONB Semi-Structured Data syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Arrays & JSONB Semi-Structured Data), which practice should you follow to avoid common mistakes?",
            "solution": "SELECT * FROM users WHERE prefs @> '{\"theme\":\"dark\"}'::jsonb;"
          }
        ],
        "practicalTask": {
          "title": "Arrays & JSONB Semi-Structured Data Practice",
          "goal": "Apply Arrays & JSONB Semi-Structured Data in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how JSONB Operators (->, ->>, @>) & Arrays behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT title FROM courses WHERE tags @> ARRAY['sql', 'backend'];",
          "expected": "Returns courses tagged both sql and backend."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Arrays & JSONB Semi-Structured Data), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate JSONB shapes with CHECK constraints.",
              "Using JSON instead of JSONB (loses GIN indexing).",
              "Skip testing edge cases and assume defaults handle Arrays & JSONB Semi-Structured Data",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate JSONB shapes with CHECK constraints."
          }
        ]
      },
      {
        "title": "11. Full-Text Search (tsvector & tsquery)",
        "summary": "Build fast built-in search engines without extra infrastructure.",
        "lessons": [
          {
            "title": "to_tsvector and plainto_tsquery",
            "overview": "Postgres tokenizes and stems words into tsvector so 'running' matches 'run'.",
            "why": "Great built-in search for blogs, docs, and catalogs without running Elasticsearch.",
            "steps": [
              "Start with the core goal: Postgres tokenizes and stems words into tsvector so 'running' matches 'run'.",
              "Study the standard syntax pattern (`SELECT title FROM courses WHERE to_tsvector('english', title || ' ' || body) @@ plainto_tsquery('english', 'database');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Using slow ILIKE '%word%' for full document bodies), then try the Practice Exercise below before moving on."
            ],
            "syntax": "SELECT title FROM courses WHERE to_tsvector('english', title || ' ' || body) @@ plainto_tsquery('english', 'database');",
            "examples": [
              {
                "title": "to_tsvector and plainto_tsquery Example",
                "lang": "PostgreSQL",
                "code": "SELECT to_tsvector('english', 'Learning PostgreSQL databases') @@ plainto_tsquery('english', 'learn database');",
                "output": "true",
                "lineByLine": [
                  "Line 1 (`SELECT to_tsvector('english', 'Learning PostgreSQL databases') @@ plainto_tsquery('english', 'learn database');`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Stemming matches 'Learning' with 'learn' and 'databases' with 'database'."
                ]
              }
            ],
            "useCases": [
              "Applying to_tsvector and plainto_tsquery in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using slow ILIKE '%word%' for full document bodies. Fix: Store a GENERATED ALWAYS AS (to_tsvector(...)) STORED column with a GIN index."
            ],
            "bestPractices": [
              "Store a GENERATED ALWAYS AS (to_tsvector(...)) STORED column with a GIN index."
            ],
            "recap": "to_tsvector and plainto_tsquery helps you structure and query PostgreSQL data accurately.",
            "practice": "Rank matches using ts_rank().",
            "solution": "ORDER BY ts_rank(vec, query) DESC"
          },
          {
            "title": "Full-Text Search (tsvector & tsquery): Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind to_tsvector and plainto_tsquery. Here you practice applying Full-Text Search (tsvector & tsquery) reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (to_tsvector and plainto_tsquery) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `SELECT title FROM courses WHERE to_tsvector('english', title || ' ' || body) @@ plainto_tsquery('english', 'database');`.",
              "Inspect the typical pitfall developers hit here: Using slow ILIKE '%word%' for full document bodies. Fix: Store a GENERATED ALWAYS AS (to_tsvector(...)) STORED column with a GIN index.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "SELECT title FROM courses WHERE to_tsvector('english', title || ' ' || body) @@ plainto_tsquery('english', 'database');",
            "examples": [
              {
                "title": "Applied Full-Text Search (tsvector & tsquery) & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "SELECT to_tsvector('english', 'Learning PostgreSQL databases') @@ plainto_tsquery('english', 'learn database');\n\n-- Applied check from practice:\nORDER BY ts_rank(vec, query) DESC",
                "output": "true",
                "lineByLine": [
                  "Demonstrates combining the core to_tsvector and plainto_tsquery pattern with verified practice logic.",
                  "Avoids pitfall: Using slow ILIKE '%word%' for full document bodies. Fix: Store a GENERATED ALWAYS AS (to_tsvector(...)) STORED column with a GIN index.",
                  "Applies best practice cleanly: Store a GENERATED ALWAYS AS (to_tsvector(...)) STORED column with a GIN index."
                ]
              }
            ],
            "useCases": [
              "Applying to_tsvector and plainto_tsquery in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using slow ILIKE '%word%' for full document bodies. Fix: Store a GENERATED ALWAYS AS (to_tsvector(...)) STORED column with a GIN index.",
              "Forgetting to re-test Full-Text Search (tsvector & tsquery) behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Store a GENERATED ALWAYS AS (to_tsvector(...)) STORED column with a GIN index.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Full-Text Search (tsvector & tsquery) syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Full-Text Search (tsvector & tsquery)), which practice should you follow to avoid common mistakes?",
            "solution": "ORDER BY ts_rank(vec, query) DESC"
          }
        ],
        "practicalTask": {
          "title": "Full-Text Search (tsvector & tsquery) Practice",
          "goal": "Apply Full-Text Search (tsvector & tsquery) in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how to_tsvector and plainto_tsquery behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT to_tsvector('english', 'Learning PostgreSQL databases') @@ plainto_tsquery('english', 'learn database');",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Full-Text Search (tsvector & tsquery)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Store a GENERATED ALWAYS AS (to_tsvector(...)) STORED column with a GIN index.",
              "Using slow ILIKE '%word%' for full document bodies.",
              "Skip testing edge cases and assume defaults handle Full-Text Search (tsvector & tsquery)",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Store a GENERATED ALWAYS AS (to_tsvector(...)) STORED column with a GIN index."
          }
        ]
      },
      {
        "title": "12. Indexes: B-Tree, GIN & Partial Indexes",
        "summary": "Pick the exact Postgres index type for each workload.",
        "lessons": [
          {
            "title": "Partial & Expression Indexes",
            "overview": "A partial index indexes only rows matching a WHERE predicate (e.g., active=true or deleted_at IS NULL).",
            "why": "Cuts index size by 90% when querying rare subsets like pending jobs.",
            "steps": [
              "Start with the core goal: A partial index indexes only rows matching a WHERE predicate (e.g., active=true or deleted_at IS NULL).",
              "Study the standard syntax pattern (`CREATE INDEX idx_pending_jobs ON jobs(created_at) WHERE status = 'pending';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Supports instant case-insensitive email lookups.`).",
              "Avoid common pitfalls (Running plain CREATE INDEX on huge live tables (locks writes; use CONCURRENTLY)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "CREATE INDEX idx_pending_jobs ON jobs(created_at) WHERE status = 'pending';",
            "examples": [
              {
                "title": "Partial & Expression Indexes Example",
                "lang": "PostgreSQL",
                "code": "CREATE INDEX idx_lower_email ON users (LOWER(email));",
                "output": "Supports instant case-insensitive email lookups.",
                "lineByLine": [
                  "Line 1 (`CREATE INDEX idx_lower_email ON users (LOWER(email));`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Query WHERE LOWER(email) = 'a@b.com' hits the expression index."
                ]
              }
            ],
            "useCases": [
              "Applying Partial & Expression Indexes in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Running plain CREATE INDEX on huge live tables (locks writes; use CONCURRENTLY)."
            ],
            "bestPractices": [
              "Always match the exact WHERE/expression in queries."
            ],
            "recap": "Partial & Expression Indexes helps you structure and query PostgreSQL data accurately.",
            "practice": "Index only unread notifications.",
            "solution": "CREATE INDEX idx_unread ON notifications(user_id) WHERE read = false;"
          },
          {
            "title": "Indexes: B-Tree, GIN & Partial Indexes: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind Partial & Expression Indexes. Here you practice applying Indexes: B-Tree, GIN & Partial Indexes reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (Partial & Expression Indexes) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `CREATE INDEX idx_pending_jobs ON jobs(created_at) WHERE status = 'pending';`.",
              "Inspect the typical pitfall developers hit here: Running plain CREATE INDEX on huge live tables (locks writes; use CONCURRENTLY).",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "CREATE INDEX idx_pending_jobs ON jobs(created_at) WHERE status = 'pending';",
            "examples": [
              {
                "title": "Applied Indexes: B-Tree, GIN & Partial Indexes & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "CREATE INDEX idx_lower_email ON users (LOWER(email));\n\n-- Applied check from practice:\nCREATE INDEX idx_unread ON notifications(user_id) WHERE read = false;",
                "output": "Supports instant case-insensitive email lookups.",
                "lineByLine": [
                  "Demonstrates combining the core Partial & Expression Indexes pattern with verified practice logic.",
                  "Avoids pitfall: Running plain CREATE INDEX on huge live tables (locks writes; use CONCURRENTLY).",
                  "Applies best practice cleanly: Always match the exact WHERE/expression in queries."
                ]
              }
            ],
            "useCases": [
              "Applying Partial & Expression Indexes in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Running plain CREATE INDEX on huge live tables (locks writes; use CONCURRENTLY).",
              "Forgetting to re-test Indexes: B-Tree, GIN & Partial Indexes behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Always match the exact WHERE/expression in queries.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Indexes: B-Tree, GIN & Partial Indexes syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Indexes: B-Tree, GIN & Partial Indexes), which practice should you follow to avoid common mistakes?",
            "solution": "CREATE INDEX idx_unread ON notifications(user_id) WHERE read = false;"
          }
        ],
        "practicalTask": {
          "title": "Indexes: B-Tree, GIN & Partial Indexes Practice",
          "goal": "Apply Indexes: B-Tree, GIN & Partial Indexes in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how Partial & Expression Indexes behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "CREATE INDEX idx_lower_email ON users (LOWER(email));",
          "expected": "Supports instant case-insensitive email lookups."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Indexes: B-Tree, GIN & Partial Indexes), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always match the exact WHERE/expression in queries.",
              "Running plain CREATE INDEX on huge live tables (locks writes; use CONCURRENTLY).",
              "Skip testing edge cases and assume defaults handle Indexes: B-Tree, GIN & Partial Indexes",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always match the exact WHERE/expression in queries."
          }
        ]
      },
      {
        "title": "13. Query Tuning with EXPLAIN ANALYZE",
        "summary": "Read execution plans to diagnose slow queries accurately.",
        "lessons": [
          {
            "title": "Reading Seq Scan vs Index Scan",
            "overview": "EXPLAIN ANALYZE runs the query and prints actual row counts, timing, and buffer hits.",
            "why": "Never optimize blind—measure exact time spent per plan node.",
            "steps": [
              "Start with the core goal: EXPLAIN ANALYZE runs the query and prints actual row counts, timing, and buffer hits.",
              "Study the standard syntax pattern (`EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM users WHERE email = 'a@b.com';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Confirms fast 0.03ms Index Scan.`).",
              "Avoid common pitfalls (Running EXPLAIN ANALYZE on INSERT/DELETE without wrapping in BEGIN ... ROLLBACK), then try the Practice Exercise below before moving on."
            ],
            "syntax": "EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM users WHERE email = 'a@b.com';",
            "examples": [
              {
                "title": "Reading Seq Scan vs Index Scan Example",
                "lang": "PostgreSQL",
                "code": "-- Example output:\n-- Index Scan using idx_users_email on users (actual time=0.02..0.03 rows=1)",
                "output": "Confirms fast 0.03ms Index Scan.",
                "lineByLine": [
                  "Line 1 (Comment): Example output:",
                  "Line 2 (Comment): Index Scan using idx_users_email on users (actual time=0.02..0.03 rows=1)",
                  "Key takeaway: Always test on realistic data volume—tiny 10-row tables always Seq Scan!"
                ]
              }
            ],
            "useCases": [
              "Applying Reading Seq Scan vs Index Scan in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Running EXPLAIN ANALYZE on INSERT/DELETE without wrapping in BEGIN ... ROLLBACK. Fix: Wrap write benchmarks in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;."
            ],
            "bestPractices": [
              "Wrap write benchmarks in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;."
            ],
            "recap": "Reading Seq Scan vs Index Scan helps you structure and query PostgreSQL data accurately.",
            "practice": "What does actual rows=50000 vs estimated rows=1 suggest?",
            "solution": "Stale table statistics—run ANALYZE table_name;."
          },
          {
            "title": "Query Tuning with EXPLAIN ANALYZE: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind Reading Seq Scan vs Index Scan. Here you practice applying Query Tuning with EXPLAIN ANALYZE reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (Reading Seq Scan vs Index Scan) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM users WHERE email = 'a@b.com';`.",
              "Inspect the typical pitfall developers hit here: Running EXPLAIN ANALYZE on INSERT/DELETE without wrapping in BEGIN ... ROLLBACK. Fix: Wrap write benchmarks in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM users WHERE email = 'a@b.com';",
            "examples": [
              {
                "title": "Applied Query Tuning with EXPLAIN ANALYZE & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "-- Example output:\n-- Index Scan using idx_users_email on users (actual time=0.02..0.03 rows=1)\n\n-- Applied check from practice:\nStale table statistics—run ANALYZE table_name;.",
                "output": "Confirms fast 0.03ms Index Scan.",
                "lineByLine": [
                  "Demonstrates combining the core Reading Seq Scan vs Index Scan pattern with verified practice logic.",
                  "Avoids pitfall: Running EXPLAIN ANALYZE on INSERT/DELETE without wrapping in BEGIN ... ROLLBACK. Fix: Wrap write benchmarks in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;.",
                  "Applies best practice cleanly: Wrap write benchmarks in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;."
                ]
              }
            ],
            "useCases": [
              "Applying Reading Seq Scan vs Index Scan in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Running EXPLAIN ANALYZE on INSERT/DELETE without wrapping in BEGIN ... ROLLBACK. Fix: Wrap write benchmarks in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;.",
              "Forgetting to re-test Query Tuning with EXPLAIN ANALYZE behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Wrap write benchmarks in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Query Tuning with EXPLAIN ANALYZE syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Query Tuning with EXPLAIN ANALYZE), which practice should you follow to avoid common mistakes?",
            "solution": "Stale table statistics—run ANALYZE table_name;."
          }
        ],
        "practicalTask": {
          "title": "Query Tuning with EXPLAIN ANALYZE Practice",
          "goal": "Apply Query Tuning with EXPLAIN ANALYZE in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how Reading Seq Scan vs Index Scan behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "-- Example output:\n-- Index Scan using idx_users_email on users (actual time=0.02..0.03 rows=1)",
          "expected": "Confirms fast 0.03ms Index Scan."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Query Tuning with EXPLAIN ANALYZE), which practice should you follow to avoid common mistakes?",
            "options": [
              "Wrap write benchmarks in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;.",
              "Running EXPLAIN ANALYZE on INSERT/DELETE without wrapping in BEGIN ... ROLLBACK.",
              "Skip testing edge cases and assume defaults handle Query Tuning with EXPLAIN ANALYZE",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Wrap write benchmarks in BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;."
          }
        ]
      },
      {
        "title": "14. MVCC, Isolation & Row-Level Locks",
        "summary": "Prevent race conditions cleanly with transactions and FOR UPDATE.",
        "lessons": [
          {
            "title": "SELECT ... FOR UPDATE & Deadlock Avoidance",
            "overview": "Postgres MVCC lets readers never block writers; FOR UPDATE locks selected rows inside a transaction for safe inventory updates.",
            "why": "Stops two concurrent checkouts from overselling the last ticket.",
            "steps": [
              "Start with the core goal: Postgres MVCC lets readers never block writers; FOR UPDATE locks selected rows inside a transaction for safe inventory updates.",
              "Study the standard syntax pattern (`BEGIN;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Workers claim distinct jobs concurrently without blocking each other.`).",
              "Avoid common pitfalls (Holding transactions open while waiting on slow external HTTP calls), then try the Practice Exercise below before moving on."
            ],
            "syntax": "BEGIN;\nSELECT stock FROM items WHERE id = 1 FOR UPDATE;\nUPDATE items SET stock = stock - 1 WHERE id = 1;\nCOMMIT;",
            "examples": [
              {
                "title": "SELECT ... FOR UPDATE & Deadlock Avoidance Example",
                "lang": "PostgreSQL",
                "code": "SELECT id FROM jobs WHERE status = 'queued' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;",
                "output": "Workers claim distinct jobs concurrently without blocking each other.",
                "lineByLine": [
                  "Line 1 (`SELECT id FROM jobs WHERE status = 'queued' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;`): Executes a core PostgreSQL step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: SKIP LOCKED makes Postgres a rock-solid simple job queue."
                ]
              }
            ],
            "useCases": [
              "Applying SELECT ... FOR UPDATE & Deadlock Avoidance in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Holding transactions open while waiting on slow external HTTP calls. Fix: Complete external HTTP calls BEFORE opening a DB transaction."
            ],
            "bestPractices": [
              "Complete external HTTP calls BEFORE opening a DB transaction."
            ],
            "recap": "SELECT ... FOR UPDATE & Deadlock Avoidance helps you structure and query PostgreSQL data accurately.",
            "practice": "Which lock clause prevents concurrent workers from grabbing the same queued row?",
            "solution": "FOR UPDATE SKIP LOCKED"
          },
          {
            "title": "MVCC, Isolation & Row-Level Locks: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind SELECT ... FOR UPDATE & Deadlock Avoidance. Here you practice applying MVCC, Isolation & Row-Level Locks reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (SELECT ... FOR UPDATE & Deadlock Avoidance) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `BEGIN;`.",
              "Inspect the typical pitfall developers hit here: Holding transactions open while waiting on slow external HTTP calls. Fix: Complete external HTTP calls BEFORE opening a DB transaction.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "BEGIN;\nSELECT stock FROM items WHERE id = 1 FOR UPDATE;\nUPDATE items SET stock = stock - 1 WHERE id = 1;\nCOMMIT;",
            "examples": [
              {
                "title": "Applied MVCC, Isolation & Row-Level Locks & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "SELECT id FROM jobs WHERE status = 'queued' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;\n-- Key takeaway verified: FOR UPDATE SKIP LOCKED",
                "output": "Workers claim distinct jobs concurrently without blocking each other.",
                "lineByLine": [
                  "Demonstrates combining the core SELECT ... FOR UPDATE & Deadlock Avoidance pattern with verified practice logic.",
                  "Avoids pitfall: Holding transactions open while waiting on slow external HTTP calls. Fix: Complete external HTTP calls BEFORE opening a DB transaction.",
                  "Applies best practice cleanly: Complete external HTTP calls BEFORE opening a DB transaction."
                ]
              }
            ],
            "useCases": [
              "Applying SELECT ... FOR UPDATE & Deadlock Avoidance in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Holding transactions open while waiting on slow external HTTP calls. Fix: Complete external HTTP calls BEFORE opening a DB transaction.",
              "Forgetting to re-test MVCC, Isolation & Row-Level Locks behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Complete external HTTP calls BEFORE opening a DB transaction.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean MVCC, Isolation & Row-Level Locks syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (MVCC, Isolation & Row-Level Locks), which practice should you follow to avoid common mistakes?",
            "solution": "FOR UPDATE SKIP LOCKED"
          }
        ],
        "practicalTask": {
          "title": "MVCC, Isolation & Row-Level Locks Practice",
          "goal": "Apply MVCC, Isolation & Row-Level Locks in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how SELECT ... FOR UPDATE & Deadlock Avoidance behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "SELECT id FROM jobs WHERE status = 'queued' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;",
          "expected": "Workers claim distinct jobs concurrently without blocking each other."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (MVCC, Isolation & Row-Level Locks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Complete external HTTP calls BEFORE opening a DB transaction.",
              "Holding transactions open while waiting on slow external HTTP calls.",
              "Skip testing edge cases and assume defaults handle MVCC, Isolation & Row-Level Locks",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Complete external HTTP calls BEFORE opening a DB transaction."
          }
        ]
      },
      {
        "title": "15. Backups, Migrations & Production Pooling",
        "summary": "Operate Postgres safely with pg_dump, migrations, and PgBouncer.",
        "lessons": [
          {
            "title": "pg_dump, Connection Pools & Least Privilege",
            "overview": "Back up logically with pg_dump, migrate schemas via Prisma/Flyway/Alembic, and pool connections in web apps.",
            "why": "Too many raw app connections exhaust Postgres memory quickly.",
            "steps": [
              "Start with the core goal: Back up logically with pg_dump, migrate schemas via Prisma/Flyway/Alembic, and pool connections in web apps.",
              "Study the standard syntax pattern (`pg_dump -Fc -f backup.dump mydb`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Safer, faster, resilient production database.`).",
              "Avoid common pitfalls (Using superuser credentials inside application .env files), then try the Practice Exercise below before moving on."
            ],
            "syntax": "pg_dump -Fc -f backup.dump mydb",
            "examples": [
              {
                "title": "pg_dump, Connection Pools & Least Privilege Example",
                "lang": "PostgreSQL",
                "code": "# Production app rules:\n# 1. Pool connections (max ~10-20 per worker)\n# 2. Enforce SSL (?sslmode=require)\n# 3. Never connect app as superuser 'postgres'",
                "output": "Safer, faster, resilient production database.",
                "lineByLine": [
                  "Line 1 (Comment): Production app rules:",
                  "Line 2 (Comment): 1. Pool connections (max ~10-20 per worker)",
                  "Line 3 (Comment): 2. Enforce SSL (?sslmode=require)",
                  "Line 4 (Comment): 3. Never connect app as superuser 'postgres'",
                  "Key takeaway: Separate read-only analytics roles from app read-write roles."
                ]
              }
            ],
            "useCases": [
              "Applying pg_dump, Connection Pools & Least Privilege in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using superuser credentials inside application .env files. Fix: Always verify backups by running a test restore."
            ],
            "bestPractices": [
              "Always verify backups by running a test restore."
            ],
            "recap": "pg_dump, Connection Pools & Least Privilege helps you structure and query PostgreSQL data accurately.",
            "practice": "Which command exports a compressed Postgres backup?",
            "solution": "pg_dump -Fc mydb > backup.dump"
          },
          {
            "title": "Backups, Migrations & Production Pooling: Patterns, Edge Cases & Practice",
            "overview": "In the previous subtopic you learned the core idea behind pg_dump, Connection Pools & Least Privilege. Here you practice applying Backups, Migrations & Production Pooling reliably in PostgreSQL, handling boundary conditions, and spotting common mistakes early.",
            "why": "Knowing syntax is step one—real PostgreSQL projects depend on choosing the right pattern, catching invalid inputs cleanly, and avoiding subtle bugs under edge cases.",
            "prerequisites": [
              "Completed Lesson 1 (pg_dump, Connection Pools & Least Privilege) in this module",
              "Basic familiarity with running or testing PostgreSQL snippets"
            ],
            "steps": [
              "Review the core syntax rule: `pg_dump -Fc -f backup.dump mydb`.",
              "Inspect the typical pitfall developers hit here: Using superuser credentials inside application .env files. Fix: Always verify backups by running a test restore.",
              "Apply the defensive pattern shown below and verify every line produces predictable results.",
              "Modify one input condition to test an edge case (empty input, zero, or unexpected type) before marking complete."
            ],
            "syntax": "pg_dump -Fc -f backup.dump mydb",
            "examples": [
              {
                "title": "Applied Backups, Migrations & Production Pooling & Verification in PostgreSQL",
                "lang": "PostgreSQL",
                "code": "# Production app rules:\n# 1. Pool connections (max ~10-20 per worker)\n# 2. Enforce SSL (?sslmode=require)\n# 3. Never connect app as superuser 'postgres'\n\n-- Applied check from practice:\npg_dump -Fc mydb > backup.dump",
                "output": "Safer, faster, resilient production database.",
                "lineByLine": [
                  "Demonstrates combining the core pg_dump, Connection Pools & Least Privilege pattern with verified practice logic.",
                  "Avoids pitfall: Using superuser credentials inside application .env files. Fix: Always verify backups by running a test restore.",
                  "Applies best practice cleanly: Always verify backups by running a test restore."
                ]
              }
            ],
            "useCases": [
              "Applying pg_dump, Connection Pools & Least Privilege in day-to-day PostgreSQL development",
              "Structuring clean tables/collections, keys, and indexes for fast low-latency queries",
              "Writing safe parameterized reads, joins/aggregations, and ACID-safe multi-step updates"
            ],
            "commonErrors": [
              "Using superuser credentials inside application .env files. Fix: Always verify backups by running a test restore.",
              "Forgetting to re-test Backups, Migrations & Production Pooling behavior when inputs change from the ideal happy path."
            ],
            "bestPractices": [
              "Always verify backups by running a test restore.",
              "Open the Techspace Playground via the Playground button above to test variations interactively."
            ],
            "recap": "By combining clean Backups, Migrations & Production Pooling syntax with defensive checks, you make your PostgreSQL code easier to read, test, and debug.",
            "practice": "Modify the example above by changing one variable, value, or filter condition, and predict the output before running it. Also verify: In PostgreSQL (Backups, Migrations & Production Pooling), which practice should you follow to avoid common mistakes?",
            "solution": "pg_dump -Fc mydb > backup.dump"
          }
        ],
        "practicalTask": {
          "title": "Backups, Migrations & Production Pooling Practice",
          "goal": "Apply Backups, Migrations & Production Pooling in a small PostgreSQL script.",
          "steps": [
            "Read the lesson overview and trace how pg_dump, Connection Pools & Least Privilege behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# Production app rules:\n# 1. Pool connections (max ~10-20 per worker)\n# 2. Enforce SSL (?sslmode=require)\n# 3. Never connect app as superuser 'postgres'",
          "expected": "Safer, faster, resilient production database."
        },
        "quiz": [
          {
            "q": "In PostgreSQL (Backups, Migrations & Production Pooling), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always verify backups by running a test restore.",
              "Using superuser credentials inside application .env files.",
              "Skip testing edge cases and assume defaults handle Backups, Migrations & Production Pooling",
              "Copy code blindly without checking PostgreSQL output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always verify backups by running a test restore."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "SaaS Audit Log & Analytics Schema in Postgres",
        "difficulty": "Intermediate",
        "description": "Build a PostgreSQL schema combining relational users/orgs with a JSONB event log and Window Function retention queries.",
        "skills": [
          "PostgreSQL",
          "CTEs",
          "Window Functions",
          "JSONB",
          "GIN Index"
        ],
        "requirements": [
          "GIN index on event payload JSONB.",
          "Monthly active user CTE query."
        ],
        "setup": "PostgreSQL 15+ local or Docker (postgres:16-alpine).",
        "plan": [
          "Create users and events tables.",
          "Add GIN index.",
          "Write retention CTE."
        ],
        "starterCode": "CREATE INDEX idx_events_payload ON events USING GIN (payload);",
        "explanation": "Hybrid relational + JSONB lets schemas evolve cleanly without sacrificing foreign-key safety.",
        "expectedResult": "Production-grade Postgres analytics schema.",
        "extensions": [
          "Add table partitioning by month."
        ]
      }
    ]
  }
});
