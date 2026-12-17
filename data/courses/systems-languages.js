window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};
Object.assign(window.TECHSPACE_COURSES, {
  "java": {
    "id": "java",
    "title": "Java",
    "category": "Programming Languages",
    "difficulty": "Intermediate",
    "intro": "Java is a strongly typed, object-oriented language running on the JVM—powering enterprise backends (Spring Boot), Android apps, and distributed systems.",
    "prerequisites": [
      "Basic computer literacy; helpful to know variables & loops"
    ],
    "outcomes": [
      "Write classes, interfaces, inheritance, and collections in Java 17+",
      "Handle checked/unchecked exceptions cleanly",
      "Process lists with Java Streams and Lambdas"
    ],
    "modules": [
      {
        "title": "1. Java Setup & Hello World",
        "summary": "Compile .java files to JVM bytecode and run them anywhere.",
        "lessons": [
          {
            "title": "Java Setup & Hello World",
            "overview": "Compile .java files to JVM bytecode and run them anywhere.",
            "why": "Java Setup & Hello World is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Filename Hello.java must match public class Hello.",
            "steps": [
              "Start with the core goal: Compile .java files to JVM bytecode and run them anywhere.",
              "Study the standard syntax pattern (`public class Hello {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Java!`).",
              "Avoid common pitfalls (Saving class Hello inside test.java), then try the Practice Exercise below before moving on."
            ],
            "syntax": "public class Hello {",
            "examples": [
              {
                "title": "Java Setup & Hello World — Simple Example",
                "lang": "Java",
                "code": "public class Hello {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, Java!\");\n  }\n}",
                "output": "Hello, Java!",
                "lineByLine": [
                  "Line 1 (`public class Hello {`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`public static void main(String[] args) {`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`System.out.println(\"Hello, Java!\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`}`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Filename Hello.java must match public class Hello."
                ]
              }
            ],
            "useCases": [
              "Applying Java Setup & Hello World in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Saving class Hello inside test.java. Fix: Use JDK 17+ or 21 LTS."
            ],
            "bestPractices": [
              "Use JDK 17+ or 21 LTS."
            ],
            "recap": "Java Setup & Hello World lets you compile .java files to jvm bytecode and run them anywhere in Java. Key rule to remember: Use JDK 17+ or 21 LTS.",
            "practice": "Command to compile Hello.java?",
            "solution": "javac Hello.java"
          }
        ],
        "practicalTask": {
          "title": "Java Setup & Hello World Practice",
          "goal": "Experiment with Java Setup & Hello World in Java.",
          "steps": [
            "Read the lesson overview and trace how Java Setup & Hello World behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "public class Hello {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, Java!\");\n  }\n}",
          "expected": "Hello, Java!"
        },
        "quiz": [
          {
            "q": "In Java (Java Setup & Hello World), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use JDK 17+ or 21 LTS.",
              "Saving class Hello inside test.java.",
              "Skip testing edge cases and assume defaults handle Java Setup & Hello World",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use JDK 17+ or 21 LTS."
          }
        ]
      },
      {
        "title": "2. Variables & Primitive Types",
        "summary": "Use int, double, boolean, char, and String accurately.",
        "lessons": [
          {
            "title": "Variables & Primitive Types",
            "overview": "Use int, double, boolean, char, and String accurately.",
            "why": "Variables & Primitive Types is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Primitives hold values directly; String is an immutable object.",
            "steps": [
              "Start with the core goal: Use int, double, boolean, char, and String accurately.",
              "Study the standard syntax pattern (`int age = 20;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`20 8.9`).",
              "Avoid common pitfalls (Integer division 5 / 2 returning 2 instead of 2.5), then try the Practice Exercise below before moving on."
            ],
            "syntax": "int age = 20;",
            "examples": [
              {
                "title": "Variables & Primitive Types — Simple Example",
                "lang": "Java",
                "code": "int age = 20;\ndouble gpa = 8.9;\nboolean active = true;\nSystem.out.println(age + \" \" + gpa);",
                "output": "20 8.9",
                "lineByLine": [
                  "Line 1 (`int age = 20;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`double gpa = 8.9;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`boolean active = true;`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`System.out.println(age + \" \" + gpa);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Primitives hold values directly; String is an immutable object."
                ]
              }
            ],
            "useCases": [
              "Applying Variables & Primitive Types in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Integer division 5 / 2 returning 2 instead of 2.5."
            ],
            "bestPractices": [
              "Use 5.0 / 2 when you need decimals."
            ],
            "recap": "Variables & Primitive Types lets you use int, double, boolean, char, and string accurately in Java. Key rule to remember: Use 5.0 / 2 when you need decimals.",
            "practice": "Declare a constant PI in Java.",
            "solution": "final double PI = 3.14159;"
          }
        ],
        "practicalTask": {
          "title": "Variables & Primitive Types Practice",
          "goal": "Experiment with Variables & Primitive Types in Java.",
          "steps": [
            "Read the lesson overview and trace how Variables & Primitive Types behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "int age = 20;\ndouble gpa = 8.9;\nboolean active = true;\nSystem.out.println(age + \" \" + gpa);",
          "expected": "20 8.9"
        },
        "quiz": [
          {
            "q": "In Java (Variables & Primitive Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 5.0 / 2 when you need decimals.",
              "Integer division 5 / 2 returning 2 instead of 2.5.",
              "Skip testing edge cases and assume defaults handle Variables & Primitive Types",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 5.0 / 2 when you need decimals."
          }
        ]
      },
      {
        "title": "3. Operators & Type Casting",
        "summary": "Convert between numeric types cleanly and avoid precision loss.",
        "lessons": [
          {
            "title": "Operators & Type Casting",
            "overview": "Convert between numeric types cleanly and avoid precision loss.",
            "why": "Operators & Type Casting is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: (int) truncates decimals toward zero.",
            "steps": [
              "Start with the core goal: Convert between numeric types cleanly and avoid precision loss.",
              "Study the standard syntax pattern (`double x = 9.7;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`9`).",
              "Avoid common pitfalls (Using == to compare two String contents), then try the Practice Exercise below before moving on."
            ],
            "syntax": "double x = 9.7;",
            "examples": [
              {
                "title": "Operators & Type Casting — Simple Example",
                "lang": "Java",
                "code": "double x = 9.7;\nint roundedDown = (int) x;\nSystem.out.println(roundedDown);",
                "output": "9",
                "lineByLine": [
                  "Line 1 (`double x = 9.7;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`int roundedDown = (int) x;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`System.out.println(roundedDown);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: (int) truncates decimals toward zero."
                ]
              }
            ],
            "useCases": [
              "Applying Operators & Type Casting in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using == to compare two String contents. Fix: Always use str1.equals(str2) for Strings."
            ],
            "bestPractices": [
              "Always use str1.equals(str2) for Strings."
            ],
            "recap": "Operators & Type Casting lets you convert between numeric types cleanly and avoid precision loss in Java. Key rule to remember: Always use str1.equals(str2) for Strings.",
            "practice": "Convert String \"42\" to int.",
            "solution": "Integer.parseInt(\"42\")"
          }
        ],
        "practicalTask": {
          "title": "Operators & Type Casting Practice",
          "goal": "Experiment with Operators & Type Casting in Java.",
          "steps": [
            "Read the lesson overview and trace how Operators & Type Casting behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "double x = 9.7;\nint roundedDown = (int) x;\nSystem.out.println(roundedDown);",
          "expected": "9"
        },
        "quiz": [
          {
            "q": "In Java (Operators & Type Casting), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always use str1.equals(str2) for Strings.",
              "Using == to compare two String contents.",
              "Skip testing edge cases and assume defaults handle Operators & Type Casting",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always use str1.equals(str2) for Strings."
          }
        ]
      },
      {
        "title": "4. Control Flow & Switch Expressions",
        "summary": "Write clean if/else and modern Java 14+ switch expressions.",
        "lessons": [
          {
            "title": "Control Flow & Switch Expressions",
            "overview": "Write clean if/else and modern Java 14+ switch expressions.",
            "why": "Control Flow & Switch Expressions is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Arrow switch expressions need no break and cannot fall through.",
            "steps": [
              "Start with the core goal: Write clean if/else and modern Java 14+ switch expressions.",
              "Study the standard syntax pattern (`int day = 2;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Tue`).",
              "Avoid common pitfalls (Forgetting break in legacy switch statements), then try the Practice Exercise below before moving on."
            ],
            "syntax": "int day = 2;",
            "examples": [
              {
                "title": "Control Flow & Switch Expressions — Simple Example",
                "lang": "Java",
                "code": "int day = 2;\nString name = switch(day) { case 1 -> \"Mon\"; case 2 -> \"Tue\"; default -> \"Other\"; };\nSystem.out.println(name);",
                "output": "Tue",
                "lineByLine": [
                  "Line 1 (`int day = 2;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`String name = switch(day) { case 1 -> \"Mon\"; case 2 -> \"Tue\"; default -> \"Other\"; };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`System.out.println(name);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Arrow switch expressions need no break and cannot fall through."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow & Switch Expressions in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting break in legacy switch statements. Fix: Prefer switch expressions when mapping values."
            ],
            "bestPractices": [
              "Prefer switch expressions when mapping values."
            ],
            "recap": "Control Flow & Switch Expressions lets you write clean if/else and modern java 14+ switch expressions in Java. Key rule to remember: Prefer switch expressions when mapping values.",
            "practice": "Check if n is between 10 and 20.",
            "solution": "if (n >= 10 && n <= 20)"
          }
        ],
        "practicalTask": {
          "title": "Control Flow & Switch Expressions Practice",
          "goal": "Experiment with Control Flow & Switch Expressions in Java.",
          "steps": [
            "Read the lesson overview and trace how Control Flow & Switch Expressions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "int day = 2;\nString name = switch(day) { case 1 -> \"Mon\"; case 2 -> \"Tue\"; default -> \"Other\"; };\nSystem.out.println(name);",
          "expected": "Tue"
        },
        "quiz": [
          {
            "q": "In Java (Control Flow & Switch Expressions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer switch expressions when mapping values.",
              "Forgetting break in legacy switch statements.",
              "Skip testing edge cases and assume defaults handle Control Flow & Switch Expressions",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer switch expressions when mapping values."
          }
        ]
      },
      {
        "title": "5. Loops (for, while & Enhanced for-each)",
        "summary": "Iterate ranges and arrays cleanly with for-each.",
        "lessons": [
          {
            "title": "Loops (for, while & Enhanced for-each)",
            "overview": "Iterate ranges and arrays cleanly with for-each.",
            "why": "Loops (for, while & Enhanced for-each) is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Enhanced for-each eliminates off-by-one index bugs.",
            "steps": [
              "Start with the core goal: Iterate ranges and arrays cleanly with for-each.",
              "Study the standard syntax pattern (`int[] nums = {10, 20, 30};`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`10 20 30`).",
              "Avoid common pitfalls (Writing i <= arr.length causing ArrayIndexOutOfBoundsException), then try the Practice Exercise below before moving on."
            ],
            "syntax": "int[] nums = {10, 20, 30};",
            "examples": [
              {
                "title": "Loops (for, while & Enhanced for-each) — Simple Example",
                "lang": "Java",
                "code": "int[] nums = {10, 20, 30};\nfor (int n : nums) System.out.print(n + \" \");",
                "output": "10 20 30",
                "lineByLine": [
                  "Line 1 (`int[] nums = {10, 20, 30};`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`for (int n : nums) System.out.print(n + \" \");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Enhanced for-each eliminates off-by-one index bugs."
                ]
              }
            ],
            "useCases": [
              "Applying Loops (for, while & Enhanced for-each) in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing i <= arr.length causing ArrayIndexOutOfBoundsException. Fix: Use arr.length (property) for arrays and str.length() (method) for Strings."
            ],
            "bestPractices": [
              "Use arr.length (property) for arrays and str.length() (method) for Strings."
            ],
            "recap": "Loops (for, while & Enhanced for-each) lets you iterate ranges and arrays cleanly with for-each in Java. Key rule to remember: Use arr.length (property) for arrays and str.length() (method) for Strings.",
            "practice": "Loop 0 to 4 with standard for.",
            "solution": "for (int i = 0; i < 5; i++) System.out.println(i);"
          }
        ],
        "practicalTask": {
          "title": "Loops (for, while & Enhanced for-each) Practice",
          "goal": "Experiment with Loops (for, while & Enhanced for-each) in Java.",
          "steps": [
            "Read the lesson overview and trace how Loops (for, while & Enhanced for-each) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "int[] nums = {10, 20, 30};\nfor (int n : nums) System.out.print(n + \" \");",
          "expected": "10 20 30"
        },
        "quiz": [
          {
            "q": "In Java (Loops (for, while & Enhanced for-each)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use arr.length (property) for arrays and str.length() (method) for Strings.",
              "Writing i <= arr.length causing ArrayIndexOutOfBoundsException.",
              "Skip testing edge cases and assume defaults handle Loops (for, while & Enhanced for-each)",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use arr.length (property) for arrays and str.length() (method) for Strings."
          }
        ]
      },
      {
        "title": "6. Methods & Overloading",
        "summary": "Break logic into focused reusable static/instance methods.",
        "lessons": [
          {
            "title": "Methods & Overloading",
            "overview": "Break logic into focused reusable static/instance methods.",
            "why": "Methods & Overloading is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Method overloading allows same name with different parameter types.",
            "steps": [
              "Start with the core goal: Break logic into focused reusable static/instance methods.",
              "Study the standard syntax pattern (`static int square(int n) { return n * n; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`36`).",
              "Avoid common pitfalls (Writing giant 200-line main() methods), then try the Practice Exercise below before moving on."
            ],
            "syntax": "static int square(int n) { return n * n; }",
            "examples": [
              {
                "title": "Methods & Overloading — Simple Example",
                "lang": "Java",
                "code": "static int square(int n) { return n * n; }\nSystem.out.println(square(6));",
                "output": "36",
                "lineByLine": [
                  "Line 1 (`static int square(int n) { return n * n; }`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`System.out.println(square(6));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Method overloading allows same name with different parameter types."
                ]
              }
            ],
            "useCases": [
              "Applying Methods & Overloading in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing giant 200-line main() methods. Fix: Keep methods focused on one clear job."
            ],
            "bestPractices": [
              "Keep methods focused on one clear job."
            ],
            "recap": "Methods & Overloading lets you break logic into focused reusable static/instance methods in Java. Key rule to remember: Keep methods focused on one clear job.",
            "practice": "Return nothing from a method?",
            "solution": "void"
          }
        ],
        "practicalTask": {
          "title": "Methods & Overloading Practice",
          "goal": "Experiment with Methods & Overloading in Java.",
          "steps": [
            "Read the lesson overview and trace how Methods & Overloading behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "static int square(int n) { return n * n; }\nSystem.out.println(square(6));",
          "expected": "36"
        },
        "quiz": [
          {
            "q": "In Java (Methods & Overloading), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep methods focused on one clear job.",
              "Writing giant 200-line main() methods.",
              "Skip testing edge cases and assume defaults handle Methods & Overloading",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep methods focused on one clear job."
          }
        ]
      },
      {
        "title": "7. Strings & StringBuilder",
        "summary": "Manipulate text cleanly without O(n^2) loop concatenation.",
        "lessons": [
          {
            "title": "Strings & StringBuilder",
            "overview": "Manipulate text cleanly without O(n^2) loop concatenation.",
            "why": "Strings & StringBuilder is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: String is immutable, so building strings in loops is much faster with StringBuilder.",
            "steps": [
              "Start with the core goal: Manipulate text cleanly without O(n^2) loop concatenation.",
              "Study the standard syntax pattern (`StringBuilder sb = new StringBuilder();`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`123`).",
              "Avoid common pitfalls (Concatenating Strings with += inside a 10,000-iteration loop), then try the Practice Exercise below before moving on."
            ],
            "syntax": "StringBuilder sb = new StringBuilder();",
            "examples": [
              {
                "title": "Strings & StringBuilder — Simple Example",
                "lang": "Java",
                "code": "StringBuilder sb = new StringBuilder();\nfor (int i = 1; i <= 3; i++) sb.append(i);\nSystem.out.println(sb.toString());",
                "output": "123",
                "lineByLine": [
                  "Line 1 (`StringBuilder sb = new StringBuilder();`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`for (int i = 1; i <= 3; i++) sb.append(i);`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`System.out.println(sb.toString());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: String is immutable, so building strings in loops is much faster with StringBuilder."
                ]
              }
            ],
            "useCases": [
              "Applying Strings & StringBuilder in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Concatenating Strings with += inside a 10,000-iteration loop. Fix: Use String.format or formatted() for clean output."
            ],
            "bestPractices": [
              "Use String.format or formatted() for clean output."
            ],
            "recap": "Strings & StringBuilder lets you manipulate text cleanly without o(n^2) loop concatenation in Java. Key rule to remember: Use String.format or formatted() for clean output.",
            "practice": "Get length of String s.",
            "solution": "s.length()"
          }
        ],
        "practicalTask": {
          "title": "Strings & StringBuilder Practice",
          "goal": "Experiment with Strings & StringBuilder in Java.",
          "steps": [
            "Read the lesson overview and trace how Strings & StringBuilder behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "StringBuilder sb = new StringBuilder();\nfor (int i = 1; i <= 3; i++) sb.append(i);\nSystem.out.println(sb.toString());",
          "expected": "123"
        },
        "quiz": [
          {
            "q": "In Java (Strings & StringBuilder), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use String.format or formatted() for clean output.",
              "Concatenating Strings with += inside a 10,000-iteration loop.",
              "Skip testing edge cases and assume defaults handle Strings & StringBuilder",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use String.format or formatted() for clean output."
          }
        ]
      },
      {
        "title": "8. Classes, Constructors & OOP",
        "summary": "Model objects with private fields, constructors, and methods.",
        "lessons": [
          {
            "title": "Classes, main() & Types",
            "overview": "Every Java program lives inside a class; execution starts at public static void main(String[] args).",
            "why": "Static typing and the JVM give Java cross-platform portability, high JIT performance, and strong enterprise tooling.",
            "steps": [
              "Match filename to public class name (Main.java).",
              "Compile with javac Main.java and run with java Main.",
              "Declare variable types explicitly (int, double, String, boolean)."
            ],
            "syntax": "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello Java\");\n  }\n}",
            "examples": [
              {
                "title": "Student Record Class",
                "lang": "Java 17",
                "code": "public class Student {\n    private String name;\n    private int marks;\n\n    public Student(String name, int marks) {\n        this.name = name;\n        this.marks = marks;\n    }\n    public String grade() {\n        return marks >= 80 ? \"A\" : \"B\";\n    }\n    public static void main(String[] args) {\n        Student s = new Student(\"Asha\", 91);\n        System.out.println(s.name + \": \" + s.grade());\n    }\n}",
                "output": "Asha: A",
                "lineByLine": [
                  "private encapsulates fields.",
                  "new Student(...) invokes the constructor."
                ]
              }
            ],
            "useCases": [
              "Spring Boot microservices",
              "Android apps",
              "Banking & e-commerce backends"
            ],
            "commonErrors": [
              "Comparing Strings with == instead of .equals(), which compares object references instead of text."
            ],
            "bestPractices": [
              "Use String.equals() for text comparison and List<T> via ArrayList<> for dynamic arrays."
            ],
            "recap": "Java compiles strongly typed OOP code to JVM bytecode.",
            "practice": "Write a Java method maxOfTwo(int a, int b) returning the larger integer.",
            "solution": "static int maxOfTwo(int a, int b) { return a > b ? a : b; }"
          }
        ],
        "practicalTask": {
          "title": "Classes, Constructors & OOP Mini-Task",
          "goal": "Practice Classes, Constructors & OOP in Java.",
          "steps": [
            "Read the lesson overview and trace how Classes, main() & Types behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "public class Student {\n    private String name;\n    private int marks;\n\n    public Student(String name, int marks) {\n        this.name = name;\n        this.marks = marks;\n    }\n    public String grade() {\n        return marks >= 80 ? \"A\" : \"B\";\n    }\n    public static void main(String[] args) {\n        Student s = new Student(\"Asha\", 91);\n        System.out.println(s.name + \": \" + s.grade());\n    }\n}",
          "expected": "Asha: A"
        },
        "quiz": [
          {
            "q": "In Java (Classes, Constructors & OOP), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use String.equals() for text comparison and List<T> via ArrayList<> for dynamic arrays.",
              "Comparing Strings with == instead of .equals(), which compares object references instead of text.",
              "Skip testing edge cases and assume defaults handle Classes, Constructors & OOP",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use String.equals() for text comparison and List<T> via ArrayList<> for dynamic arrays."
          }
        ]
      },
      {
        "title": "9. Inheritance & Polymorphism",
        "summary": "Extend base classes and override behavior cleanly with @Override.",
        "lessons": [
          {
            "title": "Inheritance & Polymorphism",
            "overview": "Extend base classes and override behavior cleanly with @Override.",
            "why": "Inheritance & Polymorphism is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: @Override catches method-name typos at compile time.",
            "steps": [
              "Start with the core goal: Extend base classes and override behavior cleanly with @Override.",
              "Study the standard syntax pattern (`class Animal { String speak() { return \"...\"; } }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Meow`).",
              "Avoid common pitfalls (Overusing deep inheritance when composition ('has-a') is cleaner), then try the Practice Exercise below before moving on."
            ],
            "syntax": "class Animal { String speak() { return \"...\"; } }",
            "examples": [
              {
                "title": "Inheritance & Polymorphism — Simple Example",
                "lang": "Java",
                "code": "class Animal { String speak() { return \"...\"; } }\nclass Cat extends Animal { @Override String speak() { return \"Meow\"; } }",
                "output": "Meow",
                "lineByLine": [
                  "Line 1 (`class Animal { String speak() { return \"...\"; } }`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`class Cat extends Animal { @Override String speak() { return \"Meow\"; } }`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: @Override catches method-name typos at compile time."
                ]
              }
            ],
            "useCases": [
              "Applying Inheritance & Polymorphism in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Overusing deep inheritance when composition ('has-a') is cleaner. Fix: Mark classes final if they aren't designed for subclassing."
            ],
            "bestPractices": [
              "Mark classes final if they aren't designed for subclassing."
            ],
            "recap": "Inheritance & Polymorphism lets you extend base classes and override behavior cleanly with @override in Java. Key rule to remember: Mark classes final if they aren't designed for subclassing.",
            "practice": "Call parent constructor from subclass.",
            "solution": "super(args);"
          }
        ],
        "practicalTask": {
          "title": "Inheritance & Polymorphism Practice",
          "goal": "Experiment with Inheritance & Polymorphism in Java.",
          "steps": [
            "Read the lesson overview and trace how Inheritance & Polymorphism behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "class Animal { String speak() { return \"...\"; } }\nclass Cat extends Animal { @Override String speak() { return \"Meow\"; } }",
          "expected": "Meow"
        },
        "quiz": [
          {
            "q": "In Java (Inheritance & Polymorphism), which practice should you follow to avoid common mistakes?",
            "options": [
              "Mark classes final if they aren't designed for subclassing.",
              "Overusing deep inheritance when composition ('has-a') is cleaner.",
              "Skip testing edge cases and assume defaults handle Inheritance & Polymorphism",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Mark classes final if they aren't designed for subclassing."
          }
        ]
      },
      {
        "title": "10. Interfaces, Abstract Classes & Records",
        "summary": "Define contracts with interfaces and concise models with record.",
        "lessons": [
          {
            "title": "Interfaces, Abstract Classes & Records",
            "overview": "Define contracts with interfaces and concise models with record.",
            "why": "Interfaces, Abstract Classes & Records is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Java 16+ record generates constructor, getters, equals, hashCode, and toString.",
            "steps": [
              "Start with the core goal: Define contracts with interfaces and concise models with record.",
              "Study the standard syntax pattern (`public record Point(int x, int y) {}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Point[x=3, y=4]`).",
              "Avoid common pitfalls (Writing 60 lines of POJO boilerplate for simple immutable data), then try the Practice Exercise below before moving on."
            ],
            "syntax": "public record Point(int x, int y) {}",
            "examples": [
              {
                "title": "Interfaces, Abstract Classes & Records — Simple Example",
                "lang": "Java",
                "code": "public record Point(int x, int y) {}\nSystem.out.println(new Point(3, 4));",
                "output": "Point[x=3, y=4]",
                "lineByLine": [
                  "Line 1 (`public record Point(int x, int y) {}`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`System.out.println(new Point(3, 4));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Java 16+ record generates constructor, getters, equals, hashCode, and toString."
                ]
              }
            ],
            "useCases": [
              "Applying Interfaces, Abstract Classes & Records in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing 60 lines of POJO boilerplate for simple immutable data. Fix: Use interfaces so classes can implement multiple capabilities."
            ],
            "bestPractices": [
              "Use interfaces so classes can implement multiple capabilities."
            ],
            "recap": "Interfaces, Abstract Classes & Records lets you define contracts with interfaces and concise models with record in Java. Key rule to remember: Use interfaces so classes can implement multiple capabilities.",
            "practice": "Create a Course record with title and hours.",
            "solution": "record Course(String title, int hours) {}"
          }
        ],
        "practicalTask": {
          "title": "Interfaces, Abstract Classes & Records Practice",
          "goal": "Experiment with Interfaces, Abstract Classes & Records in Java.",
          "steps": [
            "Read the lesson overview and trace how Interfaces, Abstract Classes & Records behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "public record Point(int x, int y) {}\nSystem.out.println(new Point(3, 4));",
          "expected": "Point[x=3, y=4]"
        },
        "quiz": [
          {
            "q": "In Java (Interfaces, Abstract Classes & Records), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use interfaces so classes can implement multiple capabilities.",
              "Writing 60 lines of POJO boilerplate for simple immutable data.",
              "Skip testing edge cases and assume defaults handle Interfaces, Abstract Classes & Records",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use interfaces so classes can implement multiple capabilities."
          }
        ]
      },
      {
        "title": "11. Collections & Streams",
        "summary": "Master ArrayList, HashMap, and declarative Stream pipelines.",
        "lessons": [
          {
            "title": "Collections (ArrayList, HashMap) & Streams",
            "overview": "Java Collections store dynamic groups of objects; Streams filter and transform them declaratively.",
            "why": "Fixed arrays cannot grow dynamically, whereas ArrayList and HashMap power almost every Java service.",
            "steps": [
              "Import java.util.*;",
              "Use List<String> and Map<String, Integer>.",
              "Chain .stream().filter(...).toList()."
            ],
            "syntax": "List<Integer> evens = nums.stream().filter(n -> n % 2 == 0).toList();",
            "examples": [
              {
                "title": "Filtering Scores with Java Streams",
                "lang": "Java 17",
                "code": "import java.util.*;\n\npublic class StreamDemo {\n    public static void main(String[] args) {\n        List<Integer> scores = List.of(55, 82, 91, 68);\n        List<Integer> high = scores.stream().filter(s -> s >= 80).toList();\n        System.out.println(high);\n    }\n}",
                "output": "[82, 91]",
                "lineByLine": [
                  "List.of creates an immutable list.",
                  ".toList() (Java 16+) collects filtered elements concisely."
                ]
              }
            ],
            "useCases": [
              "Applying Collections (ArrayList, HashMap) & Streams in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Modifying a List while iterating over it with a for-each loop (ConcurrentModificationException). Fix: Program to interfaces (List, Map) rather than concrete implementations on variable types."
            ],
            "bestPractices": [
              "Program to interfaces (List, Map) rather than concrete implementations on variable types."
            ],
            "recap": "Collections + Streams make Java data handling clean and expressive.",
            "practice": "Store 2 course scores in a HashMap<String, Integer> and print one with getOrDefault.",
            "solution": "Map<String,Integer> m=new HashMap<>(); m.put(\"Java\",95); System.out.println(m.getOrDefault(\"Go\",0));"
          }
        ],
        "practicalTask": {
          "title": "Collections & Streams Mini-Task",
          "goal": "Practice Collections & Streams in Java.",
          "steps": [
            "Read the lesson overview and trace how Collections (ArrayList, HashMap) & Streams behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import java.util.*;\n\npublic class StreamDemo {\n    public static void main(String[] args) {\n        List<Integer> scores = List.of(55, 82, 91, 68);\n        List<Integer> high = scores.stream().filter(s -> s >= 80).toList();\n        System.out.println(high);\n    }\n}",
          "expected": "[82, 91]"
        },
        "quiz": [
          {
            "q": "In Java (Collections & Streams), which practice should you follow to avoid common mistakes?",
            "options": [
              "Program to interfaces (List, Map) rather than concrete implementations on variable types.",
              "Modifying a List while iterating over it with a for-each loop (ConcurrentModificationException).",
              "Skip testing edge cases and assume defaults handle Collections & Streams",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Program to interfaces (List, Map) rather than concrete implementations on variable types."
          }
        ]
      },
      {
        "title": "12. Exception Handling (try-catch & try-with-resources)",
        "summary": "Handle errors cleanly and auto-close files/connections.",
        "lessons": [
          {
            "title": "Exception Handling (try-catch & try-with-resources)",
            "overview": "Handle errors cleanly and auto-close files/connections.",
            "why": "Exception Handling (try-catch & try-with-resources) is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: try-with-resources automatically closes AutoCloseable streams/DBs.",
            "steps": [
              "Start with the core goal: Handle errors cleanly and auto-close files/connections.",
              "Study the standard syntax pattern (`try { int x = Integer.parseInt(\"abc\"); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Invalid number`).",
              "Avoid common pitfalls (Catching generic Exception and swallowing it silently), then try the Practice Exercise below before moving on."
            ],
            "syntax": "try { int x = Integer.parseInt(\"abc\"); }",
            "examples": [
              {
                "title": "Exception Handling (try-catch & try-with-resources) — Simple Example",
                "lang": "Java",
                "code": "try { int x = Integer.parseInt(\"abc\"); }\ncatch (NumberFormatException e) { System.out.println(\"Invalid number\"); }",
                "output": "Invalid number",
                "lineByLine": [
                  "Line 1 (`try { int x = Integer.parseInt(\"abc\"); }`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 2 (`catch (NumberFormatException e) { System.out.println(\"Invalid number\"); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: try-with-resources automatically closes AutoCloseable streams/DBs."
                ]
              }
            ],
            "useCases": [
              "Applying Exception Handling (try-catch & try-with-resources) in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Catching generic Exception and swallowing it silently. Fix: Catch specific exceptions first and log meaningful context."
            ],
            "bestPractices": [
              "Catch specific exceptions first and log meaningful context."
            ],
            "recap": "Exception Handling (try-catch & try-with-resources) lets you handle errors cleanly and auto-close files/connections in Java. Key rule to remember: Catch specific exceptions first and log meaningful context.",
            "practice": "Auto-close a Scanner in Java.",
            "solution": "try (Scanner sc = new Scanner(System.in)) { ... }"
          }
        ],
        "practicalTask": {
          "title": "Exception Handling (try-catch & try-with-resources) Practice",
          "goal": "Experiment with Exception Handling (try-catch & try-with-resources) in Java.",
          "steps": [
            "Read the lesson overview and trace how Exception Handling (try-catch & try-with-resources) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "try { int x = Integer.parseInt(\"abc\"); }\ncatch (NumberFormatException e) { System.out.println(\"Invalid number\"); }",
          "expected": "Invalid number"
        },
        "quiz": [
          {
            "q": "In Java (Exception Handling (try-catch & try-with-resources)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Catch specific exceptions first and log meaningful context.",
              "Catching generic Exception and swallowing it silently.",
              "Skip testing edge cases and assume defaults handle Exception Handling (try-catch & try-with-resources)",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Catch specific exceptions first and log meaningful context."
          }
        ]
      },
      {
        "title": "13. Generics & Type Safety",
        "summary": "Write reusable generic classes and methods (<T>).",
        "lessons": [
          {
            "title": "Generics & Type Safety",
            "overview": "Write reusable generic classes and methods (<T>).",
            "why": "Generics & Type Safety is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Catches wrong element types at compile time instead of ClassCastException.",
            "steps": [
              "Start with the core goal: Write reusable generic classes and methods (<T>).",
              "Study the standard syntax pattern (`static <T> T first(java.util.List<T> list) { return list.get(0); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns exact typed element with zero casting.`).",
              "Avoid common pitfalls (Using raw List without <Type>), then try the Practice Exercise below before moving on."
            ],
            "syntax": "static <T> T first(java.util.List<T> list) { return list.get(0); }",
            "examples": [
              {
                "title": "Generics & Type Safety — Simple Example",
                "lang": "Java",
                "code": "static <T> T first(java.util.List<T> list) { return list.get(0); }",
                "output": "Returns exact typed element with zero casting.",
                "lineByLine": [
                  "Line 1 (`static <T> T first(java.util.List<T> list) { return list.get(0); }`): Executes a core Java step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Catches wrong element types at compile time instead of ClassCastException."
                ]
              }
            ],
            "useCases": [
              "Applying Generics & Type Safety in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using raw List without <Type>. Fix: Always parameterize collections: List<String>."
            ],
            "bestPractices": [
              "Always parameterize collections: List<String>."
            ],
            "recap": "Generics & Type Safety lets you write reusable generic classes and methods (<t>) in Java. Key rule to remember: Always parameterize collections: List<String>.",
            "practice": "Declare a generic Box<T> class.",
            "solution": "class Box<T> { T value; }"
          }
        ],
        "practicalTask": {
          "title": "Generics & Type Safety Practice",
          "goal": "Experiment with Generics & Type Safety in Java.",
          "steps": [
            "Read the lesson overview and trace how Generics & Type Safety behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "static <T> T first(java.util.List<T> list) { return list.get(0); }",
          "expected": "Returns exact typed element with zero casting."
        },
        "quiz": [
          {
            "q": "In Java (Generics & Type Safety), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always parameterize collections: List<String>.",
              "Using raw List without <Type>.",
              "Skip testing edge cases and assume defaults handle Generics & Type Safety",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always parameterize collections: List<String>."
          }
        ]
      },
      {
        "title": "14. Modern File I/O (java.nio.file)",
        "summary": "Read and write files in 1 line with Files.readString / writeString.",
        "lessons": [
          {
            "title": "Modern File I/O (java.nio.file)",
            "overview": "Read and write files in 1 line with Files.readString / writeString.",
            "why": "Modern File I/O (java.nio.file) is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: java.nio.file.Path & Files replace verbose legacy BufferedReader chains.",
            "steps": [
              "Start with the core goal: Read and write files in 1 line with Files.readString / writeString.",
              "Study the standard syntax pattern (`// String text = Files.readString(Path.of(\"notes.txt\"));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Files.readString defaults to UTF-8`).",
              "Avoid common pitfalls (Using old java.io.File without explicit UTF-8 charset), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// String text = Files.readString(Path.of(\"notes.txt\"));",
            "examples": [
              {
                "title": "Modern File I/O (java.nio.file) — Simple Example",
                "lang": "Java",
                "code": "// String text = Files.readString(Path.of(\"notes.txt\"));\nSystem.out.println(\"Files.readString defaults to UTF-8\");",
                "output": "Files.readString defaults to UTF-8",
                "lineByLine": [
                  "Line 1 (Comment): String text = Files.readString(Path.of(\"notes.txt\"));",
                  "Line 2 (`System.out.println(\"Files.readString defaults to UTF-8\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: java.nio.file.Path & Files replace verbose legacy BufferedReader chains."
                ]
              }
            ],
            "useCases": [
              "Applying Modern File I/O (java.nio.file) in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using old java.io.File without explicit UTF-8 charset. Fix: Use Path.of('dir', 'file.txt') for portable paths."
            ],
            "bestPractices": [
              "Use Path.of('dir', 'file.txt') for portable paths."
            ],
            "recap": "Modern File I/O (java.nio.file) lets you read and write files in 1 line with files.readstring / writestring in Java. Key rule to remember: Use Path.of('dir', 'file.txt') for portable paths.",
            "practice": "Write text to Path p cleanly.",
            "solution": "Files.writeString(p, \"Hello\");"
          }
        ],
        "practicalTask": {
          "title": "Modern File I/O (java.nio.file) Practice",
          "goal": "Experiment with Modern File I/O (java.nio.file) in Java.",
          "steps": [
            "Read the lesson overview and trace how Modern File I/O (java.nio.file) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// String text = Files.readString(Path.of(\"notes.txt\"));\nSystem.out.println(\"Files.readString defaults to UTF-8\");",
          "expected": "Files.readString defaults to UTF-8"
        },
        "quiz": [
          {
            "q": "In Java (Modern File I/O (java.nio.file)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Path.of('dir', 'file.txt') for portable paths.",
              "Using old java.io.File without explicit UTF-8 charset.",
              "Skip testing edge cases and assume defaults handle Modern File I/O (java.nio.file)",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Path.of('dir', 'file.txt') for portable paths."
          }
        ]
      },
      {
        "title": "15. JUnit 5 Testing & Maven/Gradle",
        "summary": "Write unit tests with @Test and assertEquals.",
        "lessons": [
          {
            "title": "JUnit 5 Testing & Maven/Gradle",
            "overview": "Write unit tests with @Test and assertEquals.",
            "why": "JUnit 5 Testing & Maven/Gradle is an essential building block in Java. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Automated tests verify every build before release.",
            "steps": [
              "Start with the core goal: Write unit tests with @Test and assertEquals.",
              "Study the standard syntax pattern (`// @Test void addsCorrectly() { assertEquals(5, MathOps.add(2, 3)); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Maven & Gradle automate deps and JUnit runs`).",
              "Avoid common pitfalls (Managing JAR downloads manually instead of pom.xml / build.gradle), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// @Test void addsCorrectly() { assertEquals(5, MathOps.add(2, 3)); }",
            "examples": [
              {
                "title": "JUnit 5 Testing & Maven/Gradle — Simple Example",
                "lang": "Java",
                "code": "// @Test void addsCorrectly() { assertEquals(5, MathOps.add(2, 3)); }\nSystem.out.println(\"Maven & Gradle automate deps and JUnit runs\");",
                "output": "Maven & Gradle automate deps and JUnit runs",
                "lineByLine": [
                  "Line 1 (Comment): @Test void addsCorrectly() { assertEquals(5, MathOps.add(2, 3)); }",
                  "Line 2 (`System.out.println(\"Maven & Gradle automate deps and JUnit runs\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Automated tests verify every build before release."
                ]
              }
            ],
            "useCases": [
              "Applying JUnit 5 Testing & Maven/Gradle in day-to-day Java development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Managing JAR downloads manually instead of pom.xml / build.gradle."
            ],
            "bestPractices": [
              "Run mvn test or ./gradlew test in CI."
            ],
            "recap": "JUnit 5 Testing & Maven/Gradle lets you write unit tests with @test and assertequals in Java. Key rule to remember: Run mvn test or ./gradlew test in CI.",
            "practice": "JUnit 5 annotation marking a test method?",
            "solution": "@Test"
          }
        ],
        "practicalTask": {
          "title": "JUnit 5 Testing & Maven/Gradle Practice",
          "goal": "Experiment with JUnit 5 Testing & Maven/Gradle in Java.",
          "steps": [
            "Read the lesson overview and trace how JUnit 5 Testing & Maven/Gradle behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// @Test void addsCorrectly() { assertEquals(5, MathOps.add(2, 3)); }\nSystem.out.println(\"Maven & Gradle automate deps and JUnit runs\");",
          "expected": "Maven & Gradle automate deps and JUnit runs"
        },
        "quiz": [
          {
            "q": "In Java (JUnit 5 Testing & Maven/Gradle), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run mvn test or ./gradlew test in CI.",
              "Managing JAR downloads manually instead of pom.xml / build.gradle.",
              "Skip testing edge cases and assume defaults handle JUnit 5 Testing & Maven/Gradle",
              "Copy code blindly without checking Java output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run mvn test or ./gradlew test in CI."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "CLI Library Manager in Java",
        "difficulty": "Intermediate",
        "description": "Build an OOP Java console application tracking books, borrowers, and search with ArrayList and HashMap.",
        "skills": [
          "OOP",
          "ArrayList",
          "HashMap",
          "Streams",
          "Exceptions"
        ],
        "requirements": [
          "Borrow and return books safely.",
          "Search titles case-insensitively with Streams."
        ],
        "setup": "JDK 17+ (javac & java).",
        "plan": [
          "Create Book record/class.",
          "Implement Library service class.",
          "Drive via Scanner menu."
        ],
        "starterCode": "public record Book(String isbn, String title, boolean available) {}",
        "explanation": "Java 16+ records eliminate getter/toString boilerplate for immutable data carriers.",
        "expectedResult": "Clean modular Java OOP application.",
        "extensions": [
          "Persist library state to CSV using java.nio.file.Files."
        ]
      }
    ]
  },
  "c": {
    "id": "c",
    "title": "C Programming",
    "category": "Programming Languages",
    "difficulty": "Beginner",
    "intro": "C is the foundational systems programming language behind Linux, Python (CPython), databases, and embedded firmware—teaching pointers, memory, and performance.",
    "prerequisites": [
      "None"
    ],
    "outcomes": [
      "Write C programs with functions, arrays, structs, and header files",
      "Understand memory addresses, pointers, and dynamic allocation (malloc/free)",
      "Avoid buffer overflows and dangling pointers"
    ],
    "modules": [
      {
        "title": "1. C Setup, gcc & First Program",
        "summary": "Compile C source to native machine binaries with gcc.",
        "lessons": [
          {
            "title": "C Setup, gcc & First Program",
            "overview": "Compile C source to native machine binaries with gcc.",
            "why": "C Setup, gcc & First Program is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: C compiles directly to fast native executables.",
            "steps": [
              "Start with the core goal: Compile C source to native machine binaries with gcc.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, C!`).",
              "Avoid common pitfalls (Forgetting return 0 or missing <stdio.h>), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "C Setup, gcc & First Program — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint main(void) {\n  printf(\"Hello, C!\\n\");\n  return 0;\n}",
                "output": "Hello, C!",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`printf(\"Hello, C!\\n\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`}`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: C compiles directly to fast native executables."
                ]
              }
            ],
            "useCases": [
              "Applying C Setup, gcc & First Program in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting return 0 or missing <stdio.h>. Fix: Always compile with gcc -Wall -Wextra."
            ],
            "bestPractices": [
              "Always compile with gcc -Wall -Wextra."
            ],
            "recap": "C Setup, gcc & First Program lets you compile c source to native machine binaries with gcc in C Programming. Key rule to remember: Always compile with gcc -Wall -Wextra.",
            "practice": "Flag enabling extra compiler warnings in gcc?",
            "solution": "-Wall -Wextra"
          }
        ],
        "practicalTask": {
          "title": "C Setup, gcc & First Program Practice",
          "goal": "Experiment with C Setup, gcc & First Program in C Programming.",
          "steps": [
            "Read the lesson overview and trace how C Setup, gcc & First Program behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint main(void) {\n  printf(\"Hello, C!\\n\");\n  return 0;\n}",
          "expected": "Hello, C!"
        },
        "quiz": [
          {
            "q": "In C Programming (C Setup, gcc & First Program), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always compile with gcc -Wall -Wextra.",
              "Forgetting return 0 or missing <stdio.h>.",
              "Skip testing edge cases and assume defaults handle C Setup, gcc & First Program",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always compile with gcc -Wall -Wextra."
          }
        ]
      },
      {
        "title": "2. Variables, Data Types & sizeof",
        "summary": "Inspect exact byte sizes of char, int, float, and double.",
        "lessons": [
          {
            "title": "Variables, Data Types & sizeof",
            "overview": "Inspect exact byte sizes of char, int, float, and double.",
            "why": "Variables, Data Types & sizeof is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Fixed-width types in <stdint.h> (int32_t) guarantee exact bit widths.",
            "steps": [
              "Start with the core goal: Inspect exact byte sizes of char, int, float, and double.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`a=10, size=4`).",
              "Avoid common pitfalls (Using %d format specifier for a double or size_t), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Variables, Data Types & sizeof — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint main(void) {\n  int a = 10; double pi = 3.14;\n  printf(\"a=%d, size=%zu\\n\", a, sizeof(a));\n  return 0;\n}",
                "output": "a=10, size=4",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`int a = 10; double pi = 3.14;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`printf(\"a=%d, size=%zu\\n\", a, sizeof(a));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Line 6 (`}`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Fixed-width types in <stdint.h> (int32_t) guarantee exact bit widths."
                ]
              }
            ],
            "useCases": [
              "Applying Variables, Data Types & sizeof in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using %d format specifier for a double or size_t. Fix: Use %zu for sizeof() and %.2f for double."
            ],
            "bestPractices": [
              "Use %zu for sizeof() and %.2f for double."
            ],
            "recap": "Variables, Data Types & sizeof lets you inspect exact byte sizes of char, int, float, and double in C Programming. Key rule to remember: Use %zu for sizeof() and %.2f for double.",
            "practice": "Print double x to 2 decimal places.",
            "solution": "printf(\"%.2f\\n\", x);"
          }
        ],
        "practicalTask": {
          "title": "Variables, Data Types & sizeof Practice",
          "goal": "Experiment with Variables, Data Types & sizeof in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Variables, Data Types & sizeof behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint main(void) {\n  int a = 10; double pi = 3.14;\n  printf(\"a=%d, size=%zu\\n\", a, sizeof(a));\n  return 0;\n}",
          "expected": "a=10, size=4"
        },
        "quiz": [
          {
            "q": "In C Programming (Variables, Data Types & sizeof), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use %zu for sizeof() and %.2f for double.",
              "Using %d format specifier for a double or size_t.",
              "Skip testing edge cases and assume defaults handle Variables, Data Types & sizeof",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use %zu for sizeof() and %.2f for double."
          }
        ]
      },
      {
        "title": "3. Input & Output (printf, scanf, fgets)",
        "summary": "Read user numbers and text lines safely.",
        "lessons": [
          {
            "title": "Input & Output (printf, scanf, fgets)",
            "overview": "Read user numbers and text lines safely.",
            "why": "Input & Output (printf, scanf, fgets) is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: fgets(buf, sizeof(buf), stdin) prevents buffer overflows unlike unsafe gets().",
            "steps": [
              "Start with the core goal: Read user numbers and text lines safely.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Welcome, Asha!`).",
              "Avoid common pitfalls (Using scanf(\"%s\", buf) without a width limit), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Input & Output (printf, scanf, fgets) — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint main(void) {\n  char name[32] = \"Asha\";\n  printf(\"Welcome, %s!\\n\", name);\n  return 0;\n}",
                "output": "Welcome, Asha!",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`char name[32] = \"Asha\";`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`printf(\"Welcome, %s!\\n\", name);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Line 6 (`}`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: fgets(buf, sizeof(buf), stdin) prevents buffer overflows unlike unsafe gets()."
                ]
              }
            ],
            "useCases": [
              "Applying Input & Output (printf, scanf, fgets) in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using scanf(\"%s\", buf) without a width limit. Fix: Always bound string reads with fgets or scanf(\"%31s\", buf)."
            ],
            "bestPractices": [
              "Always bound string reads with fgets or scanf(\"%31s\", buf)."
            ],
            "recap": "Input & Output (printf, scanf, fgets) lets you read user numbers and text lines safely in C Programming. Key rule to remember: Always bound string reads with fgets or scanf(\"%31s\", buf).",
            "practice": "Safe function to read a full line from stdin?",
            "solution": "fgets(buf, sizeof(buf), stdin);"
          }
        ],
        "practicalTask": {
          "title": "Input & Output (printf, scanf, fgets) Practice",
          "goal": "Experiment with Input & Output (printf, scanf, fgets) in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Input & Output (printf, scanf, fgets) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint main(void) {\n  char name[32] = \"Asha\";\n  printf(\"Welcome, %s!\\n\", name);\n  return 0;\n}",
          "expected": "Welcome, Asha!"
        },
        "quiz": [
          {
            "q": "In C Programming (Input & Output (printf, scanf, fgets)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always bound string reads with fgets or scanf(\"%31s\", buf).",
              "Using scanf(\"%s\", buf) without a width limit.",
              "Skip testing edge cases and assume defaults handle Input & Output (printf, scanf, fgets)",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always bound string reads with fgets or scanf(\"%31s\", buf)."
          }
        ]
      },
      {
        "title": "4. Operators & Bitwise Logic",
        "summary": "Use arithmetic, logical, and bit-level operators (&, |, ^, <<).",
        "lessons": [
          {
            "title": "Operators & Bitwise Logic",
            "overview": "Use arithmetic, logical, and bit-level operators (&, |, ^, <<).",
            "why": "Operators & Bitwise Logic is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Bitwise ops power embedded flags and systems code.",
            "steps": [
              "Start with the core goal: Use arithmetic, logical, and bit-level operators (&, |, ^, <<).",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`3 1`).",
              "Avoid common pitfalls (Writing if (x = 5) instead of if (x == 5)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Operators & Bitwise Logic — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint main(void) {\n  printf(\"%d %d\\n\", 7 / 2, 7 % 2);\n  return 0;\n}",
                "output": "3 1",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`printf(\"%d %d\\n\", 7 / 2, 7 % 2);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`}`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Bitwise ops power embedded flags and systems code."
                ]
              }
            ],
            "useCases": [
              "Applying Operators & Bitwise Logic in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing if (x = 5) instead of if (x == 5)."
            ],
            "bestPractices": [
              "Compile with -Wall so assignments inside if trigger warnings."
            ],
            "recap": "Operators & Bitwise Logic lets you use arithmetic, logical, and bit-level operators (&, |, ^, <<) in C Programming. Key rule to remember: Compile with -Wall so assignments inside if trigger warnings.",
            "practice": "Check if integer n is odd using bitwise &.",
            "solution": "(n & 1)"
          }
        ],
        "practicalTask": {
          "title": "Operators & Bitwise Logic Practice",
          "goal": "Experiment with Operators & Bitwise Logic in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Operators & Bitwise Logic behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint main(void) {\n  printf(\"%d %d\\n\", 7 / 2, 7 % 2);\n  return 0;\n}",
          "expected": "3 1"
        },
        "quiz": [
          {
            "q": "In C Programming (Operators & Bitwise Logic), which practice should you follow to avoid common mistakes?",
            "options": [
              "Compile with -Wall so assignments inside if trigger warnings.",
              "Writing if (x = 5) instead of if (x == 5).",
              "Skip testing edge cases and assume defaults handle Operators & Bitwise Logic",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Compile with -Wall so assignments inside if trigger warnings."
          }
        ]
      },
      {
        "title": "5. Conditionals (if, else, switch)",
        "summary": "Branch execution cleanly and break switch cases.",
        "lessons": [
          {
            "title": "Conditionals (if, else, switch)",
            "overview": "Branch execution cleanly and break switch cases.",
            "why": "Conditionals (if, else, switch) is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always include default: in switch statements.",
            "steps": [
              "Start with the core goal: Branch execution cleanly and break switch cases.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Pass`).",
              "Avoid common pitfalls (Omitting break; inside switch cases), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Conditionals (if, else, switch) — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint main(void) {\n  int m = 82;\n  printf(\"%s\\n\", m >= 50 ? \"Pass\" : \"Fail\");\n  return 0;\n}",
                "output": "Pass",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`int m = 82;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`printf(\"%s\\n\", m >= 50 ? \"Pass\" : \"Fail\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Line 6 (`}`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Always include default: in switch statements."
                ]
              }
            ],
            "useCases": [
              "Applying Conditionals (if, else, switch) in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Omitting break; inside switch cases. Fix: Keep conditions simple with early returns."
            ],
            "bestPractices": [
              "Keep conditions simple with early returns."
            ],
            "recap": "Conditionals (if, else, switch) lets you branch execution cleanly and break switch cases in C Programming. Key rule to remember: Keep conditions simple with early returns.",
            "practice": "Write ternary for max of a and b.",
            "solution": "int mx = (a > b) ? a : b;"
          }
        ],
        "practicalTask": {
          "title": "Conditionals (if, else, switch) Practice",
          "goal": "Experiment with Conditionals (if, else, switch) in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Conditionals (if, else, switch) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint main(void) {\n  int m = 82;\n  printf(\"%s\\n\", m >= 50 ? \"Pass\" : \"Fail\");\n  return 0;\n}",
          "expected": "Pass"
        },
        "quiz": [
          {
            "q": "In C Programming (Conditionals (if, else, switch)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep conditions simple with early returns.",
              "Omitting break; inside switch cases.",
              "Skip testing edge cases and assume defaults handle Conditionals (if, else, switch)",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep conditions simple with early returns."
          }
        ]
      },
      {
        "title": "6. Loops (for, while, do-while)",
        "summary": "Repeat blocks and control flow with break and continue.",
        "lessons": [
          {
            "title": "Loops (for, while, do-while)",
            "overview": "Repeat blocks and control flow with break and continue.",
            "why": "Loops (for, while, do-while) is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: for loops group init, condition, and step cleanly.",
            "steps": [
              "Start with the core goal: Repeat blocks and control flow with break and continue.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Sum=15`).",
              "Avoid common pitfalls (Off-by-one < vs <= errors in loop bounds), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Loops (for, while, do-while) — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint main(void) {\n  int sum = 0;\n  for (int i = 1; i <= 5; i++) sum += i;\n  printf(\"Sum=%d\\n\", sum);\n  return 0;\n}",
                "output": "Sum=15",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`int sum = 0;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`for (int i = 1; i <= 5; i++) sum += i;`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 5 (`printf(\"Sum=%d\\n\", sum);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: for loops group init, condition, and step cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Loops (for, while, do-while) in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Off-by-one < vs <= errors in loop bounds. Fix: Prefer < length for 0-indexed arrays."
            ],
            "bestPractices": [
              "Prefer < length for 0-indexed arrays."
            ],
            "recap": "Loops (for, while, do-while) lets you repeat blocks and control flow with break and continue in C Programming. Key rule to remember: Prefer < length for 0-indexed arrays.",
            "practice": "Loop backwards 5 down to 1.",
            "solution": "for (int i = 5; i >= 1; i--) printf(\"%d \", i);"
          }
        ],
        "practicalTask": {
          "title": "Loops (for, while, do-while) Practice",
          "goal": "Experiment with Loops (for, while, do-while) in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Loops (for, while, do-while) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint main(void) {\n  int sum = 0;\n  for (int i = 1; i <= 5; i++) sum += i;\n  printf(\"Sum=%d\\n\", sum);\n  return 0;\n}",
          "expected": "Sum=15"
        },
        "quiz": [
          {
            "q": "In C Programming (Loops (for, while, do-while)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer < length for 0-indexed arrays.",
              "Off-by-one < vs <= errors in loop bounds.",
              "Skip testing edge cases and assume defaults handle Loops (for, while, do-while)",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer < length for 0-indexed arrays."
          }
        ]
      },
      {
        "title": "7. Functions & Header Files (.h)",
        "summary": "Split reusable C declarations (.h) and implementations (.c).",
        "lessons": [
          {
            "title": "Functions & Header Files (.h)",
            "overview": "Split reusable C declarations (.h) and implementations (.c).",
            "why": "Functions & Header Files (.h) is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Include guards (#ifndef/#define/#endif) prevent duplicate header inclusion.",
            "steps": [
              "Start with the core goal: Split reusable C declarations (.h) and implementations (.c).",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`9`).",
              "Avoid common pitfalls (Calling a function before declaring its prototype), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Functions & Header Files (.h) — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint add(int a, int b) { return a + b; }\nint main(void) { printf(\"%d\\n\", add(4, 5)); return 0; }",
                "output": "9",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int add(int a, int b) { return a + b; }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`int main(void) { printf(\"%d\\n\", add(4, 5)); return 0; }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Include guards (#ifndef/#define/#endif) prevent duplicate header inclusion."
                ]
              }
            ],
            "useCases": [
              "Applying Functions & Header Files (.h) in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Calling a function before declaring its prototype. Fix: Declare prototypes in .h headers and mark internal helpers static."
            ],
            "bestPractices": [
              "Declare prototypes in .h headers and mark internal helpers static."
            ],
            "recap": "Functions & Header Files (.h) lets you split reusable c declarations (.h) and implementations (.c) in C Programming. Key rule to remember: Declare prototypes in .h headers and mark internal helpers static.",
            "practice": "Standard header include guard pattern?",
            "solution": "#ifndef MY_H\n#define MY_H\n...\n#endif"
          }
        ],
        "practicalTask": {
          "title": "Functions & Header Files (.h) Practice",
          "goal": "Experiment with Functions & Header Files (.h) in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Functions & Header Files (.h) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint add(int a, int b) { return a + b; }\nint main(void) { printf(\"%d\\n\", add(4, 5)); return 0; }",
          "expected": "9"
        },
        "quiz": [
          {
            "q": "In C Programming (Functions & Header Files (.h)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Declare prototypes in .h headers and mark internal helpers static.",
              "Calling a function before declaring its prototype.",
              "Skip testing edge cases and assume defaults handle Functions & Header Files (.h)",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Declare prototypes in .h headers and mark internal helpers static."
          }
        ]
      },
      {
        "title": "8. Arrays & Multidimensional Grids",
        "summary": "Store contiguous fixed-size elements and pass array length explicitly.",
        "lessons": [
          {
            "title": "Arrays & Multidimensional Grids",
            "overview": "Store contiguous fixed-size elements and pass array length explicitly.",
            "why": "Arrays & Multidimensional Grids is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Arrays decay to pointers when passed to functions—always pass length separately.",
            "steps": [
              "Start with the core goal: Store contiguous fixed-size elements and pass array length explicitly.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Last=8`).",
              "Avoid common pitfalls (Using sizeof(arr)/sizeof(arr[0]) inside a function parameter (gives pointer size!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Arrays & Multidimensional Grids — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint main(void) {\n  int a[4] = {2, 4, 6, 8};\n  printf(\"Last=%d\\n\", a[3]);\n  return 0;\n}",
                "output": "Last=8",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`int a[4] = {2, 4, 6, 8};`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`printf(\"Last=%d\\n\", a[3]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Line 6 (`}`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Arrays decay to pointers when passed to functions—always pass length separately."
                ]
              }
            ],
            "useCases": [
              "Applying Arrays & Multidimensional Grids in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using sizeof(arr)/sizeof(arr[0]) inside a function parameter (gives pointer size!). Fix: Always pass size_t len alongside int arr[]."
            ],
            "bestPractices": [
              "Always pass size_t len alongside int arr[]."
            ],
            "recap": "Arrays & Multidimensional Grids lets you store contiguous fixed-size elements and pass array length explicitly in C Programming. Key rule to remember: Always pass size_t len alongside int arr[].",
            "practice": "Calculate element count in same scope as array declaration.",
            "solution": "size_t n = sizeof(a) / sizeof(a[0]);"
          }
        ],
        "practicalTask": {
          "title": "Arrays & Multidimensional Grids Practice",
          "goal": "Experiment with Arrays & Multidimensional Grids in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Arrays & Multidimensional Grids behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint main(void) {\n  int a[4] = {2, 4, 6, 8};\n  printf(\"Last=%d\\n\", a[3]);\n  return 0;\n}",
          "expected": "Last=8"
        },
        "quiz": [
          {
            "q": "In C Programming (Arrays & Multidimensional Grids), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always pass size_t len alongside int arr[].",
              "Using sizeof(arr)/sizeof(arr[0]) inside a function parameter (gives pointer size!).",
              "Skip testing edge cases and assume defaults handle Arrays & Multidimensional Grids",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always pass size_t len alongside int arr[]."
          }
        ]
      },
      {
        "title": "9. C Strings (<string.h>)",
        "summary": "Work with null-terminated char arrays ('\\0') safely.",
        "lessons": [
          {
            "title": "C Strings (<string.h>)",
            "overview": "Work with null-terminated char arrays ('\\0') safely.",
            "why": "C Strings (<string.h>) is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Every C string ends with a '\\0' byte—allocate len + 1 bytes!",
            "steps": [
              "Start with the core goal: Work with null-terminated char arrays ('\\0') safely.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Len=4`).",
              "Avoid common pitfalls (Using == to compare C strings (use strcmp(a, b) == 0!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "C Strings (<string.h>) — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n  char s[20] = \"Tech\";\n  printf(\"Len=%zu\\n\", strlen(s));\n  return 0;\n}",
                "output": "Len=4",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (Comment): include <string.h>",
                  "Line 3 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`char s[20] = \"Tech\";`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`printf(\"Len=%zu\\n\", strlen(s));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: Every C string ends with a '\\0' byte—allocate len + 1 bytes!"
                ]
              }
            ],
            "useCases": [
              "Applying C Strings (<string.h>) in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using == to compare C strings (use strcmp(a, b) == 0!)."
            ],
            "bestPractices": [
              "Use snprintf instead of strcpy/strcat to avoid buffer overflows."
            ],
            "recap": "C Strings (<string.h>) lets you work with null-terminated char arrays ('\\0') safely in C Programming. Key rule to remember: Use snprintf instead of strcpy/strcat to avoid buffer overflows.",
            "practice": "Compare two C strings s1 and s2 for equality.",
            "solution": "strcmp(s1, s2) == 0"
          }
        ],
        "practicalTask": {
          "title": "C Strings (<string.h>) Practice",
          "goal": "Experiment with C Strings (<string.h>) in C Programming.",
          "steps": [
            "Read the lesson overview and trace how C Strings (<string.h>) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\n#include <string.h>\nint main(void) {\n  char s[20] = \"Tech\";\n  printf(\"Len=%zu\\n\", strlen(s));\n  return 0;\n}",
          "expected": "Len=4"
        },
        "quiz": [
          {
            "q": "In C Programming (C Strings (<string.h>)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use snprintf instead of strcpy/strcat to avoid buffer overflows.",
              "Using == to compare C strings (use strcmp(a, b) == 0!).",
              "Skip testing edge cases and assume defaults handle C Strings (<string.h>)",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use snprintf instead of strcpy/strcat to avoid buffer overflows."
          }
        ]
      },
      {
        "title": "10. Pointers & Addresses (& and *)",
        "summary": "Understand memory addresses, dereferencing, and pass-by-pointer.",
        "lessons": [
          {
            "title": "Pointers, Arrays & Dynamic Memory",
            "overview": "A pointer stores the memory address of another variable; & gets an address and * dereferences it.",
            "why": "Pointers let C pass large structs efficiently, build linked data structures, and talk directly to hardware registers.",
            "steps": [
              "Declare a pointer matching the target type: int *p = &x;",
              "Always initialize pointers (or set to NULL).",
              "Pair every malloc() with exactly one free()."
            ],
            "syntax": "int x = 10;\nint *p = &x;\n*p = 20; // updates x to 20",
            "examples": [
              {
                "title": "Swapping Values with Pointers",
                "lang": "C",
                "code": "#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main(void) {\n    int x = 5, y = 9;\n    swap(&x, &y);\n    printf(\"x=%d, y=%d\\n\", x, y);\n    return 0;\n}",
                "output": "x=9, y=5",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`void swap(int *a, int *b) {`): Executes a core C step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`int temp = *a;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (Comment): a = *b;",
                  "Line 5 (Comment): b = temp;",
                  "Line 6 (`}`): Executes a core C step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: &x passes the memory address of x so swap modifies the caller's variable."
                ]
              }
            ],
            "useCases": [
              "Operating system kernels",
              "Compilers and interpreters",
              "Embedded microcontrollers"
            ],
            "commonErrors": [
              "Writing past array bounds (off-by-one) or forgetting free() (memory leak). Fix: Compile with warnings enabled: gcc -Wall -Wextra -Werror main.c."
            ],
            "bestPractices": [
              "Compile with warnings enabled: gcc -Wall -Wextra -Werror main.c."
            ],
            "recap": "C gives direct control over memory addresses and CPU execution.",
            "practice": "Write a C loop summing an array of 4 integers.",
            "solution": "int a[4]={2,4,6,8}, sum=0; for(int i=0;i<4;i++) sum+=a[i]; printf(\"%d\", sum);"
          }
        ],
        "practicalTask": {
          "title": "Pointers & Addresses (& and *) Mini-Task",
          "goal": "Practice Pointers & Addresses (& and *) in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Pointers, Arrays & Dynamic Memory behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main(void) {\n    int x = 5, y = 9;\n    swap(&x, &y);\n    printf(\"x=%d, y=%d\\n\", x, y);\n    return 0;\n}",
          "expected": "x=9, y=5"
        },
        "quiz": [
          {
            "q": "In C Programming (Pointers & Addresses (& and *)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Compile with warnings enabled: gcc -Wall -Wextra -Werror main.c.",
              "Writing past array bounds (off-by-one) or forgetting free() (memory leak).",
              "Skip testing edge cases and assume defaults handle Pointers & Addresses (& and *)",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Compile with warnings enabled: gcc -Wall -Wextra -Werror main.c."
          }
        ]
      },
      {
        "title": "11. Pointer Arithmetic & Function Pointers",
        "summary": "Traverse arrays via pointers and pass callbacks like qsort.",
        "lessons": [
          {
            "title": "Pointer Arithmetic & Function Pointers",
            "overview": "Traverse arrays via pointers and pass callbacks like qsort.",
            "why": "Pointer Arithmetic & Function Pointers is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Adding 1 to int* advances by sizeof(int) bytes automatically.",
            "steps": [
              "Start with the core goal: Traverse arrays via pointers and pass callbacks like qsort.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`10 30`).",
              "Avoid common pitfalls (Dereferencing uninitialized or out-of-bounds pointers), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Pointer Arithmetic & Function Pointers — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint main(void) {\n  int a[3] = {10, 20, 30};\n  int *p = a;\n  printf(\"%d %d\\n\", *p, *(p + 2));\n  return 0;\n}",
                "output": "10 30",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`int a[3] = {10, 20, 30};`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`int *p = a;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`printf(\"%d %d\\n\", *p, *(p + 2));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: Adding 1 to int* advances by sizeof(int) bytes automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Pointer Arithmetic & Function Pointers in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Dereferencing uninitialized or out-of-bounds pointers. Fix: Initialize every pointer to a valid address or NULL."
            ],
            "bestPractices": [
              "Initialize every pointer to a valid address or NULL."
            ],
            "recap": "Pointer Arithmetic & Function Pointers lets you traverse arrays via pointers and pass callbacks like qsort in C Programming. Key rule to remember: Initialize every pointer to a valid address or NULL.",
            "practice": "Print second element via pointer p.",
            "solution": "printf(\"%d\", *(p + 1));"
          }
        ],
        "practicalTask": {
          "title": "Pointer Arithmetic & Function Pointers Practice",
          "goal": "Experiment with Pointer Arithmetic & Function Pointers in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Pointer Arithmetic & Function Pointers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint main(void) {\n  int a[3] = {10, 20, 30};\n  int *p = a;\n  printf(\"%d %d\\n\", *p, *(p + 2));\n  return 0;\n}",
          "expected": "10 30"
        },
        "quiz": [
          {
            "q": "In C Programming (Pointer Arithmetic & Function Pointers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Initialize every pointer to a valid address or NULL.",
              "Dereferencing uninitialized or out-of-bounds pointers.",
              "Skip testing edge cases and assume defaults handle Pointer Arithmetic & Function Pointers",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Initialize every pointer to a valid address or NULL."
          }
        ]
      },
      {
        "title": "12. Dynamic Memory (malloc, calloc, free)",
        "summary": "Allocate runtime-sized buffers on the heap and free them once.",
        "lessons": [
          {
            "title": "Dynamic Memory (malloc, calloc, free)",
            "overview": "Allocate runtime-sized buffers on the heap and free them once.",
            "why": "Dynamic Memory (malloc, calloc, free) is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: calloc zeroes memory automatically unlike malloc.",
            "steps": [
              "Start with the core goal: Allocate runtime-sized buffers on the heap and free them once.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`7`).",
              "Avoid common pitfalls (Using memory after free() or forgetting free() (leak)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Dynamic Memory (malloc, calloc, free) — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n  int *p = calloc(3, sizeof(int));\n  if (!p) return 1;\n  p[0] = 7; printf(\"%d\\n\", p[0]);\n  free(p); p = NULL;\n  return 0;\n}",
                "output": "7",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (Comment): include <stdlib.h>",
                  "Line 3 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`int *p = calloc(3, sizeof(int));`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`if (!p) return 1;`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 6 (`p[0] = 7; printf(\"%d\\n\", p[0]);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: calloc zeroes memory automatically unlike malloc."
                ]
              }
            ],
            "useCases": [
              "Applying Dynamic Memory (malloc, calloc, free) in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using memory after free() or forgetting free() (leak). Fix: Check NULL return and set ptr = NULL after free(ptr)."
            ],
            "bestPractices": [
              "Check NULL return and set ptr = NULL after free(ptr)."
            ],
            "recap": "Dynamic Memory (malloc, calloc, free) lets you allocate runtime-sized buffers on the heap and free them once in C Programming. Key rule to remember: Check NULL return and set ptr = NULL after free(ptr).",
            "practice": "Difference between malloc and calloc?",
            "solution": "calloc zero-initializes allocated bytes; malloc leaves them uninitialized."
          }
        ],
        "practicalTask": {
          "title": "Dynamic Memory (malloc, calloc, free) Practice",
          "goal": "Experiment with Dynamic Memory (malloc, calloc, free) in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Dynamic Memory (malloc, calloc, free) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n  int *p = calloc(3, sizeof(int));\n  if (!p) return 1;\n  p[0] = 7; printf(\"%d\\n\", p[0]);\n  free(p); p = NULL;\n  return 0;\n}",
          "expected": "7"
        },
        "quiz": [
          {
            "q": "In C Programming (Dynamic Memory (malloc, calloc, free)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check NULL return and set ptr = NULL after free(ptr).",
              "Using memory after free() or forgetting free() (leak).",
              "Skip testing edge cases and assume defaults handle Dynamic Memory (malloc, calloc, free)",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check NULL return and set ptr = NULL after free(ptr)."
          }
        ]
      },
      {
        "title": "13. Structs, Unions & Enums",
        "summary": "Group mixed fields into custom types with typedef struct.",
        "lessons": [
          {
            "title": "Structs, Unions & Enums",
            "overview": "Group mixed fields into custom types with typedef struct.",
            "why": "Structs, Unions & Enums is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Use '.' on struct values and '->' on struct pointers.",
            "steps": [
              "Start with the core goal: Group mixed fields into custom types with typedef struct.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha: 94`).",
              "Avoid common pitfalls (Passing huge structs by value repeatedly instead of const Student *s), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "Structs, Unions & Enums — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\ntypedef struct { char name[20]; int score; } Student;\nint main(void) {\n  Student s = {\"Asha\", 94};\n  printf(\"%s: %d\\n\", s.name, s.score);\n  return 0;\n}",
                "output": "Asha: 94",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`typedef struct { char name[20]; int score; } Student;`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`Student s = {\"Asha\", 94};`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`printf(\"%s: %d\\n\", s.name, s.score);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: Use '.' on struct values and '->' on struct pointers."
                ]
              }
            ],
            "useCases": [
              "Applying Structs, Unions & Enums in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Passing huge structs by value repeatedly instead of const Student *s."
            ],
            "bestPractices": [
              "Pass read-only struct pointers as const Student *."
            ],
            "recap": "Structs, Unions & Enums lets you group mixed fields into custom types with typedef struct in C Programming. Key rule to remember: Pass read-only struct pointers as const Student *.",
            "practice": "Access score from Student *ptr.",
            "solution": "ptr->score"
          }
        ],
        "practicalTask": {
          "title": "Structs, Unions & Enums Practice",
          "goal": "Experiment with Structs, Unions & Enums in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Structs, Unions & Enums behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\ntypedef struct { char name[20]; int score; } Student;\nint main(void) {\n  Student s = {\"Asha\", 94};\n  printf(\"%s: %d\\n\", s.name, s.score);\n  return 0;\n}",
          "expected": "Asha: 94"
        },
        "quiz": [
          {
            "q": "In C Programming (Structs, Unions & Enums), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pass read-only struct pointers as const Student *.",
              "Passing huge structs by value repeatedly instead of const Student *s.",
              "Skip testing edge cases and assume defaults handle Structs, Unions & Enums",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pass read-only struct pointers as const Student *."
          }
        ]
      },
      {
        "title": "14. File I/O (fopen, fprintf, fgets, fclose)",
        "summary": "Read and write text/binary files reliably.",
        "lessons": [
          {
            "title": "File I/O (fopen, fprintf, fgets, fclose)",
            "overview": "Read and write text/binary files reliably.",
            "why": "File I/O (fopen, fprintf, fgets, fclose) is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always check f != NULL before reading/writing.",
            "steps": [
              "Start with the core goal: Read and write text/binary files reliably.",
              "Study the standard syntax pattern (`#include <stdio.h>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Writes 'Saved!' to demo.txt cleanly.`).",
              "Avoid common pitfalls (Ignoring fopen() returning NULL when file/permissions fail), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <stdio.h>",
            "examples": [
              {
                "title": "File I/O (fopen, fprintf, fgets, fclose) — Simple Example",
                "lang": "C Programming",
                "code": "#include <stdio.h>\nint main(void) {\n  FILE *f = fopen(\"demo.txt\", \"w\");\n  if (f) { fprintf(f, \"Saved!\\n\"); fclose(f); }\n  return 0;\n}",
                "output": "Writes 'Saved!' to demo.txt cleanly.",
                "lineByLine": [
                  "Line 1 (Comment): include <stdio.h>",
                  "Line 2 (`int main(void) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`FILE *f = fopen(\"demo.txt\", \"w\");`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`if (f) { fprintf(f, \"Saved!\\n\"); fclose(f); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Line 6 (`}`): Executes a core C Programming step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Always check f != NULL before reading/writing."
                ]
              }
            ],
            "useCases": [
              "Applying File I/O (fopen, fprintf, fgets, fclose) in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Ignoring fopen() returning NULL when file/permissions fail. Fix: Always pair fopen() with fclose()."
            ],
            "bestPractices": [
              "Always pair fopen() with fclose()."
            ],
            "recap": "File I/O (fopen, fprintf, fgets, fclose) lets you read and write text/binary files reliably in C Programming. Key rule to remember: Always pair fopen() with fclose().",
            "practice": "Mode string for appending text to an existing file?",
            "solution": "\"a\""
          }
        ],
        "practicalTask": {
          "title": "File I/O (fopen, fprintf, fgets, fclose) Practice",
          "goal": "Experiment with File I/O (fopen, fprintf, fgets, fclose) in C Programming.",
          "steps": [
            "Read the lesson overview and trace how File I/O (fopen, fprintf, fgets, fclose) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <stdio.h>\nint main(void) {\n  FILE *f = fopen(\"demo.txt\", \"w\");\n  if (f) { fprintf(f, \"Saved!\\n\"); fclose(f); }\n  return 0;\n}",
          "expected": "Writes 'Saved!' to demo.txt cleanly."
        },
        "quiz": [
          {
            "q": "In C Programming (File I/O (fopen, fprintf, fgets, fclose)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always pair fopen() with fclose().",
              "Ignoring fopen() returning NULL when file/permissions fail.",
              "Skip testing edge cases and assume defaults handle File I/O (fopen, fprintf, fgets, fclose)",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always pair fopen() with fclose()."
          }
        ]
      },
      {
        "title": "15. Preprocessor, Macros & Debugging (ASan/GDB)",
        "summary": "Avoid macro pitfalls and catch bugs with AddressSanitizer.",
        "lessons": [
          {
            "title": "Preprocessor, Macros & Debugging (ASan/GDB)",
            "overview": "Avoid macro pitfalls and catch bugs with AddressSanitizer.",
            "why": "Preprocessor, Macros & Debugging (ASan/GDB) is an essential building block in C Programming. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Wrapping macro args in ((x)) avoids SQ(2+3) expanding to 2+3*2+3 = 11!",
            "steps": [
              "Start with the core goal: Avoid macro pitfalls and catch bugs with AddressSanitizer.",
              "Study the standard syntax pattern (`// Compile with: gcc -g -fsanitize=address,undefined main.c`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`25`).",
              "Avoid common pitfalls (Omitting parentheses in function-like #define macros), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Compile with: gcc -g -fsanitize=address,undefined main.c",
            "examples": [
              {
                "title": "Preprocessor, Macros & Debugging (ASan/GDB) — Simple Example",
                "lang": "C Programming",
                "code": "// Compile with: gcc -g -fsanitize=address,undefined main.c\n#include <stdio.h>\n#define SQ(x) ((x) * (x))\nint main(void) { printf(\"%d\\n\", SQ(2+3)); return 0; }",
                "output": "25",
                "lineByLine": [
                  "Line 1 (Comment): Compile with: gcc -g -fsanitize=address,undefined main.c",
                  "Line 2 (Comment): include <stdio.h>",
                  "Line 3 (Comment): define SQ(x) ((x) * (x))",
                  "Line 4 (`int main(void) { printf(\"%d\\n\", SQ(2+3)); return 0; }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Wrapping macro args in ((x)) avoids SQ(2+3) expanding to 2+3*2+3 = 11!"
                ]
              }
            ],
            "useCases": [
              "Applying Preprocessor, Macros & Debugging (ASan/GDB) in day-to-day C Programming development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Omitting parentheses in function-like #define macros. Fix: Prefer static inline functions over complex #define macros and test with -fsanitize=address."
            ],
            "bestPractices": [
              "Prefer static inline functions over complex #define macros and test with -fsanitize=address."
            ],
            "recap": "Preprocessor, Macros & Debugging (ASan/GDB) lets you avoid macro pitfalls and catch bugs with addresssanitizer in C Programming. Key rule to remember: Prefer static inline functions over complex #define macros and test with -fsanitize=address.",
            "practice": "Sanitizer flag catching out-of-bounds and use-after-free bugs?",
            "solution": "-fsanitize=address"
          }
        ],
        "practicalTask": {
          "title": "Preprocessor, Macros & Debugging (ASan/GDB) Practice",
          "goal": "Experiment with Preprocessor, Macros & Debugging (ASan/GDB) in C Programming.",
          "steps": [
            "Read the lesson overview and trace how Preprocessor, Macros & Debugging (ASan/GDB) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Compile with: gcc -g -fsanitize=address,undefined main.c\n#include <stdio.h>\n#define SQ(x) ((x) * (x))\nint main(void) { printf(\"%d\\n\", SQ(2+3)); return 0; }",
          "expected": "25"
        },
        "quiz": [
          {
            "q": "In C Programming (Preprocessor, Macros & Debugging (ASan/GDB)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer static inline functions over complex #define macros and test with -fsanitize=address.",
              "Omitting parentheses in function-like #define macros.",
              "Skip testing edge cases and assume defaults handle Preprocessor, Macros & Debugging (ASan/GDB)",
              "Copy code blindly without checking C Programming output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer static inline functions over complex #define macros and test with -fsanitize=address."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Student Marks Record Manager in C",
        "difficulty": "Intermediate",
        "description": "Build a C program using struct arrays and file I/O (fopen/fprintf) to store and average student grades.",
        "skills": [
          "Structs",
          "Pointers",
          "File I/O",
          "Strings"
        ],
        "requirements": [
          "Read/write records safely using fgets and snprintf.",
          "Calculate class average and topper."
        ],
        "setup": "gcc -Wall -Wextra main.c -o records",
        "plan": [
          "Define struct Student.",
          "Write add/list functions.",
          "Persist to students.txt."
        ],
        "starterCode": "typedef struct { char name[50]; int marks; } Student;",
        "explanation": "Using fgets instead of unsafe gets() prevents stack buffer overflows.",
        "expectedResult": "Fast native binary managing student scores.",
        "extensions": [
          "Sort records using qsort()."
        ]
      }
    ]
  },
  "cpp": {
    "id": "cpp",
    "title": "C++",
    "category": "Programming Languages",
    "difficulty": "Intermediate",
    "intro": "C++ powers game engines (Unreal), browsers, high-frequency trading, and competitive programming—combining zero-overhead abstraction with the STL.",
    "prerequisites": [
      "Basic programming logic (helpful: C fundamentals)"
    ],
    "outcomes": [
      "Use STL containers (std::vector, std::unordered_map) and algorithms",
      "Write clean OOP & RAII resource management with smart pointers",
      "Solve algorithmic problems efficiently"
    ],
    "modules": [
      {
        "title": "1. Modern C++ Setup & Hello World",
        "summary": "Compile C++20 programs cleanly with std::cout.",
        "lessons": [
          {
            "title": "Modern C++ Setup & Hello World",
            "overview": "Compile C++20 programs cleanly with std::cout.",
            "why": "Modern C++ Setup & Hello World is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: C++ combines high-level abstractions with bare-metal speed.",
            "steps": [
              "Start with the core goal: Compile C++20 programs cleanly with std::cout.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, C++20!`).",
              "Avoid common pitfalls (Using 'using namespace std;' in header files (pollutes global scope)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Modern C++ Setup & Hello World — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\nint main() {\n  std::cout << \"Hello, C++20!\\n\";\n  return 0;\n}",
                "output": "Hello, C++20!",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (`int main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`std::cout << \"Hello, C++20!\\n\";`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`return 0;`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`}`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: C++ combines high-level abstractions with bare-metal speed."
                ]
              }
            ],
            "useCases": [
              "Applying Modern C++ Setup & Hello World in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using 'using namespace std;' in header files (pollutes global scope). Fix: Compile with -std=c++20 -Wall -Wextra."
            ],
            "bestPractices": [
              "Compile with -std=c++20 -Wall -Wextra."
            ],
            "recap": "Modern C++ Setup & Hello World lets you compile c++20 programs cleanly with std::cout in C++. Key rule to remember: Compile with -std=c++20 -Wall -Wextra.",
            "practice": "Print integer x followed by newline.",
            "solution": "std::cout << x << '\\n';"
          }
        ],
        "practicalTask": {
          "title": "Modern C++ Setup & Hello World Practice",
          "goal": "Experiment with Modern C++ Setup & Hello World in C++.",
          "steps": [
            "Read the lesson overview and trace how Modern C++ Setup & Hello World behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\nint main() {\n  std::cout << \"Hello, C++20!\\n\";\n  return 0;\n}",
          "expected": "Hello, C++20!"
        },
        "quiz": [
          {
            "q": "In C++ (Modern C++ Setup & Hello World), which practice should you follow to avoid common mistakes?",
            "options": [
              "Compile with -std=c++20 -Wall -Wextra.",
              "Using 'using namespace std;' in header files (pollutes global scope).",
              "Skip testing edge cases and assume defaults handle Modern C++ Setup & Hello World",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Compile with -std=c++20 -Wall -Wextra."
          }
        ]
      },
      {
        "title": "2. Variables, auto & References",
        "summary": "Use type inference (auto) and non-null aliases (T&).",
        "lessons": [
          {
            "title": "Variables, auto & References",
            "overview": "Use type inference (auto) and non-null aliases (T&).",
            "why": "Variables, auto & References is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: References are safer than pointers when an alias can never be null.",
            "steps": [
              "Start with the core goal: Use type inference (auto) and non-null aliases (T&).",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`15`).",
              "Avoid common pitfalls (Confusing value copy (auto x) with reference (auto& x) when modifying elements), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Variables, auto & References — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\nint main() {\n  int x = 10;\n  int& ref = x;\n  ref += 5;\n  std::cout << x << '\\n';\n}",
                "output": "15",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (`int main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`int x = 10;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`int& ref = x;`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`ref += 5;`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`std::cout << x << '\\n';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: References are safer than pointers when an alias can never be null."
                ]
              }
            ],
            "useCases": [
              "Applying Variables, auto & References in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Confusing value copy (auto x) with reference (auto& x) when modifying elements. Fix: Use const auto& when reading objects without copying."
            ],
            "bestPractices": [
              "Use const auto& when reading objects without copying."
            ],
            "recap": "Variables, auto & References lets you use type inference (auto) and non-null aliases (t&) in C++. Key rule to remember: Use const auto& when reading objects without copying.",
            "practice": "Declare a read-only reference to string s.",
            "solution": "const std::string& r = s;"
          }
        ],
        "practicalTask": {
          "title": "Variables, auto & References Practice",
          "goal": "Experiment with Variables, auto & References in C++.",
          "steps": [
            "Read the lesson overview and trace how Variables, auto & References behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\nint main() {\n  int x = 10;\n  int& ref = x;\n  ref += 5;\n  std::cout << x << '\\n';\n}",
          "expected": "15"
        },
        "quiz": [
          {
            "q": "In C++ (Variables, auto & References), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use const auto& when reading objects without copying.",
              "Confusing value copy (auto x) with reference (auto& x) when modifying elements.",
              "Skip testing edge cases and assume defaults handle Variables, auto & References",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use const auto& when reading objects without copying."
          }
        ]
      },
      {
        "title": "3. std::string & std::string_view",
        "summary": "Work with safe dynamic strings and zero-copy views.",
        "lessons": [
          {
            "title": "std::string & std::string_view",
            "overview": "Work with safe dynamic strings and zero-copy views.",
            "why": "std::string & std::string_view is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: std::string_view passes string slices with zero heap allocation.",
            "steps": [
              "Start with the core goal: Work with safe dynamic strings and zero-copy views.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Tech len=9`).",
              "Avoid common pitfalls (Returning a string_view pointing to a destroyed local temporary string), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "std::string & std::string_view — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\n#include <string>\nint main() {\n  std::string s = \"Techspace\";\n  std::cout << s.substr(0, 4) << \" len=\" << s.size() << '\\n';\n}",
                "output": "Tech len=9",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (Comment): include <string>",
                  "Line 3 (`int main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`std::string s = \"Techspace\";`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`std::cout << s.substr(0, 4) << \" len=\" << s.size() << '\\n';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`}`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: std::string_view passes string slices with zero heap allocation."
                ]
              }
            ],
            "useCases": [
              "Applying std::string & std::string_view in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Returning a string_view pointing to a destroyed local temporary string. Fix: Use std::string_view for read-only function parameters."
            ],
            "bestPractices": [
              "Use std::string_view for read-only function parameters."
            ],
            "recap": "std::string & std::string_view lets you work with safe dynamic strings and zero-copy views in C++. Key rule to remember: Use std::string_view for read-only function parameters.",
            "practice": "Append \" C++\" to std::string s.",
            "solution": "s += \" C++\";"
          }
        ],
        "practicalTask": {
          "title": "std::string & std::string_view Practice",
          "goal": "Experiment with std::string & std::string_view in C++.",
          "steps": [
            "Read the lesson overview and trace how std::string & std::string_view behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\n#include <string>\nint main() {\n  std::string s = \"Techspace\";\n  std::cout << s.substr(0, 4) << \" len=\" << s.size() << '\\n';\n}",
          "expected": "Tech len=9"
        },
        "quiz": [
          {
            "q": "In C++ (std::string & std::string_view), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use std::string_view for read-only function parameters.",
              "Returning a string_view pointing to a destroyed local temporary string.",
              "Skip testing edge cases and assume defaults handle std::string & std::string_view",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use std::string_view for read-only function parameters."
          }
        ]
      },
      {
        "title": "4. Control Flow & Range-Based for",
        "summary": "Use structured bindings and range-based for loops cleanly.",
        "lessons": [
          {
            "title": "Control Flow & Range-Based for",
            "overview": "Use structured bindings and range-based for loops cleanly.",
            "why": "Control Flow & Range-Based for is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Range-for avoids manual iterator/index errors.",
            "steps": [
              "Start with the core goal: Use structured bindings and range-based for loops cleanly.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`2 4 6`).",
              "Avoid common pitfalls (Modifying container size while iterating with range-for), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Control Flow & Range-Based for — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\nint main() {\n  for (int x : {2, 4, 6}) std::cout << x << ' ';\n}",
                "output": "2 4 6",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (`int main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`for (int x : {2, 4, 6}) std::cout << x << ' ';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`}`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Range-for avoids manual iterator/index errors."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow & Range-Based for in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Modifying container size while iterating with range-for. Fix: Use init-statements inside if (auto it = m.find(k); it != m.end())."
            ],
            "bestPractices": [
              "Use init-statements inside if (auto it = m.find(k); it != m.end())."
            ],
            "recap": "Control Flow & Range-Based for lets you use structured bindings and range-based for loops cleanly in C++. Key rule to remember: Use init-statements inside if (auto it = m.find(k); it != m.end()).",
            "practice": "Iterate over vector<int> v without copying.",
            "solution": "for (const int& x : v)"
          }
        ],
        "practicalTask": {
          "title": "Control Flow & Range-Based for Practice",
          "goal": "Experiment with Control Flow & Range-Based for in C++.",
          "steps": [
            "Read the lesson overview and trace how Control Flow & Range-Based for behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\nint main() {\n  for (int x : {2, 4, 6}) std::cout << x << ' ';\n}",
          "expected": "2 4 6"
        },
        "quiz": [
          {
            "q": "In C++ (Control Flow & Range-Based for), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use init-statements inside if (auto it = m.find(k); it != m.end()).",
              "Modifying container size while iterating with range-for.",
              "Skip testing edge cases and assume defaults handle Control Flow & Range-Based for",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use init-statements inside if (auto it = m.find(k); it != m.end())."
          }
        ]
      },
      {
        "title": "5. Functions, Overloading & Lambdas",
        "summary": "Write concise inline lambdas and pass parameters efficiently.",
        "lessons": [
          {
            "title": "Functions, Overloading & Lambdas",
            "overview": "Write concise inline lambdas and pass parameters efficiently.",
            "why": "Functions, Overloading & Lambdas is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Lambdas power STL algorithms like std::sort and std::count_if.",
            "steps": [
              "Start with the core goal: Write concise inline lambdas and pass parameters efficiently.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`49`).",
              "Avoid common pitfalls (Capturing dangling local references ([&]) in lambdas stored past function return), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Functions, Overloading & Lambdas — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\nint main() {\n  auto sq = [](int n) { return n * n; };\n  std::cout << sq(7) << '\\n';\n}",
                "output": "49",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (`int main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`auto sq = [](int n) { return n * n; };`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`std::cout << sq(7) << '\\n';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Lambdas power STL algorithms like std::sort and std::count_if."
                ]
              }
            ],
            "useCases": [
              "Applying Functions, Overloading & Lambdas in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Capturing dangling local references ([&]) in lambdas stored past function return. Fix: Capture by value ([=]) when lambdas outlive local scope."
            ],
            "bestPractices": [
              "Capture by value ([=]) when lambdas outlive local scope."
            ],
            "recap": "Functions, Overloading & Lambdas lets you write concise inline lambdas and pass parameters efficiently in C++. Key rule to remember: Capture by value ([=]) when lambdas outlive local scope.",
            "practice": "Lambda capturing local variable k by value.",
            "solution": "[k](int x) { return x + k; }"
          }
        ],
        "practicalTask": {
          "title": "Functions, Overloading & Lambdas Practice",
          "goal": "Experiment with Functions, Overloading & Lambdas in C++.",
          "steps": [
            "Read the lesson overview and trace how Functions, Overloading & Lambdas behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\nint main() {\n  auto sq = [](int n) { return n * n; };\n  std::cout << sq(7) << '\\n';\n}",
          "expected": "49"
        },
        "quiz": [
          {
            "q": "In C++ (Functions, Overloading & Lambdas), which practice should you follow to avoid common mistakes?",
            "options": [
              "Capture by value ([=]) when lambdas outlive local scope.",
              "Capturing dangling local references ([&]) in lambdas stored past function return.",
              "Skip testing edge cases and assume defaults handle Functions, Overloading & Lambdas",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Capture by value ([=]) when lambdas outlive local scope."
          }
        ]
      },
      {
        "title": "6. STL Containers (vector & array)",
        "summary": "Master std::vector, std::array, and capacity vs size.",
        "lessons": [
          {
            "title": "std::vector, References & Range-Based Loops",
            "overview": "std::vector is a dynamic contiguous array; passing by const reference (const auto&) avoids expensive copies.",
            "why": "Modern C++ achieves C-level speed while preventing manual malloc/free mistakes via RAII.",
            "steps": [
              "Include <vector>, <iostream>, <algorithm>.",
              "Prefer std::vector over raw C arrays.",
              "Pass large objects as const T&."
            ],
            "syntax": "std::vector<int> v = {3, 1, 4};\nstd::sort(v.begin(), v.end());",
            "examples": [
              {
                "title": "Sorting & Filtering with STL",
                "lang": "C++20",
                "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> nums = {42, 7, 19, 3};\n    std::sort(nums.begin(), nums.end());\n    for (int n : nums) {\n        std::cout << n << \" \";\n    }\n    return 0;\n}",
                "output": "3 7 19 42",
                "lineByLine": [
                  "std::sort runs in O(n log n).",
                  "Range-based for loop iterates safely over every element."
                ]
              }
            ],
            "useCases": [
              "Unreal Engine games",
              "Competitive programming",
              "High-performance ML runtimes"
            ],
            "commonErrors": [
              "Returning a reference to a local stack variable that dies when the function exits. Fix: Use std::unique_ptr instead of raw new/delete."
            ],
            "bestPractices": [
              "Use std::unique_ptr instead of raw new/delete."
            ],
            "recap": "STL containers and RAII keep modern C++ both fast and memory-safe.",
            "practice": "Write a C++ function returning the sum of a const std::vector<int>&.",
            "solution": "int sumVec(const std::vector<int>& v){ int s=0; for(int x:v) s+=x; return s; }"
          }
        ],
        "practicalTask": {
          "title": "STL Containers (vector & array) Mini-Task",
          "goal": "Practice STL Containers (vector & array) in C++.",
          "steps": [
            "Read the lesson overview and trace how std::vector, References & Range-Based Loops behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> nums = {42, 7, 19, 3};\n    std::sort(nums.begin(), nums.end());\n    for (int n : nums) {\n        std::cout << n << \" \";\n    }\n    return 0;\n}",
          "expected": "3 7 19 42"
        },
        "quiz": [
          {
            "q": "In C++ (STL Containers (vector & array)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use std::unique_ptr instead of raw new/delete.",
              "Returning a reference to a local stack variable that dies when the function exits.",
              "Skip testing edge cases and assume defaults handle STL Containers (vector & array)",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use std::unique_ptr instead of raw new/delete."
          }
        ]
      },
      {
        "title": "7. Maps & Sets (map, unordered_map, set)",
        "summary": "Look up keys in O(1) average or O(log n) sorted order.",
        "lessons": [
          {
            "title": "Maps & Sets (map, unordered_map, set)",
            "overview": "Look up keys in O(1) average or O(log n) sorted order.",
            "why": "Maps & Sets (map, unordered_map, set) is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: unordered_map hashes keys in O(1) average; map keeps keys sorted.",
            "steps": [
              "Start with the core goal: Look up keys in O(1) average or O(log n) sorted order.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1`).",
              "Avoid common pitfalls (Using m[key] just to check existence (inserts a 0 default entry!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Maps & Sets (map, unordered_map, set) — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\n#include <unordered_map>\nint main() {\n  std::unordered_map<std::string, int> counts;\n  counts[\"cpp\"]++;\n  std::cout << counts[\"cpp\"] << '\\n';\n}",
                "output": "1",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (Comment): include <unordered_map>",
                  "Line 3 (`int main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`std::unordered_map<std::string, int> counts;`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`counts[\"cpp\"]++;`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`std::cout << counts[\"cpp\"] << '\\n';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: unordered_map hashes keys in O(1) average; map keeps keys sorted."
                ]
              }
            ],
            "useCases": [
              "Applying Maps & Sets (map, unordered_map, set) in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using m[key] just to check existence (inserts a 0 default entry!). Fix: Use m.contains(key) (C++20) or m.find(key) != m.end() for read-only checks."
            ],
            "bestPractices": [
              "Use m.contains(key) (C++20) or m.find(key) != m.end() for read-only checks."
            ],
            "recap": "Maps & Sets (map, unordered_map, set) lets you look up keys in o(1) average or o(log n) sorted order in C++. Key rule to remember: Use m.contains(key) (C++20) or m.find(key) != m.end() for read-only checks.",
            "practice": "Check if key 'go' exists in map m (C++20).",
            "solution": "m.contains(\"go\")"
          }
        ],
        "practicalTask": {
          "title": "Maps & Sets (map, unordered_map, set) Practice",
          "goal": "Experiment with Maps & Sets (map, unordered_map, set) in C++.",
          "steps": [
            "Read the lesson overview and trace how Maps & Sets (map, unordered_map, set) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\n#include <unordered_map>\nint main() {\n  std::unordered_map<std::string, int> counts;\n  counts[\"cpp\"]++;\n  std::cout << counts[\"cpp\"] << '\\n';\n}",
          "expected": "1"
        },
        "quiz": [
          {
            "q": "In C++ (Maps & Sets (map, unordered_map, set)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use m.contains(key) (C++20) or m.find(key) != m.end() for read-only checks.",
              "Using m[key] just to check existence (inserts a 0 default entry!).",
              "Skip testing edge cases and assume defaults handle Maps & Sets (map, unordered_map, set)",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use m.contains(key) (C++20) or m.find(key) != m.end() for read-only checks."
          }
        ]
      },
      {
        "title": "8. STL Algorithms (<algorithm> & <numeric>)",
        "summary": "Use std::sort, find, accumulate, and count_if instead of manual loops.",
        "lessons": [
          {
            "title": "STL Algorithms (<algorithm> & <numeric>)",
            "overview": "Use std::sort, find, accumulate, and count_if instead of manual loops.",
            "why": "STL Algorithms (<algorithm> & <numeric>) is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Standard algorithms are well-tested and express intent clearly.",
            "steps": [
              "Start with the core goal: Use std::sort, find, accumulate, and count_if instead of manual loops.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`10`).",
              "Avoid common pitfalls (Forgetting to include <numeric> for std::accumulate), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "STL Algorithms (<algorithm> & <numeric>) — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\n#include <vector>\n#include <numeric>\nint main() {\n  std::vector<int> v = {1, 2, 3, 4};\n  std::cout << std::accumulate(v.begin(), v.end(), 0) << '\\n';\n}",
                "output": "10",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (Comment): include <vector>",
                  "Line 3 (Comment): include <numeric>",
                  "Line 4 (`int main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`std::vector<int> v = {1, 2, 3, 4};`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`std::cout << std::accumulate(v.begin(), v.end(), 0) << '\\n';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Standard algorithms are well-tested and express intent clearly."
                ]
              }
            ],
            "useCases": [
              "Applying STL Algorithms (<algorithm> & <numeric>) in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting to include <numeric> for std::accumulate. Fix: Prefer std::ranges::sort(v) in C++20."
            ],
            "bestPractices": [
              "Prefer std::ranges::sort(v) in C++20."
            ],
            "recap": "STL Algorithms (<algorithm> & <numeric>) lets you use std::sort, find, accumulate, and count_if instead of manual loops in C++. Key rule to remember: Prefer std::ranges::sort(v) in C++20.",
            "practice": "Sort vector v in descending order.",
            "solution": "std::sort(v.rbegin(), v.rend());"
          }
        ],
        "practicalTask": {
          "title": "STL Algorithms (<algorithm> & <numeric>) Practice",
          "goal": "Experiment with STL Algorithms (<algorithm> & <numeric>) in C++.",
          "steps": [
            "Read the lesson overview and trace how STL Algorithms (<algorithm> & <numeric>) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\n#include <vector>\n#include <numeric>\nint main() {\n  std::vector<int> v = {1, 2, 3, 4};\n  std::cout << std::accumulate(v.begin(), v.end(), 0) << '\\n';\n}",
          "expected": "10"
        },
        "quiz": [
          {
            "q": "In C++ (STL Algorithms (<algorithm> & <numeric>)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer std::ranges::sort(v) in C++20.",
              "Forgetting to include <numeric> for std::accumulate.",
              "Skip testing edge cases and assume defaults handle STL Algorithms (<algorithm> & <numeric>)",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer std::ranges::sort(v) in C++20."
          }
        ]
      },
      {
        "title": "9. Classes, Constructors & Initializer Lists",
        "summary": "Encapsulate data and initialize members cleanly.",
        "lessons": [
          {
            "title": "Classes, Constructors & Initializer Lists",
            "overview": "Encapsulate data and initialize members cleanly.",
            "why": "Classes, Constructors & Initializer Lists is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Member initializer lists construct fields directly without default-init + assign.",
            "steps": [
              "Start with the core goal: Encapsulate data and initialize members cleanly.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`12`).",
              "Avoid common pitfalls (Omitting 'const' on getter methods like area()), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Classes, Constructors & Initializer Lists — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\nclass Rect {\n  int w_, h_;\npublic:\n  Rect(int w, int h) : w_(w), h_(h) {}\n  int area() const { return w_ * h_; }\n};\nint main() { std::cout << Rect(3, 4).area() << '\\n'; }",
                "output": "12",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (`class Rect {`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`int w_, h_;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`public:`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`Rect(int w, int h) : w_(w), h_(h) {}`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`int area() const { return w_ * h_; }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Member initializer lists construct fields directly without default-init + assign."
                ]
              }
            ],
            "useCases": [
              "Applying Classes, Constructors & Initializer Lists in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Omitting 'const' on getter methods like area(). Fix: Mark methods that don't mutate fields as const."
            ],
            "bestPractices": [
              "Mark methods that don't mutate fields as const."
            ],
            "recap": "Classes, Constructors & Initializer Lists lets you encapsulate data and initialize members cleanly in C++. Key rule to remember: Mark methods that don't mutate fields as const.",
            "practice": "Mark a 1-arg constructor explicit to avoid silent conversions.",
            "solution": "explicit MyClass(int n)"
          }
        ],
        "practicalTask": {
          "title": "Classes, Constructors & Initializer Lists Practice",
          "goal": "Experiment with Classes, Constructors & Initializer Lists in C++.",
          "steps": [
            "Read the lesson overview and trace how Classes, Constructors & Initializer Lists behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\nclass Rect {\n  int w_, h_;\npublic:\n  Rect(int w, int h) : w_(w), h_(h) {}\n  int area() const { return w_ * h_; }\n};\nint main() { std::cout << Rect(3, 4).area() << '\\n'; }",
          "expected": "12"
        },
        "quiz": [
          {
            "q": "In C++ (Classes, Constructors & Initializer Lists), which practice should you follow to avoid common mistakes?",
            "options": [
              "Mark methods that don't mutate fields as const.",
              "Omitting 'const' on getter methods like area().",
              "Skip testing edge cases and assume defaults handle Classes, Constructors & Initializer Lists",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Mark methods that don't mutate fields as const."
          }
        ]
      },
      {
        "title": "10. Polymorphism & Virtual Destructors",
        "summary": "Use virtual methods and override safely with base pointers.",
        "lessons": [
          {
            "title": "Polymorphism & Virtual Destructors",
            "overview": "Use virtual methods and override safely with base pointers.",
            "why": "Polymorphism & Virtual Destructors is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: A virtual destructor ensures deleting derived objects through Base* cleans up properly.",
            "steps": [
              "Start with the core goal: Use virtual methods and override safely with base pointers.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`3`).",
              "Avoid common pitfalls (Omitting virtual ~Base() in polymorphic base classes (undefined behavior!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Polymorphism & Virtual Destructors — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\nstruct Shape { virtual int sides() const = 0; virtual ~Shape() = default; };\nstruct Tri : Shape { int sides() const override { return 3; } };\nint main() { Tri t; std::cout << t.sides() << '\\n'; }",
                "output": "3",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (`struct Shape { virtual int sides() const = 0; virtual ~Shape() = default; };`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`struct Tri : Shape { int sides() const override { return 3; } };`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`int main() { Tri t; std::cout << t.sides() << '\\n'; }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: A virtual destructor ensures deleting derived objects through Base* cleans up properly."
                ]
              }
            ],
            "useCases": [
              "Applying Polymorphism & Virtual Destructors in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Omitting virtual ~Base() in polymorphic base classes (undefined behavior!). Fix: Always add override on overridden methods."
            ],
            "bestPractices": [
              "Always add override on overridden methods."
            ],
            "recap": "Polymorphism & Virtual Destructors lets you use virtual methods and override safely with base pointers in C++. Key rule to remember: Always add override on overridden methods.",
            "practice": "Keyword ensuring compile error if base virtual signature doesn't match?",
            "solution": "override"
          }
        ],
        "practicalTask": {
          "title": "Polymorphism & Virtual Destructors Practice",
          "goal": "Experiment with Polymorphism & Virtual Destructors in C++.",
          "steps": [
            "Read the lesson overview and trace how Polymorphism & Virtual Destructors behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\nstruct Shape { virtual int sides() const = 0; virtual ~Shape() = default; };\nstruct Tri : Shape { int sides() const override { return 3; } };\nint main() { Tri t; std::cout << t.sides() << '\\n'; }",
          "expected": "3"
        },
        "quiz": [
          {
            "q": "In C++ (Polymorphism & Virtual Destructors), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always add override on overridden methods.",
              "Omitting virtual ~Base() in polymorphic base classes (undefined behavior!).",
              "Skip testing edge cases and assume defaults handle Polymorphism & Virtual Destructors",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always add override on overridden methods."
          }
        ]
      },
      {
        "title": "11. RAII & Smart Pointers (unique_ptr / shared_ptr)",
        "summary": "Eliminate manual new/delete leaks automatically via RAII.",
        "lessons": [
          {
            "title": "RAII & Smart Pointers (unique_ptr / shared_ptr)",
            "overview": "Eliminate manual new/delete leaks automatically via RAII.",
            "why": "RAII & Smart Pointers (unique_ptr / shared_ptr) is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: unique_ptr frees heap memory automatically when leaving scope—even on exceptions!",
            "steps": [
              "Start with the core goal: Eliminate manual new/delete leaks automatically via RAII.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`42`).",
              "Avoid common pitfalls (Calling raw new/delete instead of std::make_unique / std::make_shared), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "RAII & Smart Pointers (unique_ptr / shared_ptr) — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\n#include <memory>\nint main() {\n  auto p = std::make_unique<int>(42);\n  std::cout << *p << '\\n';\n}",
                "output": "42",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (Comment): include <memory>",
                  "Line 3 (`int main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`auto p = std::make_unique<int>(42);`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`std::cout << *p << '\\n';`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`}`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: unique_ptr frees heap memory automatically when leaving scope—even on exceptions!"
                ]
              }
            ],
            "useCases": [
              "Applying RAII & Smart Pointers (unique_ptr / shared_ptr) in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Calling raw new/delete instead of std::make_unique / std::make_shared."
            ],
            "bestPractices": [
              "Default to stack values first, std::unique_ptr second, and shared_ptr only when ownership is truly shared."
            ],
            "recap": "RAII & Smart Pointers (unique_ptr / shared_ptr) lets you eliminate manual new/delete leaks automatically via raii in C++. Key rule to remember: Default to stack values first, std::unique_ptr second, and shared_ptr only when ownership is truly shared.",
            "practice": "Create a unique_ptr to a double(3.14).",
            "solution": "auto p = std::make_unique<double>(3.14);"
          }
        ],
        "practicalTask": {
          "title": "RAII & Smart Pointers (unique_ptr / shared_ptr) Practice",
          "goal": "Experiment with RAII & Smart Pointers (unique_ptr / shared_ptr) in C++.",
          "steps": [
            "Read the lesson overview and trace how RAII & Smart Pointers (unique_ptr / shared_ptr) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\n#include <memory>\nint main() {\n  auto p = std::make_unique<int>(42);\n  std::cout << *p << '\\n';\n}",
          "expected": "42"
        },
        "quiz": [
          {
            "q": "In C++ (RAII & Smart Pointers (unique_ptr / shared_ptr)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Default to stack values first, std::unique_ptr second, and shared_ptr only when ownership is truly shared.",
              "Calling raw new/delete instead of std::make_unique / std::make_shared.",
              "Skip testing edge cases and assume defaults handle RAII & Smart Pointers (unique_ptr / shared_ptr)",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Default to stack values first, std::unique_ptr second, and shared_ptr only when ownership is truly shared."
          }
        ]
      },
      {
        "title": "12. Move Semantics (std::move)",
        "summary": "Transfer ownership of large buffers without expensive deep copies.",
        "lessons": [
          {
            "title": "Move Semantics (std::move)",
            "overview": "Transfer ownership of large buffers without expensive deep copies.",
            "why": "Move Semantics (std::move) is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: std::move transfers internal heap pointers in O(1) instead of copying millions of bytes.",
            "steps": [
              "Start with the core goal: Transfer ownership of large buffers without expensive deep copies.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello`).",
              "Avoid common pitfalls (Reading from a moved-from object expecting its old value), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Move Semantics (std::move) — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\n#include <string>\n#include <utility>\nint main() {\n  std::string a = \"Hello\";\n  std::string b = std::move(a);\n  std::cout << b << '\\n';\n}",
                "output": "Hello",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (Comment): include <string>",
                  "Line 3 (Comment): include <utility>",
                  "Line 4 (`int main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`std::string a = \"Hello\";`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`std::string b = std::move(a);`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: std::move transfers internal heap pointers in O(1) instead of copying millions of bytes."
                ]
              }
            ],
            "useCases": [
              "Applying Move Semantics (std::move) in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Reading from a moved-from object expecting its old value. Fix: Implement noexcept move constructors on resource-managing classes."
            ],
            "bestPractices": [
              "Implement noexcept move constructors on resource-managing classes."
            ],
            "recap": "Move Semantics (std::move) lets you transfer ownership of large buffers without expensive deep copies in C++. Key rule to remember: Implement noexcept move constructors on resource-managing classes.",
            "practice": "Move vector v1 into v2.",
            "solution": "std::vector<int> v2 = std::move(v1);"
          }
        ],
        "practicalTask": {
          "title": "Move Semantics (std::move) Practice",
          "goal": "Experiment with Move Semantics (std::move) in C++.",
          "steps": [
            "Read the lesson overview and trace how Move Semantics (std::move) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\n#include <string>\n#include <utility>\nint main() {\n  std::string a = \"Hello\";\n  std::string b = std::move(a);\n  std::cout << b << '\\n';\n}",
          "expected": "Hello"
        },
        "quiz": [
          {
            "q": "In C++ (Move Semantics (std::move)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Implement noexcept move constructors on resource-managing classes.",
              "Reading from a moved-from object expecting its old value.",
              "Skip testing edge cases and assume defaults handle Move Semantics (std::move)",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Implement noexcept move constructors on resource-managing classes."
          }
        ]
      },
      {
        "title": "13. Templates & Concepts (C++20)",
        "summary": "Write generic type-safe functions constrained cleanly with concepts.",
        "lessons": [
          {
            "title": "Templates & Concepts (C++20)",
            "overview": "Write generic type-safe functions constrained cleanly with concepts.",
            "why": "Templates & Concepts (C++20) is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Templates generate specialized fast code per type at compile time.",
            "steps": [
              "Start with the core goal: Write generic type-safe functions constrained cleanly with concepts.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`8`).",
              "Avoid common pitfalls (Putting template definitions in .cpp instead of .h headers (linker error!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Templates & Concepts (C++20) — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\ntemplate<typename T>\nT maxVal(T a, T b) { return a > b ? a : b; }\nint main() { std::cout << maxVal(3, 8) << '\\n'; }",
                "output": "8",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (`template<typename T>`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`T maxVal(T a, T b) { return a > b ? a : b; }`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`int main() { std::cout << maxVal(3, 8) << '\\n'; }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Templates generate specialized fast code per type at compile time."
                ]
              }
            ],
            "useCases": [
              "Applying Templates & Concepts (C++20) in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Putting template definitions in .cpp instead of .h headers (linker error!)."
            ],
            "bestPractices": [
              "Keep template implementations in headers and constrain with C++20 concepts."
            ],
            "recap": "Templates & Concepts (C++20) lets you write generic type-safe functions constrained cleanly with concepts in C++. Key rule to remember: Keep template implementations in headers and constrain with C++20 concepts.",
            "practice": "Write a generic add<T>(a, b).",
            "solution": "template<typename T> T add(T a, T b) { return a + b; }"
          }
        ],
        "practicalTask": {
          "title": "Templates & Concepts (C++20) Practice",
          "goal": "Experiment with Templates & Concepts (C++20) in C++.",
          "steps": [
            "Read the lesson overview and trace how Templates & Concepts (C++20) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\ntemplate<typename T>\nT maxVal(T a, T b) { return a > b ? a : b; }\nint main() { std::cout << maxVal(3, 8) << '\\n'; }",
          "expected": "8"
        },
        "quiz": [
          {
            "q": "In C++ (Templates & Concepts (C++20)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep template implementations in headers and constrain with C++20 concepts.",
              "Putting template definitions in .cpp instead of .h headers (linker error!).",
              "Skip testing edge cases and assume defaults handle Templates & Concepts (C++20)",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep template implementations in headers and constrain with C++20 concepts."
          }
        ]
      },
      {
        "title": "14. Error Handling & std::optional",
        "summary": "Use std::optional for nullable returns and exceptions for unexpected errors.",
        "lessons": [
          {
            "title": "Error Handling & std::optional",
            "overview": "Use std::optional for nullable returns and exceptions for unexpected errors.",
            "why": "Error Handling & std::optional is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: std::optional avoids magic -1 or nullptr sentinel bugs.",
            "steps": [
              "Start with the core goal: Use std::optional for nullable returns and exceptions for unexpected errors.",
              "Study the standard syntax pattern (`#include <iostream>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`-1`).",
              "Avoid common pitfalls (Dereferencing empty optional with *opt without checking opt.has_value()), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#include <iostream>",
            "examples": [
              {
                "title": "Error Handling & std::optional — Simple Example",
                "lang": "C++",
                "code": "#include <iostream>\n#include <optional>\nstd::optional<int> findIdx(bool ok) { if (ok) return 2; return std::nullopt; }\nint main() { std::cout << findIdx(false).value_or(-1) << '\\n'; }",
                "output": "-1",
                "lineByLine": [
                  "Line 1 (Comment): include <iostream>",
                  "Line 2 (Comment): include <optional>",
                  "Line 3 (`std::optional<int> findIdx(bool ok) { if (ok) return 2; return std::nullopt; }`): Executes a core C++ step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`int main() { std::cout << findIdx(false).value_or(-1) << '\\n'; }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: std::optional avoids magic -1 or nullptr sentinel bugs."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling & std::optional in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Dereferencing empty optional with *opt without checking opt.has_value(). Fix: Use .value_or(default) cleanly."
            ],
            "bestPractices": [
              "Use .value_or(default) cleanly."
            ],
            "recap": "Error Handling & std::optional lets you use std::optional for nullable returns and exceptions for unexpected errors in C++. Key rule to remember: Use .value_or(default) cleanly.",
            "practice": "Return empty std::optional.",
            "solution": "return std::nullopt;"
          }
        ],
        "practicalTask": {
          "title": "Error Handling & std::optional Practice",
          "goal": "Experiment with Error Handling & std::optional in C++.",
          "steps": [
            "Read the lesson overview and trace how Error Handling & std::optional behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#include <iostream>\n#include <optional>\nstd::optional<int> findIdx(bool ok) { if (ok) return 2; return std::nullopt; }\nint main() { std::cout << findIdx(false).value_or(-1) << '\\n'; }",
          "expected": "-1"
        },
        "quiz": [
          {
            "q": "In C++ (Error Handling & std::optional), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use .value_or(default) cleanly.",
              "Dereferencing empty optional with *opt without checking opt.has_value().",
              "Skip testing edge cases and assume defaults handle Error Handling & std::optional",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use .value_or(default) cleanly."
          }
        ]
      },
      {
        "title": "15. CMake, Testing & Sanitizers",
        "summary": "Build multi-file C++ projects cleanly with CMake and Catch2/GoogleTest.",
        "lessons": [
          {
            "title": "CMake, Testing & Sanitizers",
            "overview": "Build multi-file C++ projects cleanly with CMake and Catch2/GoogleTest.",
            "why": "CMake, Testing & Sanitizers is an essential building block in C++. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: CMake works identically across Linux, macOS, and Windows.",
            "steps": [
              "Start with the core goal: Build multi-file C++ projects cleanly with CMake and Catch2/GoogleTest.",
              "Study the standard syntax pattern (`// CMakeLists.txt: add_executable(app main.cpp)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Build with cmake -B build && cmake --build build`).",
              "Avoid common pitfalls (Hardcoding compiler commands for 20 .cpp files manually), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// CMakeLists.txt: add_executable(app main.cpp)",
            "examples": [
              {
                "title": "CMake, Testing & Sanitizers — Simple Example",
                "lang": "C++",
                "code": "// CMakeLists.txt: add_executable(app main.cpp)\n#include <iostream>\nint main() { std::cout << \"Build with cmake -B build && cmake --build build\\n\"; }",
                "output": "Build with cmake -B build && cmake --build build",
                "lineByLine": [
                  "Line 1 (Comment): CMakeLists.txt: add_executable(app main.cpp)",
                  "Line 2 (Comment): include <iostream>",
                  "Line 3 (`int main() { std::cout << \"Build with cmake -B build && cmake --build build\\n\"; }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: CMake works identically across Linux, macOS, and Windows."
                ]
              }
            ],
            "useCases": [
              "Applying CMake, Testing & Sanitizers in day-to-day C++ development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Hardcoding compiler commands for 20 .cpp files manually. Fix: Compile tests with -fsanitize=address,undefined."
            ],
            "bestPractices": [
              "Compile tests with -fsanitize=address,undefined."
            ],
            "recap": "CMake, Testing & Sanitizers lets you build multi-file c++ projects cleanly with cmake and catch2/googletest in C++. Key rule to remember: Compile tests with -fsanitize=address,undefined.",
            "practice": "Command to configure CMake into folder 'build'?",
            "solution": "cmake -B build"
          }
        ],
        "practicalTask": {
          "title": "CMake, Testing & Sanitizers Practice",
          "goal": "Experiment with CMake, Testing & Sanitizers in C++.",
          "steps": [
            "Read the lesson overview and trace how CMake, Testing & Sanitizers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// CMakeLists.txt: add_executable(app main.cpp)\n#include <iostream>\nint main() { std::cout << \"Build with cmake -B build && cmake --build build\\n\"; }",
          "expected": "Build with cmake -B build && cmake --build build"
        },
        "quiz": [
          {
            "q": "In C++ (CMake, Testing & Sanitizers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Compile tests with -fsanitize=address,undefined.",
              "Hardcoding compiler commands for 20 .cpp files manually.",
              "Skip testing edge cases and assume defaults handle CMake, Testing & Sanitizers",
              "Copy code blindly without checking C++ output or types"
            ],
            "answer": 0,
            "explain": "Correct! Compile tests with -fsanitize=address,undefined."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "In-Memory Leaderboard Engine in C++",
        "difficulty": "Intermediate",
        "description": "Implement a player score leaderboard using std::vector, structs, and custom std::sort comparators.",
        "skills": [
          "C++ STL",
          "Comparators",
          "Const References"
        ],
        "requirements": [
          "Top-K query sorted descending by score.",
          "Tie-break alphabetically by name."
        ],
        "setup": "g++ -std=c++20 -O2 main.cpp -o board",
        "plan": [
          "Define Player struct.",
          "Sort with lambda comparator.",
          "Print top K ranks."
        ],
        "starterCode": "std::sort(p.begin(), p.end(), [](const auto& a, const auto& b){ return a.score > b.score; });",
        "explanation": "Custom lambdas let std::sort rank structs cleanly with zero runtime overhead.",
        "expectedResult": "Sub-millisecond ranking engine.",
        "extensions": [
          "Add O(log n) lookup with std::set."
        ]
      }
    ]
  },
  "csharp": {
    "id": "csharp",
    "title": "C#",
    "category": "Programming Languages",
    "difficulty": "Intermediate",
    "intro": "C# is Microsoft's modern, strongly typed language powering .NET web APIs (ASP.NET Core), desktop apps, cloud services, and Unity 2D/3D games.",
    "prerequisites": [
      "Basic programming logic"
    ],
    "outcomes": [
      "Write clean C# classes, properties, and async/await methods",
      "Query collections declaratively with LINQ",
      "Understand .NET project tooling"
    ],
    "modules": [
      {
        "title": "1. C# & .NET Setup",
        "summary": "Create and run cross-platform .NET 8/9 console & web apps.",
        "lessons": [
          {
            "title": "C# & .NET Setup",
            "overview": "Create and run cross-platform .NET 8/9 console & web apps.",
            "why": "C# & .NET Setup is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: dotnet CLI creates, builds, tests, and publishes cross-platform binaries.",
            "steps": [
              "Start with the core goal: Create and run cross-platform .NET 8/9 console & web apps.",
              "Study the standard syntax pattern (`Console.WriteLine(\"Hello, C#!\");`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, C#!`).",
              "Avoid common pitfalls (Forgetting semicolons or mismatched curly braces), then try the Practice Exercise below before moving on."
            ],
            "syntax": "Console.WriteLine(\"Hello, C#!\");",
            "examples": [
              {
                "title": "C# & .NET Setup — Simple Example",
                "lang": "C#",
                "code": "Console.WriteLine(\"Hello, C#!\");",
                "output": "Hello, C#!",
                "lineByLine": [
                  "Line 1 (`Console.WriteLine(\"Hello, C#!\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: dotnet CLI creates, builds, tests, and publishes cross-platform binaries."
                ]
              }
            ],
            "useCases": [
              "Applying C# & .NET Setup in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting semicolons or mismatched curly braces. Fix: Run dotnet new console to scaffold fast."
            ],
            "bestPractices": [
              "Run dotnet new console to scaffold fast."
            ],
            "recap": "C# & .NET Setup lets you create and run cross-platform .net 8/9 console & web apps in C#. Key rule to remember: Run dotnet new console to scaffold fast.",
            "practice": "CLI command to run a .NET project?",
            "solution": "dotnet run"
          }
        ],
        "practicalTask": {
          "title": "C# & .NET Setup Practice",
          "goal": "Experiment with C# & .NET Setup in C#.",
          "steps": [
            "Read the lesson overview and trace how C# & .NET Setup behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "Console.WriteLine(\"Hello, C#!\");",
          "expected": "Hello, C#!"
        },
        "quiz": [
          {
            "q": "In C# (C# & .NET Setup), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run dotnet new console to scaffold fast.",
              "Forgetting semicolons or mismatched curly braces.",
              "Skip testing edge cases and assume defaults handle C# & .NET Setup",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run dotnet new console to scaffold fast."
          }
        ]
      },
      {
        "title": "2. Variables, Types & String Interpolation",
        "summary": "Work with int, double, decimal, bool, var, and $\"\" strings.",
        "lessons": [
          {
            "title": "Variables, Types & String Interpolation",
            "overview": "Work with int, double, decimal, bool, var, and $\"\" strings.",
            "why": "Variables, Types & String Interpolation is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Use decimal for financial money to avoid floating-point rounding bugs.",
            "steps": [
              "Start with the core goal: Work with int, double, decimal, bool, var, and $\"\" strings.",
              "Study the standard syntax pattern (`string lang = \"C#\";`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`C# 12`).",
              "Avoid common pitfalls (Using double for currency calculations), then try the Practice Exercise below before moving on."
            ],
            "syntax": "string lang = \"C#\";",
            "examples": [
              {
                "title": "Variables, Types & String Interpolation — Simple Example",
                "lang": "C#",
                "code": "string lang = \"C#\";\nint ver = 12;\nConsole.WriteLine($\"{lang} {ver}\");",
                "output": "C# 12",
                "lineByLine": [
                  "Line 1 (`string lang = \"C#\";`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`int ver = 12;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`Console.WriteLine($\"{lang} {ver}\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Use decimal for financial money to avoid floating-point rounding bugs."
                ]
              }
            ],
            "useCases": [
              "Applying Variables, Types & String Interpolation in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using double for currency calculations. Fix: Use var when the right-hand type is obvious."
            ],
            "bestPractices": [
              "Use var when the right-hand type is obvious."
            ],
            "recap": "Variables, Types & String Interpolation lets you work with int, double, decimal, bool, var, and $\"\" strings in C#. Key rule to remember: Use var when the right-hand type is obvious.",
            "practice": "Interpolate price formatted to 2 decimals.",
            "solution": "$\"{price:F2}\""
          }
        ],
        "practicalTask": {
          "title": "Variables, Types & String Interpolation Practice",
          "goal": "Experiment with Variables, Types & String Interpolation in C#.",
          "steps": [
            "Read the lesson overview and trace how Variables, Types & String Interpolation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "string lang = \"C#\";\nint ver = 12;\nConsole.WriteLine($\"{lang} {ver}\");",
          "expected": "C# 12"
        },
        "quiz": [
          {
            "q": "In C# (Variables, Types & String Interpolation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use var when the right-hand type is obvious.",
              "Using double for currency calculations.",
              "Skip testing edge cases and assume defaults handle Variables, Types & String Interpolation",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use var when the right-hand type is obvious."
          }
        ]
      },
      {
        "title": "3. Nullability & Nullable Reference Types",
        "summary": "Eliminate NullReferenceException with string? and ??.",
        "lessons": [
          {
            "title": "Nullability & Nullable Reference Types",
            "overview": "Eliminate NullReferenceException with string? and ??.",
            "why": "Nullability & Nullable Reference Types is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Enabled <Nullable>enable</Nullable> warns whenever a null reference isn't checked.",
            "steps": [
              "Start with the core goal: Eliminate NullReferenceException with string? and ??.",
              "Study the standard syntax pattern (`string? nick = null;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Anonymous`).",
              "Avoid common pitfalls (Ignoring CS8602 nullable compiler warnings), then try the Practice Exercise below before moving on."
            ],
            "syntax": "string? nick = null;",
            "examples": [
              {
                "title": "Nullability & Nullable Reference Types — Simple Example",
                "lang": "C#",
                "code": "string? nick = null;\nConsole.WriteLine(nick?.ToUpper() ?? \"Anonymous\");",
                "output": "Anonymous",
                "lineByLine": [
                  "Line 1 (`string? nick = null;`): Executes a core C# step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`Console.WriteLine(nick?.ToUpper() ?? \"Anonymous\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Enabled <Nullable>enable</Nullable> warns whenever a null reference isn't checked."
                ]
              }
            ],
            "useCases": [
              "Applying Nullability & Nullable Reference Types in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Ignoring CS8602 nullable compiler warnings. Fix: Use ?. and ?? for clean null defaults."
            ],
            "bestPractices": [
              "Use ?. and ?? for clean null defaults."
            ],
            "recap": "Nullability & Nullable Reference Types lets you eliminate nullreferenceexception with string? and ?? in C#. Key rule to remember: Use ?. and ?? for clean null defaults.",
            "practice": "Provide fallback 'None' if title is null.",
            "solution": "title ?? \"None\""
          }
        ],
        "practicalTask": {
          "title": "Nullability & Nullable Reference Types Practice",
          "goal": "Experiment with Nullability & Nullable Reference Types in C#.",
          "steps": [
            "Read the lesson overview and trace how Nullability & Nullable Reference Types behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "string? nick = null;\nConsole.WriteLine(nick?.ToUpper() ?? \"Anonymous\");",
          "expected": "Anonymous"
        },
        "quiz": [
          {
            "q": "In C# (Nullability & Nullable Reference Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use ?. and ?? for clean null defaults.",
              "Ignoring CS8602 nullable compiler warnings.",
              "Skip testing edge cases and assume defaults handle Nullability & Nullable Reference Types",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use ?. and ?? for clean null defaults."
          }
        ]
      },
      {
        "title": "4. Control Flow & Pattern Matching",
        "summary": "Use switch expressions with relational and property patterns.",
        "lessons": [
          {
            "title": "Control Flow & Pattern Matching",
            "overview": "Use switch expressions with relational and property patterns.",
            "why": "Control Flow & Pattern Matching is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Switch expressions return values concisely and check exhaustiveness.",
            "steps": [
              "Start with the core goal: Use switch expressions with relational and property patterns.",
              "Study the standard syntax pattern (`int score = 88;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`B`).",
              "Avoid common pitfalls (Forgetting the '_' discard default arm), then try the Practice Exercise below before moving on."
            ],
            "syntax": "int score = 88;",
            "examples": [
              {
                "title": "Control Flow & Pattern Matching — Simple Example",
                "lang": "C#",
                "code": "int score = 88;\nstring grade = score switch { >= 90 => \"A\", >= 80 => \"B\", _ => \"C\" };\nConsole.WriteLine(grade);",
                "output": "B",
                "lineByLine": [
                  "Line 1 (`int score = 88;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`string grade = score switch { >= 90 => \"A\", >= 80 => \"B\", _ => \"C\" };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`Console.WriteLine(grade);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Switch expressions return values concisely and check exhaustiveness."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow & Pattern Matching in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting the '_' discard default arm. Fix: Prefer switch expressions for pure classification mapping."
            ],
            "bestPractices": [
              "Prefer switch expressions for pure classification mapping."
            ],
            "recap": "Control Flow & Pattern Matching lets you use switch expressions with relational and property patterns in C#. Key rule to remember: Prefer switch expressions for pure classification mapping.",
            "practice": "Match 0 -> 'Zero', >0 -> 'Pos', _ -> 'Neg'.",
            "solution": "n switch { 0 => \"Zero\", > 0 => \"Pos\", _ => \"Neg\" }"
          }
        ],
        "practicalTask": {
          "title": "Control Flow & Pattern Matching Practice",
          "goal": "Experiment with Control Flow & Pattern Matching in C#.",
          "steps": [
            "Read the lesson overview and trace how Control Flow & Pattern Matching behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "int score = 88;\nstring grade = score switch { >= 90 => \"A\", >= 80 => \"B\", _ => \"C\" };\nConsole.WriteLine(grade);",
          "expected": "B"
        },
        "quiz": [
          {
            "q": "In C# (Control Flow & Pattern Matching), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer switch expressions for pure classification mapping.",
              "Forgetting the '_' discard default arm.",
              "Skip testing edge cases and assume defaults handle Control Flow & Pattern Matching",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer switch expressions for pure classification mapping."
          }
        ]
      },
      {
        "title": "5. Collections (List<T> & Dictionary<K,V>)",
        "summary": "Store dynamic lists and fast key-value maps.",
        "lessons": [
          {
            "title": "Collections (List<T> & Dictionary<K,V>)",
            "overview": "Store dynamic lists and fast key-value maps.",
            "why": "Collections (List<T> & Dictionary<K,V>) is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: GetValueOrDefault avoids KeyNotFoundException cleanly.",
            "steps": [
              "Start with the core goal: Store dynamic lists and fast key-value maps.",
              "Study the standard syntax pattern (`var scores = new Dictionary<string, int> { [\"Asha\"] = 95 };`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`0`).",
              "Avoid common pitfalls (Indexing d[missingKey] directly without TryGetValue), then try the Practice Exercise below before moving on."
            ],
            "syntax": "var scores = new Dictionary<string, int> { [\"Asha\"] = 95 };",
            "examples": [
              {
                "title": "Collections (List<T> & Dictionary<K,V>) — Simple Example",
                "lang": "C#",
                "code": "var scores = new Dictionary<string, int> { [\"Asha\"] = 95 };\nConsole.WriteLine(scores.GetValueOrDefault(\"Ravi\", 0));",
                "output": "0",
                "lineByLine": [
                  "Line 1 (`var scores = new Dictionary<string, int> { [\"Asha\"] = 95 };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`Console.WriteLine(scores.GetValueOrDefault(\"Ravi\", 0));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: GetValueOrDefault avoids KeyNotFoundException cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Collections (List<T> & Dictionary<K,V>) in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Indexing d[missingKey] directly without TryGetValue. Fix: Prefer List<T> over untyped ArrayList."
            ],
            "bestPractices": [
              "Prefer List<T> over untyped ArrayList."
            ],
            "recap": "Collections (List<T> & Dictionary<K,V>) lets you store dynamic lists and fast key-value maps in C#. Key rule to remember: Prefer List<T> over untyped ArrayList.",
            "practice": "Add 'Go' to List<string> langs.",
            "solution": "langs.Add(\"Go\");"
          }
        ],
        "practicalTask": {
          "title": "Collections (List<T> & Dictionary<K,V>) Practice",
          "goal": "Experiment with Collections (List<T> & Dictionary<K,V>) in C#.",
          "steps": [
            "Read the lesson overview and trace how Collections (List<T> & Dictionary<K,V>) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "var scores = new Dictionary<string, int> { [\"Asha\"] = 95 };\nConsole.WriteLine(scores.GetValueOrDefault(\"Ravi\", 0));",
          "expected": "0"
        },
        "quiz": [
          {
            "q": "In C# (Collections (List<T> & Dictionary<K,V>)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer List<T> over untyped ArrayList.",
              "Indexing d[missingKey] directly without TryGetValue.",
              "Skip testing edge cases and assume defaults handle Collections (List<T> & Dictionary<K,V>)",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer List<T> over untyped ArrayList."
          }
        ]
      },
      {
        "title": "6. Loops & Iterators",
        "summary": "Use foreach, for, and yield return lazy sequences.",
        "lessons": [
          {
            "title": "Loops & Iterators",
            "overview": "Use foreach, for, and yield return lazy sequences.",
            "why": "Loops & Iterators is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: foreach works cleanly over any IEnumerable<T>.",
            "steps": [
              "Start with the core goal: Use foreach, for, and yield return lazy sequences.",
              "Study the standard syntax pattern (`foreach (var n in new[] { 1, 2, 3 }) Console.Write(n * 10 + \" \");`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`10 20 30`).",
              "Avoid common pitfalls (Modifying a List<T> inside a foreach loop), then try the Practice Exercise below before moving on."
            ],
            "syntax": "foreach (var n in new[] { 1, 2, 3 }) Console.Write(n * 10 + \" \");",
            "examples": [
              {
                "title": "Loops & Iterators — Simple Example",
                "lang": "C#",
                "code": "foreach (var n in new[] { 1, 2, 3 }) Console.Write(n * 10 + \" \");",
                "output": "10 20 30",
                "lineByLine": [
                  "Line 1 (`foreach (var n in new[] { 1, 2, 3 }) Console.Write(n * 10 + \" \");`): Executes a core C# step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: foreach works cleanly over any IEnumerable<T>."
                ]
              }
            ],
            "useCases": [
              "Applying Loops & Iterators in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Modifying a List<T> inside a foreach loop. Fix: Filter or create a new list instead of removing during foreach."
            ],
            "bestPractices": [
              "Filter or create a new list instead of removing during foreach."
            ],
            "recap": "Loops & Iterators lets you use foreach, for, and yield return lazy sequences in C#. Key rule to remember: Filter or create a new list instead of removing during foreach.",
            "practice": "Which keyword creates a lazy iterator method in C#?",
            "solution": "yield return"
          }
        ],
        "practicalTask": {
          "title": "Loops & Iterators Practice",
          "goal": "Experiment with Loops & Iterators in C#.",
          "steps": [
            "Read the lesson overview and trace how Loops & Iterators behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "foreach (var n in new[] { 1, 2, 3 }) Console.Write(n * 10 + \" \");",
          "expected": "10 20 30"
        },
        "quiz": [
          {
            "q": "In C# (Loops & Iterators), which practice should you follow to avoid common mistakes?",
            "options": [
              "Filter or create a new list instead of removing during foreach.",
              "Modifying a List<T> inside a foreach loop.",
              "Skip testing edge cases and assume defaults handle Loops & Iterators",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Filter or create a new list instead of removing during foreach."
          }
        ]
      },
      {
        "title": "7. Methods, Params & Expression Bodies",
        "summary": "Write clean expression-bodied helpers and optional parameters.",
        "lessons": [
          {
            "title": "Methods, Params & Expression Bodies",
            "overview": "Write clean expression-bodied helpers and optional parameters.",
            "why": "Methods, Params & Expression Bodies is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Optional parameters and named arguments make calls self-documenting.",
            "steps": [
              "Start with the core goal: Write clean expression-bodied helpers and optional parameters.",
              "Study the standard syntax pattern (`int Square(int x) => x * x;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`81`).",
              "Avoid common pitfalls (Creating 8-parameter methods instead of passing a clean record), then try the Practice Exercise below before moving on."
            ],
            "syntax": "int Square(int x) => x * x;",
            "examples": [
              {
                "title": "Methods, Params & Expression Bodies — Simple Example",
                "lang": "C#",
                "code": "int Square(int x) => x * x;\nConsole.WriteLine(Square(9));",
                "output": "81",
                "lineByLine": [
                  "Line 1 (`int Square(int x) => x * x;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`Console.WriteLine(Square(9));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Optional parameters and named arguments make calls self-documenting."
                ]
              }
            ],
            "useCases": [
              "Applying Methods, Params & Expression Bodies in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Creating 8-parameter methods instead of passing a clean record."
            ],
            "bestPractices": [
              "Keep methods short and single-purpose."
            ],
            "recap": "Methods, Params & Expression Bodies lets you write clean expression-bodied helpers and optional parameters in C#. Key rule to remember: Keep methods short and single-purpose.",
            "practice": "Write an expression-bodied IsAdult(int age).",
            "solution": "bool IsAdult(int age) => age >= 18;"
          }
        ],
        "practicalTask": {
          "title": "Methods, Params & Expression Bodies Practice",
          "goal": "Experiment with Methods, Params & Expression Bodies in C#.",
          "steps": [
            "Read the lesson overview and trace how Methods, Params & Expression Bodies behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "int Square(int x) => x * x;\nConsole.WriteLine(Square(9));",
          "expected": "81"
        },
        "quiz": [
          {
            "q": "In C# (Methods, Params & Expression Bodies), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep methods short and single-purpose.",
              "Creating 8-parameter methods instead of passing a clean record.",
              "Skip testing edge cases and assume defaults handle Methods, Params & Expression Bodies",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep methods short and single-purpose."
          }
        ]
      },
      {
        "title": "8. Classes, Properties & Encapsulation",
        "summary": "Control access cleanly with { get; private set; } and init.",
        "lessons": [
          {
            "title": "Classes, Properties & Encapsulation",
            "overview": "Control access cleanly with { get; private set; } and init.",
            "why": "Classes, Properties & Encapsulation is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: init-only setters allow object-initializer syntax while staying immutable afterward.",
            "steps": [
              "Start with the core goal: Control access cleanly with { get; private set; } and init.",
              "Study the standard syntax pattern (`class User { public string Name { get; init; } = \"\"; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha`).",
              "Avoid common pitfalls (Exposing public mutable fields directly), then try the Practice Exercise below before moving on."
            ],
            "syntax": "class User { public string Name { get; init; } = \"\"; }",
            "examples": [
              {
                "title": "Classes, Properties & Encapsulation — Simple Example",
                "lang": "C#",
                "code": "class User { public string Name { get; init; } = \"\"; }\nvar u = new User { Name = \"Asha\" };\nConsole.WriteLine(u.Name);",
                "output": "Asha",
                "lineByLine": [
                  "Line 1 (`class User { public string Name { get; init; } = \"\"; }`): Executes a core C# step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`var u = new User { Name = \"Asha\" };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`Console.WriteLine(u.Name);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: init-only setters allow object-initializer syntax while staying immutable afterward."
                ]
              }
            ],
            "useCases": [
              "Applying Classes, Properties & Encapsulation in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Exposing public mutable fields directly. Fix: Validate inputs inside constructors or property setters."
            ],
            "bestPractices": [
              "Validate inputs inside constructors or property setters."
            ],
            "recap": "Classes, Properties & Encapsulation lets you control access cleanly with { get; private set; } and init in C#. Key rule to remember: Validate inputs inside constructors or property setters.",
            "practice": "Make property writable only during object initialization.",
            "solution": "{ get; init; }"
          }
        ],
        "practicalTask": {
          "title": "Classes, Properties & Encapsulation Practice",
          "goal": "Experiment with Classes, Properties & Encapsulation in C#.",
          "steps": [
            "Read the lesson overview and trace how Classes, Properties & Encapsulation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "class User { public string Name { get; init; } = \"\"; }\nvar u = new User { Name = \"Asha\" };\nConsole.WriteLine(u.Name);",
          "expected": "Asha"
        },
        "quiz": [
          {
            "q": "In C# (Classes, Properties & Encapsulation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate inputs inside constructors or property setters.",
              "Exposing public mutable fields directly.",
              "Skip testing edge cases and assume defaults handle Classes, Properties & Encapsulation",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate inputs inside constructors or property setters."
          }
        ]
      },
      {
        "title": "9. Records & Immutability",
        "summary": "Use C# record types for clean value-based data models.",
        "lessons": [
          {
            "title": "Records, Properties & LINQ Queries",
            "overview": "C# properties expose controlled get/set accessors, while LINQ (.Where, .Select, .OrderBy) queries any collection uniformly.",
            "why": "LINQ makes filtering and projecting data readable across in-memory lists and Entity Framework SQL databases alike.",
            "steps": [
              "Use var when type is obvious or explicit types.",
              "Chain LINQ methods on IEnumerable<T>.",
              "Prefer record types for immutable data models."
            ],
            "syntax": "var top = scores.Where(s => s >= 80).OrderByDescending(s => s).ToList();",
            "examples": [
              {
                "title": "C# Record & LINQ Filter",
                "lang": "C# 12",
                "code": "using System;\nusing System.Linq;\n\nrecord Course(string Name, int Hours);\n\nvar catalog = new[] {\n    new Course(\"C# Basics\", 6),\n    new Course(\"ASP.NET API\", 12),\n    new Course(\"Unity Physics\", 10)\n};\n\nvar longCourses = catalog.Where(c => c.Hours >= 10).Select(c => c.Name);\nConsole.WriteLine(string.Join(\", \", longCourses));",
                "output": "ASP.NET API, Unity Physics",
                "lineByLine": [
                  "Top-level statements let small C# scripts skip Program class boilerplate.",
                  "Where filters and Select maps cleanly."
                ]
              }
            ],
            "useCases": [
              "ASP.NET Core enterprise APIs",
              "Unity game scripting",
              ".NET MAUI cross-platform apps"
            ],
            "commonErrors": [
              "Forgetting LINQ queries are deferred—iterating twice re-executes unless .ToList() is called. Fix: Use async Task<T> for all I/O and database calls."
            ],
            "bestPractices": [
              "Use async Task<T> for all I/O and database calls."
            ],
            "recap": "C# pairs strong type safety with LINQ and async/await ergonomics.",
            "practice": "Write a LINQ expression returning the sum of even numbers in int[] nums.",
            "solution": "int sum = nums.Where(n => n % 2 == 0).Sum();"
          }
        ],
        "practicalTask": {
          "title": "Records & Immutability Mini-Task",
          "goal": "Practice Records & Immutability in C#.",
          "steps": [
            "Read the lesson overview and trace how Records, Properties & LINQ Queries behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "using System;\nusing System.Linq;\n\nrecord Course(string Name, int Hours);\n\nvar catalog = new[] {\n    new Course(\"C# Basics\", 6),\n    new Course(\"ASP.NET API\", 12),\n    new Course(\"Unity Physics\", 10)\n};\n\nvar longCourses = catalog.Where(c => c.Hours >= 10).Select(c => c.Name);\nConsole.WriteLine(string.Join(\", \", longCourses));",
          "expected": "ASP.NET API, Unity Physics"
        },
        "quiz": [
          {
            "q": "In C# (Records & Immutability), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use async Task<T> for all I/O and database calls.",
              "Forgetting LINQ queries are deferred—iterating twice re-executes unless .ToList() is called.",
              "Skip testing edge cases and assume defaults handle Records & Immutability",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use async Task<T> for all I/O and database calls."
          }
        ]
      },
      {
        "title": "10. Interfaces & Dependency Injection",
        "summary": "Decouple logic from concrete implementations using interfaces.",
        "lessons": [
          {
            "title": "Interfaces & Dependency Injection",
            "overview": "Decouple logic from concrete implementations using interfaces.",
            "why": "Interfaces & Dependency Injection is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: ASP.NET Core has built-in DI for interfaces out of the box.",
            "steps": [
              "Start with the core goal: Decouple logic from concrete implementations using interfaces.",
              "Study the standard syntax pattern (`interface IGreeter { string Hi(string n); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Enables swapping real DBs for mocks in unit tests.`).",
              "Avoid common pitfalls (Hardcoding new SqlDatabase() inside controllers), then try the Practice Exercise below before moving on."
            ],
            "syntax": "interface IGreeter { string Hi(string n); }",
            "examples": [
              {
                "title": "Interfaces & Dependency Injection — Simple Example",
                "lang": "C#",
                "code": "interface IGreeter { string Hi(string n); }\nclass Polite : IGreeter { public string Hi(string n) => $\"Hello {n}\"; }",
                "output": "Enables swapping real DBs for mocks in unit tests.",
                "lineByLine": [
                  "Line 1 (`interface IGreeter { string Hi(string n); }`): Executes a core C# step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`class Polite : IGreeter { public string Hi(string n) => $\"Hello {n}\"; }`): Executes a core C# step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: ASP.NET Core has built-in DI for interfaces out of the box."
                ]
              }
            ],
            "useCases": [
              "Applying Interfaces & Dependency Injection in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Hardcoding new SqlDatabase() inside controllers. Fix: Depend on abstractions (IStore), not concrete implementations."
            ],
            "bestPractices": [
              "Depend on abstractions (IStore), not concrete implementations."
            ],
            "recap": "Interfaces & Dependency Injection lets you decouple logic from concrete implementations using interfaces in C#. Key rule to remember: Depend on abstractions (IStore), not concrete implementations.",
            "practice": "Register scoped service in .NET DI.",
            "solution": "builder.Services.AddScoped<IRepo, Repo>();"
          }
        ],
        "practicalTask": {
          "title": "Interfaces & Dependency Injection Practice",
          "goal": "Experiment with Interfaces & Dependency Injection in C#.",
          "steps": [
            "Read the lesson overview and trace how Interfaces & Dependency Injection behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "interface IGreeter { string Hi(string n); }\nclass Polite : IGreeter { public string Hi(string n) => $\"Hello {n}\"; }",
          "expected": "Enables swapping real DBs for mocks in unit tests."
        },
        "quiz": [
          {
            "q": "In C# (Interfaces & Dependency Injection), which practice should you follow to avoid common mistakes?",
            "options": [
              "Depend on abstractions (IStore), not concrete implementations.",
              "Hardcoding new SqlDatabase() inside controllers.",
              "Skip testing edge cases and assume defaults handle Interfaces & Dependency Injection",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Depend on abstractions (IStore), not concrete implementations."
          }
        ]
      },
      {
        "title": "11. LINQ Queries & Aggregations",
        "summary": "Filter, sort, group, and project collections cleanly with LINQ.",
        "lessons": [
          {
            "title": "LINQ Queries & Aggregations",
            "overview": "Filter, sort, group, and project collections cleanly with LINQ.",
            "why": "LINQ Queries & Aggregations is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: LINQ reads identically across arrays, lists, and Entity Framework SQL.",
            "steps": [
              "Start with the core goal: Filter, sort, group, and project collections cleanly with LINQ.",
              "Study the standard syntax pattern (`using System.Linq;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`9`).",
              "Avoid common pitfalls (Calling .Count() > 0 instead of .Any() on lazy queries), then try the Practice Exercise below before moving on."
            ],
            "syntax": "using System.Linq;",
            "examples": [
              {
                "title": "LINQ Queries & Aggregations — Simple Example",
                "lang": "C#",
                "code": "using System.Linq;\nint[] nums = { 3, 8, 2, 10 };\nConsole.WriteLine(nums.Where(n => n > 5).Average());",
                "output": "9",
                "lineByLine": [
                  "Line 1 (`using System.Linq;`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`int[] nums = { 3, 8, 2, 10 };`): Executes a core C# step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`Console.WriteLine(nums.Where(n => n > 5).Average());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: LINQ reads identically across arrays, lists, and Entity Framework SQL."
                ]
              }
            ],
            "useCases": [
              "Applying LINQ Queries & Aggregations in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Calling .Count() > 0 instead of .Any() on lazy queries."
            ],
            "bestPractices": [
              "Use .Any() for existence checks and .ToList() to materialize once."
            ],
            "recap": "LINQ Queries & Aggregations lets you filter, sort, group, and project collections cleanly with linq in C#. Key rule to remember: Use .Any() for existence checks and .ToList() to materialize once.",
            "practice": "Get top 3 highest numbers in List<int> xs.",
            "solution": "xs.OrderByDescending(x => x).Take(3)"
          }
        ],
        "practicalTask": {
          "title": "LINQ Queries & Aggregations Practice",
          "goal": "Experiment with LINQ Queries & Aggregations in C#.",
          "steps": [
            "Read the lesson overview and trace how LINQ Queries & Aggregations behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "using System.Linq;\nint[] nums = { 3, 8, 2, 10 };\nConsole.WriteLine(nums.Where(n => n > 5).Average());",
          "expected": "9"
        },
        "quiz": [
          {
            "q": "In C# (LINQ Queries & Aggregations), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use .Any() for existence checks and .ToList() to materialize once.",
              "Calling .Count() > 0 instead of .Any() on lazy queries.",
              "Skip testing edge cases and assume defaults handle LINQ Queries & Aggregations",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use .Any() for existence checks and .ToList() to materialize once."
          }
        ]
      },
      {
        "title": "12. Exception Handling & using Statements",
        "summary": "Catch specific exceptions and auto-dispose IDisposable resources.",
        "lessons": [
          {
            "title": "Exception Handling & using Statements",
            "overview": "Catch specific exceptions and auto-dispose IDisposable resources.",
            "why": "Exception Handling & using Statements is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 'using var f = File.OpenRead(...);' disposes at end of scope automatically.",
            "steps": [
              "Start with the core goal: Catch specific exceptions and auto-dispose IDisposable resources.",
              "Study the standard syntax pattern (`try { int.Parse(\"x\"); } catch (FormatException) { Console.WriteLine(\"Bad format\"); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Bad format`).",
              "Avoid common pitfalls (Catching Exception with an empty catch {} block), then try the Practice Exercise below before moving on."
            ],
            "syntax": "try { int.Parse(\"x\"); } catch (FormatException) { Console.WriteLine(\"Bad format\"); }",
            "examples": [
              {
                "title": "Exception Handling & using Statements — Simple Example",
                "lang": "C#",
                "code": "try { int.Parse(\"x\"); } catch (FormatException) { Console.WriteLine(\"Bad format\"); }",
                "output": "Bad format",
                "lineByLine": [
                  "Line 1 (`try { int.Parse(\"x\"); } catch (FormatException) { Console.WriteLine(\"Bad format\"); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: 'using var f = File.OpenRead(...);' disposes at end of scope automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Exception Handling & using Statements in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Catching Exception with an empty catch {} block. Fix: Let unexpected bugs bubble up to global logging middleware."
            ],
            "bestPractices": [
              "Let unexpected bugs bubble up to global logging middleware."
            ],
            "recap": "Exception Handling & using Statements lets you catch specific exceptions and auto-dispose idisposable resources in C#. Key rule to remember: Let unexpected bugs bubble up to global logging middleware.",
            "practice": "Auto-dispose stream at scope exit.",
            "solution": "using var stream = new MemoryStream();"
          }
        ],
        "practicalTask": {
          "title": "Exception Handling & using Statements Practice",
          "goal": "Experiment with Exception Handling & using Statements in C#.",
          "steps": [
            "Read the lesson overview and trace how Exception Handling & using Statements behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "try { int.Parse(\"x\"); } catch (FormatException) { Console.WriteLine(\"Bad format\"); }",
          "expected": "Bad format"
        },
        "quiz": [
          {
            "q": "In C# (Exception Handling & using Statements), which practice should you follow to avoid common mistakes?",
            "options": [
              "Let unexpected bugs bubble up to global logging middleware.",
              "Catching Exception with an empty catch {} block.",
              "Skip testing edge cases and assume defaults handle Exception Handling & using Statements",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Let unexpected bugs bubble up to global logging middleware."
          }
        ]
      },
      {
        "title": "13. Asynchronous Programming (async/await)",
        "summary": "Keep UIs and web servers responsive with Task and async/await.",
        "lessons": [
          {
            "title": "Asynchronous Programming (async/await)",
            "overview": "Keep UIs and web servers responsive with Task and async/await.",
            "why": "Asynchronous Programming (async/await) is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Async frees server threads while waiting on DB/HTTP I/O.",
            "steps": [
              "Start with the core goal: Keep UIs and web servers responsive with Task and async/await.",
              "Study the standard syntax pattern (`using System.Threading.Tasks;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`42`).",
              "Avoid common pitfalls (Calling .Result or .Wait() synchronously (can cause deadlocks!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "using System.Threading.Tasks;",
            "examples": [
              {
                "title": "Asynchronous Programming (async/await) — Simple Example",
                "lang": "C#",
                "code": "using System.Threading.Tasks;\nasync Task<int> ComputeAsync() { await Task.Delay(10); return 42; }\nConsole.WriteLine(await ComputeAsync());",
                "output": "42",
                "lineByLine": [
                  "Line 1 (`using System.Threading.Tasks;`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`async Task<int> ComputeAsync() { await Task.Delay(10); return 42; }`): Executes a core C# step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`Console.WriteLine(await ComputeAsync());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Async frees server threads while waiting on DB/HTTP I/O."
                ]
              }
            ],
            "useCases": [
              "Applying Asynchronous Programming (async/await) in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Calling .Result or .Wait() synchronously (can cause deadlocks!)."
            ],
            "bestPractices": [
              "Use async Task all the way down and pass CancellationToken."
            ],
            "recap": "Asynchronous Programming (async/await) lets you keep uis and web servers responsive with task and async/await in C#. Key rule to remember: Use async Task all the way down and pass CancellationToken.",
            "practice": "Async method return type when no value is returned?",
            "solution": "Task (avoid async void except event handlers)"
          }
        ],
        "practicalTask": {
          "title": "Asynchronous Programming (async/await) Practice",
          "goal": "Experiment with Asynchronous Programming (async/await) in C#.",
          "steps": [
            "Read the lesson overview and trace how Asynchronous Programming (async/await) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "using System.Threading.Tasks;\nasync Task<int> ComputeAsync() { await Task.Delay(10); return 42; }\nConsole.WriteLine(await ComputeAsync());",
          "expected": "42"
        },
        "quiz": [
          {
            "q": "In C# (Asynchronous Programming (async/await)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use async Task all the way down and pass CancellationToken.",
              "Calling .Result or .Wait() synchronously (can cause deadlocks!).",
              "Skip testing edge cases and assume defaults handle Asynchronous Programming (async/await)",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use async Task all the way down and pass CancellationToken."
          }
        ]
      },
      {
        "title": "14. JSON & File I/O (System.Text.Json)",
        "summary": "Serialize and deserialize typed C# objects fast.",
        "lessons": [
          {
            "title": "JSON & File I/O (System.Text.Json)",
            "overview": "Serialize and deserialize typed C# objects fast.",
            "why": "JSON & File I/O (System.Text.Json) is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Built-in System.Text.Json is fast and memory-efficient.",
            "steps": [
              "Start with the core goal: Serialize and deserialize typed C# objects fast.",
              "Study the standard syntax pattern (`using System.Text.Json;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"ok\":true,\"count\":3}`).",
              "Avoid common pitfalls (Using Newtonsoft.Json needlessly in new .NET projects), then try the Practice Exercise below before moving on."
            ],
            "syntax": "using System.Text.Json;",
            "examples": [
              {
                "title": "JSON & File I/O (System.Text.Json) — Simple Example",
                "lang": "C#",
                "code": "using System.Text.Json;\nvar json = JsonSerializer.Serialize(new { ok = true, count = 3 });\nConsole.WriteLine(json);",
                "output": "{\"ok\":true,\"count\":3}",
                "lineByLine": [
                  "Line 1 (`using System.Text.Json;`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`var json = JsonSerializer.Serialize(new { ok = true, count = 3 });`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`Console.WriteLine(json);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Built-in System.Text.Json is fast and memory-efficient."
                ]
              }
            ],
            "useCases": [
              "Applying JSON & File I/O (System.Text.Json) in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using Newtonsoft.Json needlessly in new .NET projects. Fix: Configure PropertyNameCaseInsensitive = true when reading external JSON."
            ],
            "bestPractices": [
              "Configure PropertyNameCaseInsensitive = true when reading external JSON."
            ],
            "recap": "JSON & File I/O (System.Text.Json) lets you serialize and deserialize typed c# objects fast in C#. Key rule to remember: Configure PropertyNameCaseInsensitive = true when reading external JSON.",
            "practice": "Deserialize JSON string into Course record.",
            "solution": "JsonSerializer.Deserialize<Course>(json)"
          }
        ],
        "practicalTask": {
          "title": "JSON & File I/O (System.Text.Json) Practice",
          "goal": "Experiment with JSON & File I/O (System.Text.Json) in C#.",
          "steps": [
            "Read the lesson overview and trace how JSON & File I/O (System.Text.Json) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "using System.Text.Json;\nvar json = JsonSerializer.Serialize(new { ok = true, count = 3 });\nConsole.WriteLine(json);",
          "expected": "{\"ok\":true,\"count\":3}"
        },
        "quiz": [
          {
            "q": "In C# (JSON & File I/O (System.Text.Json)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Configure PropertyNameCaseInsensitive = true when reading external JSON.",
              "Using Newtonsoft.Json needlessly in new .NET projects.",
              "Skip testing edge cases and assume defaults handle JSON & File I/O (System.Text.Json)",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Configure PropertyNameCaseInsensitive = true when reading external JSON."
          }
        ]
      },
      {
        "title": "15. Unit Testing with xUnit & ASP.NET Core",
        "summary": "Write automated [Fact] / [Theory] tests and Minimal APIs.",
        "lessons": [
          {
            "title": "Unit Testing with xUnit & ASP.NET Core",
            "overview": "Write automated [Fact] / [Theory] tests and Minimal APIs.",
            "why": "Unit Testing with xUnit & ASP.NET Core is an essential building block in C#. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Minimal APIs build fast REST endpoints with almost zero boilerplate.",
            "steps": [
              "Start with the core goal: Write automated [Fact] / [Theory] tests and Minimal APIs.",
              "Study the standard syntax pattern (`// [Fact] public void Adds() => Assert.Equal(5, Calc.Add(2, 3));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run: dotnet test`).",
              "Avoid common pitfalls (Deploying without running dotnet test), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// [Fact] public void Adds() => Assert.Equal(5, Calc.Add(2, 3));",
            "examples": [
              {
                "title": "Unit Testing with xUnit & ASP.NET Core — Simple Example",
                "lang": "C#",
                "code": "// [Fact] public void Adds() => Assert.Equal(5, Calc.Add(2, 3));\nConsole.WriteLine(\"Run: dotnet test\");",
                "output": "Run: dotnet test",
                "lineByLine": [
                  "Line 1 (Comment): [Fact] public void Adds() => Assert.Equal(5, Calc.Add(2, 3));",
                  "Line 2 (`Console.WriteLine(\"Run: dotnet test\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Minimal APIs build fast REST endpoints with almost zero boilerplate."
                ]
              }
            ],
            "useCases": [
              "Applying Unit Testing with xUnit & ASP.NET Core in day-to-day C# development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Deploying without running dotnet test. Fix: Use [Theory] with [InlineData] for parameterized cases."
            ],
            "bestPractices": [
              "Use [Theory] with [InlineData] for parameterized cases."
            ],
            "recap": "Unit Testing with xUnit & ASP.NET Core lets you write automated [fact] / [theory] tests and minimal apis in C#. Key rule to remember: Use [Theory] with [InlineData] for parameterized cases.",
            "practice": "Command to run all .NET tests?",
            "solution": "dotnet test"
          }
        ],
        "practicalTask": {
          "title": "Unit Testing with xUnit & ASP.NET Core Practice",
          "goal": "Experiment with Unit Testing with xUnit & ASP.NET Core in C#.",
          "steps": [
            "Read the lesson overview and trace how Unit Testing with xUnit & ASP.NET Core behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// [Fact] public void Adds() => Assert.Equal(5, Calc.Add(2, 3));\nConsole.WriteLine(\"Run: dotnet test\");",
          "expected": "Run: dotnet test"
        },
        "quiz": [
          {
            "q": "In C# (Unit Testing with xUnit & ASP.NET Core), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use [Theory] with [InlineData] for parameterized cases.",
              "Deploying without running dotnet test.",
              "Skip testing edge cases and assume defaults handle Unit Testing with xUnit & ASP.NET Core",
              "Copy code blindly without checking C# output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use [Theory] with [InlineData] for parameterized cases."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "CLI Expense Analyzer in C#",
        "difficulty": "Intermediate",
        "description": "Group expenses by category using LINQ GroupBy and serialize summaries with System.Text.Json.",
        "skills": [
          "C# Records",
          "LINQ GroupBy",
          "System.Text.Json"
        ],
        "requirements": [
          "Aggregate totals per category.",
          "Export JSON report."
        ],
        "setup": "dotnet new console -n ExpenseCli",
        "plan": [
          "Create Expense record.",
          "Group with .GroupBy(e => e.Category).",
          "Write JsonSerializer.Serialize output."
        ],
        "starterCode": "var totals = items.GroupBy(x => x.Cat).Select(g => new { Cat = g.Key, Sum = g.Sum(x => x.Amt) });",
        "explanation": "System.Text.Json is built into .NET with high performance.",
        "expectedResult": "Clean console analytics tool.",
        "extensions": [
          "Expose as an ASP.NET Minimal API endpoint."
        ]
      }
    ]
  },
  "go": {
    "id": "go",
    "title": "Go",
    "category": "Programming Languages",
    "difficulty": "Intermediate",
    "intro": "Go (Golang) is Google's compiled, garbage-collected language designed for simple, reliable backend services, cloud tooling (Docker, Kubernetes), and concurrency.",
    "prerequisites": [
      "Basic programming experience"
    ],
    "outcomes": [
      "Write idiomatic Go functions with explicit error returns",
      "Use slices, maps, structs, and interfaces",
      "Launch concurrent goroutines communicating over channels"
    ],
    "modules": [
      {
        "title": "1. Go Setup & Hello World",
        "summary": "Compile ultra-fast static binaries with go run and go build.",
        "lessons": [
          {
            "title": "Go Setup & Hello World",
            "overview": "Compile ultra-fast static binaries with go run and go build.",
            "why": "Go Setup & Hello World is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Every Go app starts in package main at func main().",
            "steps": [
              "Start with the core goal: Compile ultra-fast static binaries with go run and go build.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Go!`).",
              "Avoid common pitfalls (Leaving unused imports or variables (Go treats them as compile errors!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Go Setup & Hello World — Simple Example",
                "lang": "Go",
                "code": "package main\nimport \"fmt\"\nfunc main() { fmt.Println(\"Hello, Go!\") }",
                "output": "Hello, Go!",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`func main() { fmt.Println(\"Hello, Go!\") }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Every Go app starts in package main at func main()."
                ]
              }
            ],
            "useCases": [
              "Applying Go Setup & Hello World in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Leaving unused imports or variables (Go treats them as compile errors!). Fix: Run gofmt / goimports automatically on save."
            ],
            "bestPractices": [
              "Run gofmt / goimports automatically on save."
            ],
            "recap": "Go Setup & Hello World lets you compile ultra-fast static binaries with go run and go build in Go. Key rule to remember: Run gofmt / goimports automatically on save.",
            "practice": "Command to initialize a new Go module?",
            "solution": "go mod init example.com/app"
          }
        ],
        "practicalTask": {
          "title": "Go Setup & Hello World Practice",
          "goal": "Experiment with Go Setup & Hello World in Go.",
          "steps": [
            "Read the lesson overview and trace how Go Setup & Hello World behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport \"fmt\"\nfunc main() { fmt.Println(\"Hello, Go!\") }",
          "expected": "Hello, Go!"
        },
        "quiz": [
          {
            "q": "In Go (Go Setup & Hello World), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run gofmt / goimports automatically on save.",
              "Leaving unused imports or variables (Go treats them as compile errors!).",
              "Skip testing edge cases and assume defaults handle Go Setup & Hello World",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run gofmt / goimports automatically on save."
          }
        ]
      },
      {
        "title": "2. Variables, Zero Values & := Inference",
        "summary": "Declare variables cleanly with zero-value safety (0, \"\", false).",
        "lessons": [
          {
            "title": "Variables, Zero Values & := Inference",
            "overview": "Declare variables cleanly with zero-value safety (0, \"\", false).",
            "why": "Variables, Zero Values & := Inference is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Uninitialized variables always get predictable safe zero values.",
            "steps": [
              "Start with the core goal: Declare variables cleanly with zero-value safety (0, \"\", false).",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Go 0`).",
              "Avoid common pitfalls (Trying to use := outside a function body (package level requires var/const)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Variables, Zero Values & := Inference — Simple Example",
                "lang": "Go",
                "code": "package main\nimport \"fmt\"\nfunc main() {\n  var count int\n  name := \"Go\"\n  fmt.Println(name, count)\n}",
                "output": "Go 0",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`func main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`var count int`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`name := \"Go\"`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`fmt.Println(name, count)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Uninitialized variables always get predictable safe zero values."
                ]
              }
            ],
            "useCases": [
              "Applying Variables, Zero Values & := Inference in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Trying to use := outside a function body (package level requires var/const)."
            ],
            "bestPractices": [
              "Use := inside functions and var for zero-valued declarations."
            ],
            "recap": "Variables, Zero Values & := Inference lets you declare variables cleanly with zero-value safety (0, \"\", false) in Go. Key rule to remember: Use := inside functions and var for zero-valued declarations.",
            "practice": "Short-declare string s = 'ok'.",
            "solution": "s := \"ok\""
          }
        ],
        "practicalTask": {
          "title": "Variables, Zero Values & := Inference Practice",
          "goal": "Experiment with Variables, Zero Values & := Inference in Go.",
          "steps": [
            "Read the lesson overview and trace how Variables, Zero Values & := Inference behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport \"fmt\"\nfunc main() {\n  var count int\n  name := \"Go\"\n  fmt.Println(name, count)\n}",
          "expected": "Go 0"
        },
        "quiz": [
          {
            "q": "In Go (Variables, Zero Values & := Inference), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use := inside functions and var for zero-valued declarations.",
              "Trying to use := outside a function body (package level requires var/const).",
              "Skip testing edge cases and assume defaults handle Variables, Zero Values & := Inference",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use := inside functions and var for zero-valued declarations."
          }
        ]
      },
      {
        "title": "3. Control Flow: if, switch & for",
        "summary": "Master Go's single loop keyword 'for' and clean switch.",
        "lessons": [
          {
            "title": "Control Flow: if, switch & for",
            "overview": "Master Go's single loop keyword 'for' and clean switch.",
            "why": "Control Flow: if, switch & for is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Go has only 'for'—it covers C-style loops, while loops, and infinite loops!",
            "steps": [
              "Start with the core goal: Master Go's single loop keyword 'for' and clean switch.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1 2 3`).",
              "Avoid common pitfalls (Adding parentheses around if/for conditions like C/Java), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Control Flow: if, switch & for — Simple Example",
                "lang": "Go",
                "code": "package main\nimport \"fmt\"\nfunc main() {\n  for i := 1; i <= 3; i++ { fmt.Print(i, \" \") }\n}",
                "output": "1 2 3",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`func main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`for i := 1; i <= 3; i++ { fmt.Print(i, \" \") }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Go has only 'for'—it covers C-style loops, while loops, and infinite loops!"
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow: if, switch & for in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Adding parentheses around if/for conditions like C/Java. Fix: Switch cases in Go do NOT fall through automatically (no break needed)."
            ],
            "bestPractices": [
              "Switch cases in Go do NOT fall through automatically (no break needed)."
            ],
            "recap": "Control Flow: if, switch & for lets you master go's single loop keyword 'for' and clean switch in Go. Key rule to remember: Switch cases in Go do NOT fall through automatically (no break needed).",
            "practice": "Write a while-style loop in Go.",
            "solution": "for n > 0 { n-- }"
          }
        ],
        "practicalTask": {
          "title": "Control Flow: if, switch & for Practice",
          "goal": "Experiment with Control Flow: if, switch & for in Go.",
          "steps": [
            "Read the lesson overview and trace how Control Flow: if, switch & for behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport \"fmt\"\nfunc main() {\n  for i := 1; i <= 3; i++ { fmt.Print(i, \" \") }\n}",
          "expected": "1 2 3"
        },
        "quiz": [
          {
            "q": "In Go (Control Flow: if, switch & for), which practice should you follow to avoid common mistakes?",
            "options": [
              "Switch cases in Go do NOT fall through automatically (no break needed).",
              "Adding parentheses around if/for conditions like C/Java.",
              "Skip testing edge cases and assume defaults handle Control Flow: if, switch & for",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Switch cases in Go do NOT fall through automatically (no break needed)."
          }
        ]
      },
      {
        "title": "4. Functions & Multiple Return Values",
        "summary": "Return values alongside explicit error values cleanly.",
        "lessons": [
          {
            "title": "Functions & Multiple Return Values",
            "overview": "Return values alongside explicit error values cleanly.",
            "why": "Functions & Multiple Return Values is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Multiple return values replace wrapper result tuples.",
            "steps": [
              "Start with the core goal: Return values alongside explicit error values cleanly.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`9 1`).",
              "Avoid common pitfalls (Ignoring returned error values with '_'), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Functions & Multiple Return Values — Simple Example",
                "lang": "Go",
                "code": "package main\nimport \"fmt\"\nfunc swap(a, b int) (int, int) { return b, a }\nfunc main() { x, y := swap(1, 9); fmt.Println(x, y) }",
                "output": "9 1",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`func swap(a, b int) (int, int) { return b, a }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`func main() { x, y := swap(1, 9); fmt.Println(x, y) }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Multiple return values replace wrapper result tuples."
                ]
              }
            ],
            "useCases": [
              "Applying Functions & Multiple Return Values in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Ignoring returned error values with '_'. Fix: Keep functions focused and return (result, error)."
            ],
            "bestPractices": [
              "Keep functions focused and return (result, error)."
            ],
            "recap": "Functions & Multiple Return Values lets you return values alongside explicit error values cleanly in Go. Key rule to remember: Keep functions focused and return (result, error).",
            "practice": "Signature returning string and error?",
            "solution": "func read() (string, error)"
          }
        ],
        "practicalTask": {
          "title": "Functions & Multiple Return Values Practice",
          "goal": "Experiment with Functions & Multiple Return Values in Go.",
          "steps": [
            "Read the lesson overview and trace how Functions & Multiple Return Values behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport \"fmt\"\nfunc swap(a, b int) (int, int) { return b, a }\nfunc main() { x, y := swap(1, 9); fmt.Println(x, y) }",
          "expected": "9 1"
        },
        "quiz": [
          {
            "q": "In Go (Functions & Multiple Return Values), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep functions focused and return (result, error).",
              "Ignoring returned error values with '_'.",
              "Skip testing edge cases and assume defaults handle Functions & Multiple Return Values",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep functions focused and return (result, error)."
          }
        ]
      },
      {
        "title": "5. Arrays & Slices (make, append, slicing)",
        "summary": "Use dynamic slices cleanly and avoid shared-backing traps.",
        "lessons": [
          {
            "title": "Arrays & Slices (make, append, slicing)",
            "overview": "Use dynamic slices cleanly and avoid shared-backing traps.",
            "why": "Arrays & Slices (make, append, slicing) is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Slices are lightweight views (ptr, len, cap) over underlying arrays.",
            "steps": [
              "Start with the core goal: Use dynamic slices cleanly and avoid shared-backing traps.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[10 20 30] 3`).",
              "Avoid common pitfalls (Forgetting to reassign s = append(s, x)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Arrays & Slices (make, append, slicing) — Simple Example",
                "lang": "Go",
                "code": "package main\nimport \"fmt\"\nfunc main() {\n  s := []int{10, 20}\n  s = append(s, 30)\n  fmt.Println(s, len(s))\n}",
                "output": "[10 20 30] 3",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`func main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`s := []int{10, 20}`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`s = append(s, 30)`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`fmt.Println(s, len(s))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Slices are lightweight views (ptr, len, cap) over underlying arrays."
                ]
              }
            ],
            "useCases": [
              "Applying Arrays & Slices (make, append, slicing) in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting to reassign s = append(s, x). Fix: Preallocate capacity with make([]T, 0, n) when final size is known."
            ],
            "bestPractices": [
              "Preallocate capacity with make([]T, 0, n) when final size is known."
            ],
            "recap": "Arrays & Slices (make, append, slicing) lets you use dynamic slices cleanly and avoid shared-backing traps in Go. Key rule to remember: Preallocate capacity with make([]T, 0, n) when final size is known.",
            "practice": "Create an empty string slice with cap 10.",
            "solution": "make([]string, 0, 10)"
          }
        ],
        "practicalTask": {
          "title": "Arrays & Slices (make, append, slicing) Practice",
          "goal": "Experiment with Arrays & Slices (make, append, slicing) in Go.",
          "steps": [
            "Read the lesson overview and trace how Arrays & Slices (make, append, slicing) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport \"fmt\"\nfunc main() {\n  s := []int{10, 20}\n  s = append(s, 30)\n  fmt.Println(s, len(s))\n}",
          "expected": "[10 20 30] 3"
        },
        "quiz": [
          {
            "q": "In Go (Arrays & Slices (make, append, slicing)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Preallocate capacity with make([]T, 0, n) when final size is known.",
              "Forgetting to reassign s = append(s, x).",
              "Skip testing edge cases and assume defaults handle Arrays & Slices (make, append, slicing)",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Preallocate capacity with make([]T, 0, n) when final size is known."
          }
        ]
      },
      {
        "title": "6. Maps & Structs",
        "summary": "Look up keys with comma-ok idiom and model entities with structs.",
        "lessons": [
          {
            "title": "Maps & Structs",
            "overview": "Look up keys with comma-ok idiom and model entities with structs.",
            "why": "Maps & Structs is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Comma-ok distinguishes missing key (false) from zero value (true).",
            "steps": [
              "Start with the core goal: Look up keys with comma-ok idiom and model entities with structs.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`0 false`).",
              "Avoid common pitfalls (Writing to an uninitialized nil map (panics! Always initialize with make or literal)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Maps & Structs — Simple Example",
                "lang": "Go",
                "code": "package main\nimport \"fmt\"\nfunc main() {\n  m := map[string]int{\"go\": 10}\n  v, ok := m[\"rust\"]\n  fmt.Println(v, ok)\n}",
                "output": "0 false",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`func main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`m := map[string]int{\"go\": 10}`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`v, ok := m[\"rust\"]`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`fmt.Println(v, ok)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Comma-ok distinguishes missing key (false) from zero value (true)."
                ]
              }
            ],
            "useCases": [
              "Applying Maps & Structs in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing to an uninitialized nil map (panics! Always initialize with make or literal). Fix: Initialize maps with make(map[K]V) or map[K]V{}."
            ],
            "bestPractices": [
              "Initialize maps with make(map[K]V) or map[K]V{}."
            ],
            "recap": "Maps & Structs lets you look up keys with comma-ok idiom and model entities with structs in Go. Key rule to remember: Initialize maps with make(map[K]V) or map[K]V{}.",
            "practice": "Delete key 'go' from map m.",
            "solution": "delete(m, \"go\")"
          }
        ],
        "practicalTask": {
          "title": "Maps & Structs Practice",
          "goal": "Experiment with Maps & Structs in Go.",
          "steps": [
            "Read the lesson overview and trace how Maps & Structs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport \"fmt\"\nfunc main() {\n  m := map[string]int{\"go\": 10}\n  v, ok := m[\"rust\"]\n  fmt.Println(v, ok)\n}",
          "expected": "0 false"
        },
        "quiz": [
          {
            "q": "In Go (Maps & Structs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Initialize maps with make(map[K]V) or map[K]V{}.",
              "Writing to an uninitialized nil map (panics! Always initialize with make or literal).",
              "Skip testing edge cases and assume defaults handle Maps & Structs",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Initialize maps with make(map[K]V) or map[K]V{}."
          }
        ]
      },
      {
        "title": "7. Pointers & Value vs Pointer Receivers",
        "summary": "Pass pointers (*T) when mutating structs or sharing large state.",
        "lessons": [
          {
            "title": "Pointers & Value vs Pointer Receivers",
            "overview": "Pass pointers (*T) when mutating structs or sharing large state.",
            "why": "Pointers & Value vs Pointer Receivers is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Pointer receivers let methods mutate the struct directly.",
            "steps": [
              "Start with the core goal: Pass pointers (*T) when mutating structs or sharing large state.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1`).",
              "Avoid common pitfalls (Mixing value and pointer receivers inconsistently on the same struct), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Pointers & Value vs Pointer Receivers — Simple Example",
                "lang": "Go",
                "code": "package main\nimport \"fmt\"\ntype Counter struct { n int }\nfunc (c *Counter) Inc() { c.n++ }\nfunc main() { c := Counter{}; c.Inc(); fmt.Println(c.n) }",
                "output": "1",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`type Counter struct { n int }`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`func (c *Counter) Inc() { c.n++ }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`func main() { c := Counter{}; c.Inc(); fmt.Println(c.n) }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Pointer receivers let methods mutate the struct directly."
                ]
              }
            ],
            "useCases": [
              "Applying Pointers & Value vs Pointer Receivers in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Mixing value and pointer receivers inconsistently on the same struct. Fix: Keep all methods on a type consistently pointer or value receivers."
            ],
            "bestPractices": [
              "Keep all methods on a type consistently pointer or value receivers."
            ],
            "recap": "Pointers & Value vs Pointer Receivers lets you pass pointers (*t) when mutating structs or sharing large state in Go. Key rule to remember: Keep all methods on a type consistently pointer or value receivers.",
            "practice": "Dereference int pointer p.",
            "solution": "*p"
          }
        ],
        "practicalTask": {
          "title": "Pointers & Value vs Pointer Receivers Practice",
          "goal": "Experiment with Pointers & Value vs Pointer Receivers in Go.",
          "steps": [
            "Read the lesson overview and trace how Pointers & Value vs Pointer Receivers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport \"fmt\"\ntype Counter struct { n int }\nfunc (c *Counter) Inc() { c.n++ }\nfunc main() { c := Counter{}; c.Inc(); fmt.Println(c.n) }",
          "expected": "1"
        },
        "quiz": [
          {
            "q": "In Go (Pointers & Value vs Pointer Receivers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep all methods on a type consistently pointer or value receivers.",
              "Mixing value and pointer receivers inconsistently on the same struct.",
              "Skip testing edge cases and assume defaults handle Pointers & Value vs Pointer Receivers",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep all methods on a type consistently pointer or value receivers."
          }
        ]
      },
      {
        "title": "8. Interfaces & Implicit Satisfaction",
        "summary": "Decouple packages with tiny implicit interfaces like io.Reader.",
        "lessons": [
          {
            "title": "Interfaces & Implicit Satisfaction",
            "overview": "Decouple packages with tiny implicit interfaces like io.Reader.",
            "why": "Interfaces & Implicit Satisfaction is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Types satisfy interfaces automatically without 'implements' keyword.",
            "steps": [
              "Start with the core goal: Decouple packages with tiny implicit interfaces like io.Reader.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Beep`).",
              "Avoid common pitfalls (Defining massive 15-method Java-style interfaces upfront), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Interfaces & Implicit Satisfaction — Simple Example",
                "lang": "Go",
                "code": "package main\nimport \"fmt\"\ntype Greeter interface { Hi() string }\ntype Bot struct{}\nfunc (Bot) Hi() string { return \"Beep\" }\nfunc main() { var g Greeter = Bot{}; fmt.Println(g.Hi()) }",
                "output": "Beep",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`type Greeter interface { Hi() string }`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`type Bot struct{}`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`func (Bot) Hi() string { return \"Beep\" }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 6 (`func main() { var g Greeter = Bot{}; fmt.Println(g.Hi()) }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Types satisfy interfaces automatically without 'implements' keyword."
                ]
              }
            ],
            "useCases": [
              "Applying Interfaces & Implicit Satisfaction in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Defining massive 15-method Java-style interfaces upfront. Fix: Keep Go interfaces small (1–3 methods) at the consumer package."
            ],
            "bestPractices": [
              "Keep Go interfaces small (1–3 methods) at the consumer package."
            ],
            "recap": "Interfaces & Implicit Satisfaction lets you decouple packages with tiny implicit interfaces like io.reader in Go. Key rule to remember: Keep Go interfaces small (1–3 methods) at the consumer package.",
            "practice": "Standard 1-method Go string-formatting interface?",
            "solution": "fmt.Stringer (String() string)"
          }
        ],
        "practicalTask": {
          "title": "Interfaces & Implicit Satisfaction Practice",
          "goal": "Experiment with Interfaces & Implicit Satisfaction in Go.",
          "steps": [
            "Read the lesson overview and trace how Interfaces & Implicit Satisfaction behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport \"fmt\"\ntype Greeter interface { Hi() string }\ntype Bot struct{}\nfunc (Bot) Hi() string { return \"Beep\" }\nfunc main() { var g Greeter = Bot{}; fmt.Println(g.Hi()) }",
          "expected": "Beep"
        },
        "quiz": [
          {
            "q": "In Go (Interfaces & Implicit Satisfaction), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep Go interfaces small (1–3 methods) at the consumer package.",
              "Defining massive 15-method Java-style interfaces upfront.",
              "Skip testing edge cases and assume defaults handle Interfaces & Implicit Satisfaction",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep Go interfaces small (1–3 methods) at the consumer package."
          }
        ]
      },
      {
        "title": "9. Idiomatic Error Handling & Wrapping",
        "summary": "Handle errors explicitly and wrap context with fmt.Errorf(\"%w\", err).",
        "lessons": [
          {
            "title": "Idiomatic Error Handling & Wrapping",
            "overview": "Handle errors explicitly and wrap context with fmt.Errorf(\"%w\", err).",
            "why": "Idiomatic Error Handling & Wrapping is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: %w wraps the original error so callers can still inspect it with errors.Is.",
            "steps": [
              "Start with the core goal: Handle errors explicitly and wrap context with fmt.Errorf(\"%w\", err).",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Using panic() for normal validation errors like bad user input), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Idiomatic Error Handling & Wrapping — Simple Example",
                "lang": "Go",
                "code": "package main\nimport (\"errors\"; \"fmt\")\nvar ErrEmpty = errors.New(\"empty\")\nfunc check(s string) error { if s == \"\" { return fmt.Errorf(\"input: %w\", ErrEmpty) }; return nil }\nfunc main() { fmt.Println(errors.Is(check(\"\"), ErrEmpty)) }",
                "output": "true",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import (\"errors\"; \"fmt\")`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`var ErrEmpty = errors.New(\"empty\")`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`func check(s string) error { if s == \"\" { return fmt.Errorf(\"input: %w\", ErrEmpty) }; return nil }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`func main() { fmt.Println(errors.Is(check(\"\"), ErrEmpty)) }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: %w wraps the original error so callers can still inspect it with errors.Is."
                ]
              }
            ],
            "useCases": [
              "Applying Idiomatic Error Handling & Wrapping in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using panic() for normal validation errors like bad user input. Fix: Reserve panic only for truly unrecoverable programmer bugs."
            ],
            "bestPractices": [
              "Reserve panic only for truly unrecoverable programmer bugs."
            ],
            "recap": "Idiomatic Error Handling & Wrapping lets you handle errors explicitly and wrap context with fmt.errorf(\"%w\", err) in Go. Key rule to remember: Reserve panic only for truly unrecoverable programmer bugs.",
            "practice": "Check wrapped sentinel error safely.",
            "solution": "errors.Is(err, ErrNotFound)"
          }
        ],
        "practicalTask": {
          "title": "Idiomatic Error Handling & Wrapping Practice",
          "goal": "Experiment with Idiomatic Error Handling & Wrapping in Go.",
          "steps": [
            "Read the lesson overview and trace how Idiomatic Error Handling & Wrapping behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport (\"errors\"; \"fmt\")\nvar ErrEmpty = errors.New(\"empty\")\nfunc check(s string) error { if s == \"\" { return fmt.Errorf(\"input: %w\", ErrEmpty) }; return nil }\nfunc main() { fmt.Println(errors.Is(check(\"\"), ErrEmpty)) }",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In Go (Idiomatic Error Handling & Wrapping), which practice should you follow to avoid common mistakes?",
            "options": [
              "Reserve panic only for truly unrecoverable programmer bugs.",
              "Using panic() for normal validation errors like bad user input.",
              "Skip testing edge cases and assume defaults handle Idiomatic Error Handling & Wrapping",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Reserve panic only for truly unrecoverable programmer bugs."
          }
        ]
      },
      {
        "title": "10. defer, panic & recover",
        "summary": "Guarantee file/lock cleanup with defer right after opening.",
        "lessons": [
          {
            "title": "defer, panic & recover",
            "overview": "Guarantee file/lock cleanup with defer right after opening.",
            "why": "defer, panic & recover is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Deferred calls run in LIFO order right before the enclosing function returns.",
            "steps": [
              "Start with the core goal: Guarantee file/lock cleanup with defer right after opening.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1. work`).",
              "Avoid common pitfalls (Using defer inside a long loop (defers pile up until function exits!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "defer, panic & recover — Simple Example",
                "lang": "Go",
                "code": "package main\nimport \"fmt\"\nfunc main() {\n  defer fmt.Println(\"2. cleanup\")\n  fmt.Println(\"1. work\")\n}",
                "output": "1. work\n2. cleanup",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`func main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`defer fmt.Println(\"2. cleanup\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`fmt.Println(\"1. work\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`}`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Deferred calls run in LIFO order right before the enclosing function returns."
                ]
              }
            ],
            "useCases": [
              "Applying defer, panic & recover in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using defer inside a long loop (defers pile up until function exits!). Fix: Check close errors or wrap loop iterations in a helper function."
            ],
            "bestPractices": [
              "Check close errors or wrap loop iterations in a helper function."
            ],
            "recap": "defer, panic & recover lets you guarantee file/lock cleanup with defer right after opening in Go. Key rule to remember: Check close errors or wrap loop iterations in a helper function.",
            "practice": "Order multiple defer calls execute?",
            "solution": "LIFO (Last In, First Out)"
          }
        ],
        "practicalTask": {
          "title": "defer, panic & recover Practice",
          "goal": "Experiment with defer, panic & recover in Go.",
          "steps": [
            "Read the lesson overview and trace how defer, panic & recover behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport \"fmt\"\nfunc main() {\n  defer fmt.Println(\"2. cleanup\")\n  fmt.Println(\"1. work\")\n}",
          "expected": "1. work\n2. cleanup"
        },
        "quiz": [
          {
            "q": "In Go (defer, panic & recover), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check close errors or wrap loop iterations in a helper function.",
              "Using defer inside a long loop (defers pile up until function exits!).",
              "Skip testing edge cases and assume defaults handle defer, panic & recover",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check close errors or wrap loop iterations in a helper function."
          }
        ]
      },
      {
        "title": "11. Goroutines & Channels",
        "summary": "Launch lightweight concurrent tasks communicating over channels.",
        "lessons": [
          {
            "title": "Structs, Multiple Returns & Goroutines",
            "overview": "Go functions return values and errors explicitly (val, err), and the go keyword launches lightweight concurrent goroutines.",
            "why": "Explicit error handling prevents hidden exceptions, and goroutines scale cleanly across thousands of network requests.",
            "steps": [
              "Check errors immediately: if err != nil { return err }.",
              "Use := for short variable declarations inside functions.",
              "Coordinate goroutines with channels or sync.WaitGroup."
            ],
            "syntax": "res, err := doWork()\nif err != nil {\n    log.Fatal(err)\n}",
            "examples": [
              {
                "title": "Concurrent Worker with Goroutine & Channel",
                "lang": "Go",
                "code": "package main\n\nimport \"fmt\"\n\nfunc double(n int, ch chan<- int) {\n    ch <- n * 2\n}\n\nfunc main() {\n    ch := make(chan int, 2)\n    go double(5, ch)\n    go double(8, ch)\n    fmt.Println(<-ch, <-ch)\n}",
                "output": "16 10 (order may vary concurrently)",
                "lineByLine": [
                  "go double(...) starts a goroutine concurrently.",
                  "<-ch receives values safely from the buffered channel."
                ]
              }
            ],
            "useCases": [
              "Cloud-native microservices",
              "CLI tools (Docker, Terraform, Hugo)",
              "High-throughput APIs"
            ],
            "commonErrors": [
              "Ignoring returned err with _ in production code, hiding failures. Fix: Format all code automatically with gofmt."
            ],
            "bestPractices": [
              "Format all code automatically with gofmt."
            ],
            "recap": "Go favors simplicity, explicit errors, interfaces, and channel-based concurrency.",
            "practice": "Write a Go function divide(a, b float64) (float64, error) returning an error if b == 0.",
            "solution": "func divide(a, b float64) (float64, error) { if b == 0 { return 0, fmt.Errorf(\"divide by zero\") }; return a / b, nil }"
          }
        ],
        "practicalTask": {
          "title": "Goroutines & Channels Mini-Task",
          "goal": "Practice Goroutines & Channels in Go.",
          "steps": [
            "Read the lesson overview and trace how Structs, Multiple Returns & Goroutines behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\n\nimport \"fmt\"\n\nfunc double(n int, ch chan<- int) {\n    ch <- n * 2\n}\n\nfunc main() {\n    ch := make(chan int, 2)\n    go double(5, ch)\n    go double(8, ch)\n    fmt.Println(<-ch, <-ch)\n}",
          "expected": "16 10 (order may vary concurrently)"
        },
        "quiz": [
          {
            "q": "In Go (Goroutines & Channels), which practice should you follow to avoid common mistakes?",
            "options": [
              "Format all code automatically with gofmt.",
              "Ignoring returned err with _ in production code, hiding failures.",
              "Skip testing edge cases and assume defaults handle Goroutines & Channels",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Format all code automatically with gofmt."
          }
        ]
      },
      {
        "title": "12. select, Context Timeouts & WaitGroups",
        "summary": "Coordinate goroutines cleanly with sync.WaitGroup and context.WithTimeout.",
        "lessons": [
          {
            "title": "select, Context Timeouts & WaitGroups",
            "overview": "Coordinate goroutines cleanly with sync.WaitGroup and context.WithTimeout.",
            "why": "select, Context Timeouts & WaitGroups is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: WaitGroup waits reliably for worker goroutines without time.Sleep hacks.",
            "steps": [
              "Start with the core goal: Coordinate goroutines cleanly with sync.WaitGroup and context.WithTimeout.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Done`).",
              "Avoid common pitfalls (Leaking goroutines that block forever on unclosed channels without context cancellation), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "select, Context Timeouts & WaitGroups — Simple Example",
                "lang": "Go",
                "code": "package main\nimport (\"fmt\"; \"sync\")\nfunc main() {\n  var wg sync.WaitGroup\n  wg.Add(1); go func(){ defer wg.Done(); fmt.Println(\"Done\") }()\n  wg.Wait()\n}",
                "output": "Done",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import (\"fmt\"; \"sync\")`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`func main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`var wg sync.WaitGroup`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`wg.Add(1); go func(){ defer wg.Done(); fmt.Println(\"Done\") }()`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`wg.Wait()`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: WaitGroup waits reliably for worker goroutines without time.Sleep hacks."
                ]
              }
            ],
            "useCases": [
              "Applying select, Context Timeouts & WaitGroups in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Leaking goroutines that block forever on unclosed channels without context cancellation. Fix: Always pass ctx context.Context as the first parameter of network/DB calls."
            ],
            "bestPractices": [
              "Always pass ctx context.Context as the first parameter of network/DB calls."
            ],
            "recap": "select, Context Timeouts & WaitGroups lets you coordinate goroutines cleanly with sync.waitgroup and context.withtimeout in Go. Key rule to remember: Always pass ctx context.Context as the first parameter of network/DB calls.",
            "practice": "Cancel long operations after 2s.",
            "solution": "ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)"
          }
        ],
        "practicalTask": {
          "title": "select, Context Timeouts & WaitGroups Practice",
          "goal": "Experiment with select, Context Timeouts & WaitGroups in Go.",
          "steps": [
            "Read the lesson overview and trace how select, Context Timeouts & WaitGroups behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport (\"fmt\"; \"sync\")\nfunc main() {\n  var wg sync.WaitGroup\n  wg.Add(1); go func(){ defer wg.Done(); fmt.Println(\"Done\") }()\n  wg.Wait()\n}",
          "expected": "Done"
        },
        "quiz": [
          {
            "q": "In Go (select, Context Timeouts & WaitGroups), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always pass ctx context.Context as the first parameter of network/DB calls.",
              "Leaking goroutines that block forever on unclosed channels without context cancellation.",
              "Skip testing edge cases and assume defaults handle select, Context Timeouts & WaitGroups",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always pass ctx context.Context as the first parameter of network/DB calls."
          }
        ]
      },
      {
        "title": "13. Standard Library HTTP & JSON",
        "summary": "Build production JSON APIs using net/http and encoding/json.",
        "lessons": [
          {
            "title": "Standard Library HTTP & JSON",
            "overview": "Build production JSON APIs using net/http and encoding/json.",
            "why": "Standard Library HTTP & JSON is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Go's standard net/http server is production-grade out of the box.",
            "steps": [
              "Start with the core goal: Build production JSON APIs using net/http and encoding/json.",
              "Study the standard syntax pattern (`package main`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"ok\":true}`).",
              "Avoid common pitfalls (Using http.ListenAndServe without ReadTimeout/WriteTimeout on http.Server), then try the Practice Exercise below before moving on."
            ],
            "syntax": "package main",
            "examples": [
              {
                "title": "Standard Library HTTP & JSON — Simple Example",
                "lang": "Go",
                "code": "package main\nimport (\"encoding/json\"; \"fmt\")\nfunc main() {\n  b, _ := json.Marshal(map[string]any{\"ok\": true})\n  fmt.Println(string(b))\n}",
                "output": "{\"ok\":true}",
                "lineByLine": [
                  "Line 1 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`import (\"encoding/json\"; \"fmt\")`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`func main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`b, _ := json.Marshal(map[string]any{\"ok\": true})`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`fmt.Println(string(b))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`}`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Go's standard net/http server is production-grade out of the box."
                ]
              }
            ],
            "useCases": [
              "Applying Standard Library HTTP & JSON in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using http.ListenAndServe without ReadTimeout/WriteTimeout on http.Server. Fix: Configure ReadHeaderTimeout and WriteTimeout on &http.Server{}."
            ],
            "bestPractices": [
              "Configure ReadHeaderTimeout and WriteTimeout on &http.Server{}."
            ],
            "recap": "Standard Library HTTP & JSON lets you build production json apis using net/http and encoding/json in Go. Key rule to remember: Configure ReadHeaderTimeout and WriteTimeout on &http.Server{}.",
            "practice": "Struct tag mapping field Title to JSON 'title'?",
            "solution": "`json:\"title\"`"
          }
        ],
        "practicalTask": {
          "title": "Standard Library HTTP & JSON Practice",
          "goal": "Experiment with Standard Library HTTP & JSON in Go.",
          "steps": [
            "Read the lesson overview and trace how Standard Library HTTP & JSON behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "package main\nimport (\"encoding/json\"; \"fmt\")\nfunc main() {\n  b, _ := json.Marshal(map[string]any{\"ok\": true})\n  fmt.Println(string(b))\n}",
          "expected": "{\"ok\":true}"
        },
        "quiz": [
          {
            "q": "In Go (Standard Library HTTP & JSON), which practice should you follow to avoid common mistakes?",
            "options": [
              "Configure ReadHeaderTimeout and WriteTimeout on &http.Server{}.",
              "Using http.ListenAndServe without ReadTimeout/WriteTimeout on http.Server.",
              "Skip testing edge cases and assume defaults handle Standard Library HTTP & JSON",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Configure ReadHeaderTimeout and WriteTimeout on &http.Server{}."
          }
        ]
      },
      {
        "title": "14. Packages, Internal Visibility & Testing",
        "summary": "Write table-driven unit tests in *_test.go and run go test.",
        "lessons": [
          {
            "title": "Packages, Internal Visibility & Testing",
            "overview": "Write table-driven unit tests in *_test.go and run go test.",
            "why": "Packages, Internal Visibility & Testing is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: go test -race detects data races in concurrent goroutines automatically!",
            "steps": [
              "Start with the core goal: Write table-driven unit tests in *_test.go and run go test.",
              "Study the standard syntax pattern (`// func TestAdd(t *testing.T) { ... }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run: go test -race ./...`).",
              "Avoid common pitfalls (Skipping -race flag when testing concurrent code), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// func TestAdd(t *testing.T) { ... }",
            "examples": [
              {
                "title": "Packages, Internal Visibility & Testing — Simple Example",
                "lang": "Go",
                "code": "// func TestAdd(t *testing.T) { ... }\npackage main\nimport \"fmt\"\nfunc main() { fmt.Println(\"Run: go test -race ./...\") }",
                "output": "Run: go test -race ./...",
                "lineByLine": [
                  "Line 1 (Comment): func TestAdd(t *testing.T) { ... }",
                  "Line 2 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 4 (`func main() { fmt.Println(\"Run: go test -race ./...\") }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: go test -race detects data races in concurrent goroutines automatically!"
                ]
              }
            ],
            "useCases": [
              "Applying Packages, Internal Visibility & Testing in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Skipping -race flag when testing concurrent code. Fix: Capitalize exported identifiers (Greet); keep helpers lowercase (greet)."
            ],
            "bestPractices": [
              "Capitalize exported identifiers (Greet); keep helpers lowercase (greet)."
            ],
            "recap": "Packages, Internal Visibility & Testing lets you write table-driven unit tests in *_test.go and run go test in Go. Key rule to remember: Capitalize exported identifiers (Greet); keep helpers lowercase (greet).",
            "practice": "Command to run tests with race detector?",
            "solution": "go test -race ./..."
          }
        ],
        "practicalTask": {
          "title": "Packages, Internal Visibility & Testing Practice",
          "goal": "Experiment with Packages, Internal Visibility & Testing in Go.",
          "steps": [
            "Read the lesson overview and trace how Packages, Internal Visibility & Testing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// func TestAdd(t *testing.T) { ... }\npackage main\nimport \"fmt\"\nfunc main() { fmt.Println(\"Run: go test -race ./...\") }",
          "expected": "Run: go test -race ./..."
        },
        "quiz": [
          {
            "q": "In Go (Packages, Internal Visibility & Testing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Capitalize exported identifiers (Greet); keep helpers lowercase (greet).",
              "Skipping -race flag when testing concurrent code.",
              "Skip testing edge cases and assume defaults handle Packages, Internal Visibility & Testing",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Capitalize exported identifiers (Greet); keep helpers lowercase (greet)."
          }
        ]
      },
      {
        "title": "15. Compiling & Containerizing Go",
        "summary": "Build tiny single-binary Docker images with CGO_ENABLED=0.",
        "lessons": [
          {
            "title": "Compiling & Containerizing Go",
            "overview": "Build tiny single-binary Docker images with CGO_ENABLED=0.",
            "why": "Compiling & Containerizing Go is an essential building block in Go. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Produces ~10–15MB scratch/distroless containers with instant startup.",
            "steps": [
              "Start with the core goal: Build tiny single-binary Docker images with CGO_ENABLED=0.",
              "Study the standard syntax pattern (`// CGO_ENABLED=0 GOOS=linux go build -o server .`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Single static binary ready!`).",
              "Avoid common pitfalls (Shipping full 800MB Go SDK images to production), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// CGO_ENABLED=0 GOOS=linux go build -o server .",
            "examples": [
              {
                "title": "Compiling & Containerizing Go — Simple Example",
                "lang": "Go",
                "code": "// CGO_ENABLED=0 GOOS=linux go build -o server .\npackage main\nimport \"fmt\"\nfunc main() { fmt.Println(\"Single static binary ready!\") }",
                "output": "Single static binary ready!",
                "lineByLine": [
                  "Line 1 (Comment): CGO_ENABLED=0 GOOS=linux go build -o server .",
                  "Line 2 (`package main`): Executes a core Go step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`import \"fmt\"`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 4 (`func main() { fmt.Println(\"Single static binary ready!\") }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Produces ~10–15MB scratch/distroless containers with instant startup."
                ]
              }
            ],
            "useCases": [
              "Applying Compiling & Containerizing Go in day-to-day Go development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Shipping full 800MB Go SDK images to production. Fix: Use multi-stage Dockerfile copying only the compiled binary."
            ],
            "bestPractices": [
              "Use multi-stage Dockerfile copying only the compiled binary."
            ],
            "recap": "Compiling & Containerizing Go lets you build tiny single-binary docker images with cgo_enabled=0 in Go. Key rule to remember: Use multi-stage Dockerfile copying only the compiled binary.",
            "practice": "Env var producing pure static Go Linux binary?",
            "solution": "CGO_ENABLED=0"
          }
        ],
        "practicalTask": {
          "title": "Compiling & Containerizing Go Practice",
          "goal": "Experiment with Compiling & Containerizing Go in Go.",
          "steps": [
            "Read the lesson overview and trace how Compiling & Containerizing Go behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// CGO_ENABLED=0 GOOS=linux go build -o server .\npackage main\nimport \"fmt\"\nfunc main() { fmt.Println(\"Single static binary ready!\") }",
          "expected": "Single static binary ready!"
        },
        "quiz": [
          {
            "q": "In Go (Compiling & Containerizing Go), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use multi-stage Dockerfile copying only the compiled binary.",
              "Shipping full 800MB Go SDK images to production.",
              "Skip testing edge cases and assume defaults handle Compiling & Containerizing Go",
              "Copy code blindly without checking Go output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use multi-stage Dockerfile copying only the compiled binary."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Concurrent URL Status Checker in Go",
        "difficulty": "Intermediate",
        "description": "Check multiple URLs concurrently using goroutines, net/http with timeouts, and channels.",
        "skills": [
          "Goroutines",
          "Channels",
          "net/http",
          "Error Handling"
        ],
        "requirements": [
          "Set 5-second http.Client timeout.",
          "Collect status codes via channel."
        ],
        "setup": "go mod init urlcheck && go run .",
        "plan": [
          "Create http.Client{Timeout: 5*time.Second}.",
          "Fan out 1 goroutine per URL.",
          "Collect and print summary."
        ],
        "starterCode": "client := &http.Client{Timeout: 5 * time.Second}",
        "explanation": "Never use default http.Get in production because it has no timeout.",
        "expectedResult": "Blazing-fast parallel CLI checker.",
        "extensions": [
          "Limit concurrency with a worker pool."
        ]
      }
    ]
  },
  "rust": {
    "id": "rust",
    "title": "Rust",
    "category": "Programming Languages",
    "difficulty": "Advanced",
    "intro": "Rust delivers C/C++-level speed with compile-time memory safety and thread safety—without needing a garbage collector—via ownership and borrowing.",
    "prerequisites": [
      "Comfort with another compiled or systems language"
    ],
    "outcomes": [
      "Understand Ownership, Borrowing (&T, &mut T), and Lifetimes",
      "Handle errors safely with Result<T, E> and Option<T>",
      "Build packages and run tests with Cargo"
    ],
    "modules": [
      {
        "title": "1. Cargo & Hello World",
        "summary": "Create, build, test, and format Rust projects with Cargo.",
        "lessons": [
          {
            "title": "Cargo & Hello World",
            "overview": "Create, build, test, and format Rust projects with Cargo.",
            "why": "Cargo & Hello World is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Cargo manages crates, compilation, tests, clippy, and rustfmt cleanly.",
            "steps": [
              "Start with the core goal: Create, build, test, and format Rust projects with Cargo.",
              "Study the standard syntax pattern (`fn main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Rust!`).",
              "Avoid common pitfalls (Compiling complex multi-crate apps manually with rustc instead of cargo), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fn main() {",
            "examples": [
              {
                "title": "Cargo & Hello World — Simple Example",
                "lang": "Rust",
                "code": "fn main() {\n    println!(\"Hello, Rust!\");\n}",
                "output": "Hello, Rust!",
                "lineByLine": [
                  "Line 1 (`fn main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`println!(\"Hello, Rust!\");`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Cargo manages crates, compilation, tests, clippy, and rustfmt cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Cargo & Hello World in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Compiling complex multi-crate apps manually with rustc instead of cargo."
            ],
            "bestPractices": [
              "Run cargo clippy to learn idiomatic Rust patterns."
            ],
            "recap": "Cargo & Hello World lets you create, build, test, and format rust projects with cargo in Rust. Key rule to remember: Run cargo clippy to learn idiomatic Rust patterns.",
            "practice": "Command to build and run a Cargo project?",
            "solution": "cargo run"
          }
        ],
        "practicalTask": {
          "title": "Cargo & Hello World Practice",
          "goal": "Experiment with Cargo & Hello World in Rust.",
          "steps": [
            "Read the lesson overview and trace how Cargo & Hello World behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fn main() {\n    println!(\"Hello, Rust!\");\n}",
          "expected": "Hello, Rust!"
        },
        "quiz": [
          {
            "q": "In Rust (Cargo & Hello World), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run cargo clippy to learn idiomatic Rust patterns.",
              "Compiling complex multi-crate apps manually with rustc instead of cargo.",
              "Skip testing edge cases and assume defaults handle Cargo & Hello World",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run cargo clippy to learn idiomatic Rust patterns."
          }
        ]
      },
      {
        "title": "2. Variables, Mutability & Shadowing",
        "summary": "Bindings are immutable by default; opt in explicitly with mut.",
        "lessons": [
          {
            "title": "Variables, Mutability & Shadowing",
            "overview": "Bindings are immutable by default; opt in explicitly with mut.",
            "why": "Variables, Mutability & Shadowing is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Immutability by default prevents accidental state changes.",
            "steps": [
              "Start with the core goal: Bindings are immutable by default; opt in explicitly with mut.",
              "Study the standard syntax pattern (`fn main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`y=15`).",
              "Avoid common pitfalls (Making every variable mut unnecessarily), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fn main() {",
            "examples": [
              {
                "title": "Variables, Mutability & Shadowing — Simple Example",
                "lang": "Rust",
                "code": "fn main() {\n    let x = 5;\n    let mut y = 10;\n    y += x;\n    println!(\"y={}\", y);\n}",
                "output": "y=15",
                "lineByLine": [
                  "Line 1 (`fn main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let x = 5;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`let mut y = 10;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`y += x;`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`println!(\"y={}\", y);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Immutability by default prevents accidental state changes."
                ]
              }
            ],
            "useCases": [
              "Applying Variables, Mutability & Shadowing in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Making every variable mut unnecessarily. Fix: Use shadowing (let x = x.trim();) when transforming types."
            ],
            "bestPractices": [
              "Use shadowing (let x = x.trim();) when transforming types."
            ],
            "recap": "Variables, Mutability & Shadowing lets you bindings are immutable by default; opt in explicitly with mut in Rust. Key rule to remember: Use shadowing (let x = x.trim();) when transforming types.",
            "practice": "Declare mutable integer counter = 0.",
            "solution": "let mut counter = 0;"
          }
        ],
        "practicalTask": {
          "title": "Variables, Mutability & Shadowing Practice",
          "goal": "Experiment with Variables, Mutability & Shadowing in Rust.",
          "steps": [
            "Read the lesson overview and trace how Variables, Mutability & Shadowing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fn main() {\n    let x = 5;\n    let mut y = 10;\n    y += x;\n    println!(\"y={}\", y);\n}",
          "expected": "y=15"
        },
        "quiz": [
          {
            "q": "In Rust (Variables, Mutability & Shadowing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use shadowing (let x = x.trim();) when transforming types.",
              "Making every variable mut unnecessarily.",
              "Skip testing edge cases and assume defaults handle Variables, Mutability & Shadowing",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use shadowing (let x = x.trim();) when transforming types."
          }
        ]
      },
      {
        "title": "3. Scalar & Compound Types",
        "summary": "Use integers, floats, bool, char, tuples, and fixed arrays.",
        "lessons": [
          {
            "title": "Scalar & Compound Types",
            "overview": "Use integers, floats, bool, char, tuples, and fixed arrays.",
            "why": "Scalar & Compound Types is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: char in Rust is a full 4-byte Unicode scalar value (supports emoji!).",
            "steps": [
              "Start with the core goal: Use integers, floats, bool, char, tuples, and fixed arrays.",
              "Study the standard syntax pattern (`fn main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Rust 2026`).",
              "Avoid common pitfalls (Signed integer overflow in debug mode panics; use checked_add when needed), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fn main() {",
            "examples": [
              {
                "title": "Scalar & Compound Types — Simple Example",
                "lang": "Rust",
                "code": "fn main() {\n    let pair: (&str, i32) = (\"Rust\", 2026);\n    println!(\"{} {}\", pair.0, pair.1);\n}",
                "output": "Rust 2026",
                "lineByLine": [
                  "Line 1 (`fn main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let pair: (&str, i32) = (\"Rust\", 2026);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`println!(\"{} {}\", pair.0, pair.1);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: char in Rust is a full 4-byte Unicode scalar value (supports emoji!)."
                ]
              }
            ],
            "useCases": [
              "Applying Scalar & Compound Types in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Signed integer overflow in debug mode panics; use checked_add when needed."
            ],
            "bestPractices": [
              "Prefer usize for collection indices and lengths."
            ],
            "recap": "Scalar & Compound Types lets you use integers, floats, bool, char, tuples, and fixed arrays in Rust. Key rule to remember: Prefer usize for collection indices and lengths.",
            "practice": "Create a 3-element array of zeros.",
            "solution": "let a = [0; 3];"
          }
        ],
        "practicalTask": {
          "title": "Scalar & Compound Types Practice",
          "goal": "Experiment with Scalar & Compound Types in Rust.",
          "steps": [
            "Read the lesson overview and trace how Scalar & Compound Types behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fn main() {\n    let pair: (&str, i32) = (\"Rust\", 2026);\n    println!(\"{} {}\", pair.0, pair.1);\n}",
          "expected": "Rust 2026"
        },
        "quiz": [
          {
            "q": "In Rust (Scalar & Compound Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer usize for collection indices and lengths.",
              "Signed integer overflow in debug mode panics; use checked_add when needed.",
              "Skip testing edge cases and assume defaults handle Scalar & Compound Types",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer usize for collection indices and lengths."
          }
        ]
      },
      {
        "title": "4. Functions & Expression-Based Blocks",
        "summary": "Return values cleanly from the final expression without a trailing semicolon.",
        "lessons": [
          {
            "title": "Functions & Expression-Based Blocks",
            "overview": "Return values cleanly from the final expression without a trailing semicolon.",
            "why": "Functions & Expression-Based Blocks is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Omitting ';' on the last line returns its value; adding ';' turns it into ().",
            "steps": [
              "Start with the core goal: Return values cleanly from the final expression without a trailing semicolon.",
              "Study the standard syntax pattern (`fn add(a: i32, b: i32) -> i32 {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`9`).",
              "Avoid common pitfalls (Putting a semicolon on the return expression and hitting 'expected i32, found ()'), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fn add(a: i32, b: i32) -> i32 {",
            "examples": [
              {
                "title": "Functions & Expression-Based Blocks — Simple Example",
                "lang": "Rust",
                "code": "fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\nfn main() { println!(\"{}\", add(4, 5)); }",
                "output": "9",
                "lineByLine": [
                  "Line 1 (`fn add(a: i32, b: i32) -> i32 {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`a + b`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`fn main() { println!(\"{}\", add(4, 5)); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Omitting ';' on the last line returns its value; adding ';' turns it into ()."
                ]
              }
            ],
            "useCases": [
              "Applying Functions & Expression-Based Blocks in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Putting a semicolon on the return expression and hitting 'expected i32, found ()'. Fix: Read compiler error hints—rustc tells you the exact fix!"
            ],
            "bestPractices": [
              "Read compiler error hints—rustc tells you the exact fix!"
            ],
            "recap": "Functions & Expression-Based Blocks lets you return values cleanly from the final expression without a trailing semicolon in Rust. Key rule to remember: Read compiler error hints—rustc tells you the exact fix!",
            "practice": "Write a function double(n: i32) -> i32.",
            "solution": "fn double(n: i32) -> i32 { n * 2 }"
          }
        ],
        "practicalTask": {
          "title": "Functions & Expression-Based Blocks Practice",
          "goal": "Experiment with Functions & Expression-Based Blocks in Rust.",
          "steps": [
            "Read the lesson overview and trace how Functions & Expression-Based Blocks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\nfn main() { println!(\"{}\", add(4, 5)); }",
          "expected": "9"
        },
        "quiz": [
          {
            "q": "In Rust (Functions & Expression-Based Blocks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Read compiler error hints—rustc tells you the exact fix!",
              "Putting a semicolon on the return expression and hitting 'expected i32, found ()'.",
              "Skip testing edge cases and assume defaults handle Functions & Expression-Based Blocks",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Read compiler error hints—rustc tells you the exact fix!"
          }
        ]
      },
      {
        "title": "5. Control Flow: if, loop, while & for",
        "summary": "Use if as an expression and iterate safely with 0..n ranges.",
        "lessons": [
          {
            "title": "Control Flow: if, loop, while & for",
            "overview": "Use if as an expression and iterate safely with 0..n ranges.",
            "why": "Control Flow: if, loop, while & for is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 1..=3 is inclusive; 1..3 excludes 3.",
            "steps": [
              "Start with the core goal: Use if as an expression and iterate safely with 0..n ranges.",
              "Study the standard syntax pattern (`fn main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1 2 3 Yes`).",
              "Avoid common pitfalls (Using C-style index loops when iterators avoid bounds checks completely), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fn main() {",
            "examples": [
              {
                "title": "Control Flow: if, loop, while & for — Simple Example",
                "lang": "Rust",
                "code": "fn main() {\n    let label = if true { \"Yes\" } else { \"No\" };\n    for i in 1..=3 { print!(\"{} \", i); }\n    println!(\"{}\", label);\n}",
                "output": "1 2 3 Yes",
                "lineByLine": [
                  "Line 1 (`fn main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let label = if true { \"Yes\" } else { \"No\" };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`for i in 1..=3 { print!(\"{} \", i); }`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`println!(\"{}\", label);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 1..=3 is inclusive; 1..3 excludes 3."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow: if, loop, while & for in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using C-style index loops when iterators avoid bounds checks completely. Fix: Use loop { break val; } when returning a value from a retry loop."
            ],
            "bestPractices": [
              "Use loop { break val; } when returning a value from a retry loop."
            ],
            "recap": "Control Flow: if, loop, while & for lets you use if as an expression and iterate safely with 0..n ranges in Rust. Key rule to remember: Use loop { break val; } when returning a value from a retry loop.",
            "practice": "Inclusive range 1 through 5 in Rust?",
            "solution": "1..=5"
          }
        ],
        "practicalTask": {
          "title": "Control Flow: if, loop, while & for Practice",
          "goal": "Experiment with Control Flow: if, loop, while & for in Rust.",
          "steps": [
            "Read the lesson overview and trace how Control Flow: if, loop, while & for behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fn main() {\n    let label = if true { \"Yes\" } else { \"No\" };\n    for i in 1..=3 { print!(\"{} \", i); }\n    println!(\"{}\", label);\n}",
          "expected": "1 2 3 Yes"
        },
        "quiz": [
          {
            "q": "In Rust (Control Flow: if, loop, while & for), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use loop { break val; } when returning a value from a retry loop.",
              "Using C-style index loops when iterators avoid bounds checks completely.",
              "Skip testing edge cases and assume defaults handle Control Flow: if, loop, while & for",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use loop { break val; } when returning a value from a retry loop."
          }
        ]
      },
      {
        "title": "6. Ownership & Borrowing (& / &mut)",
        "summary": "Understand moves, immutable borrows, and exclusive &mut.",
        "lessons": [
          {
            "title": "Ownership, References & Pattern Matching",
            "overview": "Every value in Rust has one owner; borrowing (&) lets functions read data without taking ownership, while &mut enforces exclusive mutation.",
            "why": "The borrow checker catches use-after-free and data races before your program ever compiles.",
            "steps": [
              "Pass &String (or &str) when a function only needs to read text.",
              "Use Option<T> instead of null.",
              "Match Result<T, E> or propagate with ?."
            ],
            "syntax": "fn greet(name: &str) {\n    println!(\"Hello, {}\", name);\n}",
            "examples": [
              {
                "title": "Safe Division with Option & Borrowing",
                "lang": "Rust",
                "code": "fn safe_div(a: f64, b: f64) -> Option<f64> {\n    if b == 0.0 { None } else { Some(a / b) }\n}\n\nfn main() {\n    let msg = String::from(\"Techspace\");\n    println!(\"Len of {} is {}\", &msg, msg.len());\n    match safe_div(10.0, 2.0) {\n        Some(v) => println!(\"Result: {}\", v),\n        None => println!(\"Cannot divide by zero\"),\n    }\n}",
                "output": "Len of Techspace is 9\nResult: 5",
                "lineByLine": [
                  "&msg borrows msg without moving ownership.",
                  "match forces handling both Some and None cases."
                ]
              }
            ],
            "useCases": [
              "Systems & OS components",
              "WebAssembly",
              "High-reliability CLI tools (ripgrep, uv, ruff)"
            ],
            "commonErrors": [
              "Moving a String into a function and trying to print it afterward without borrowing (&). Fix: Start by accepting &str in functions instead of String for maximum flexibility."
            ],
            "bestPractices": [
              "Start by accepting &str in functions instead of String for maximum flexibility."
            ],
            "recap": "Rust's ownership and Option/Result enums prevent entire classes of memory and null bugs.",
            "practice": "Write a Rust function first_char(s: &str) -> Option<char>.",
            "solution": "fn first_char(s: &str) -> Option<char> { s.chars().next() }"
          }
        ],
        "practicalTask": {
          "title": "Ownership & Borrowing (& / &mut) Mini-Task",
          "goal": "Practice Ownership & Borrowing (& / &mut) in Rust.",
          "steps": [
            "Read the lesson overview and trace how Ownership, References & Pattern Matching behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fn safe_div(a: f64, b: f64) -> Option<f64> {\n    if b == 0.0 { None } else { Some(a / b) }\n}\n\nfn main() {\n    let msg = String::from(\"Techspace\");\n    println!(\"Len of {} is {}\", &msg, msg.len());\n    match safe_div(10.0, 2.0) {\n        Some(v) => println!(\"Result: {}\", v),\n        None => println!(\"Cannot divide by zero\"),\n    }\n}",
          "expected": "Len of Techspace is 9\nResult: 5"
        },
        "quiz": [
          {
            "q": "In Rust (Ownership & Borrowing (& / &mut)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Start by accepting &str in functions instead of String for maximum flexibility.",
              "Moving a String into a function and trying to print it afterward without borrowing (&).",
              "Skip testing edge cases and assume defaults handle Ownership & Borrowing (& / &mut)",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Start by accepting &str in functions instead of String for maximum flexibility."
          }
        ]
      },
      {
        "title": "7. String vs &str and Slices",
        "summary": "Choose between owned String and borrowed zero-copy &str slices.",
        "lessons": [
          {
            "title": "String vs &str and Slices",
            "overview": "Choose between owned String and borrowed zero-copy &str slices.",
            "why": "String vs &str and Slices is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Accepting &str lets callers pass both String (&s) and string literals (\"hi\").",
            "steps": [
              "Start with the core goal: Choose between owned String and borrowed zero-copy &str slices.",
              "Study the standard syntax pattern (`fn first_word(s: &str) -> &str {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Learn`).",
              "Avoid common pitfalls (Indexing UTF-8 Strings by byte like &s[0..1] on multi-byte emoji), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fn first_word(s: &str) -> &str {",
            "examples": [
              {
                "title": "String vs &str and Slices — Simple Example",
                "lang": "Rust",
                "code": "fn first_word(s: &str) -> &str {\n    s.split_whitespace().next().unwrap_or(\"\")\n}\nfn main() { println!(\"{}\", first_word(\"Learn Rust fast\")); }",
                "output": "Learn",
                "lineByLine": [
                  "Line 1 (`fn first_word(s: &str) -> &str {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`s.split_whitespace().next().unwrap_or(\"\")`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`fn main() { println!(\"{}\", first_word(\"Learn Rust fast\")); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Accepting &str lets callers pass both String (&s) and string literals (\"hi\")."
                ]
              }
            ],
            "useCases": [
              "Applying String vs &str and Slices in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Indexing UTF-8 Strings by byte like &s[0..1] on multi-byte emoji. Fix: Use .chars() or .split_whitespace() instead of raw byte indexing."
            ],
            "bestPractices": [
              "Use .chars() or .split_whitespace() instead of raw byte indexing."
            ],
            "recap": "String vs &str and Slices lets you choose between owned string and borrowed zero-copy &str slices in Rust. Key rule to remember: Use .chars() or .split_whitespace() instead of raw byte indexing.",
            "practice": "Convert &str literal \"hi\" to owned String.",
            "solution": "\"hi\".to_string()"
          }
        ],
        "practicalTask": {
          "title": "String vs &str and Slices Practice",
          "goal": "Experiment with String vs &str and Slices in Rust.",
          "steps": [
            "Read the lesson overview and trace how String vs &str and Slices behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fn first_word(s: &str) -> &str {\n    s.split_whitespace().next().unwrap_or(\"\")\n}\nfn main() { println!(\"{}\", first_word(\"Learn Rust fast\")); }",
          "expected": "Learn"
        },
        "quiz": [
          {
            "q": "In Rust (String vs &str and Slices), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use .chars() or .split_whitespace() instead of raw byte indexing.",
              "Indexing UTF-8 Strings by byte like &s[0..1] on multi-byte emoji.",
              "Skip testing edge cases and assume defaults handle String vs &str and Slices",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use .chars() or .split_whitespace() instead of raw byte indexing."
          }
        ]
      },
      {
        "title": "8. Structs & Impl Methods",
        "summary": "Model domain objects with struct and attach methods via impl.",
        "lessons": [
          {
            "title": "Structs & Impl Methods",
            "overview": "Model domain objects with struct and attach methods via impl.",
            "why": "Structs & Impl Methods is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: &self borrows immutably; &mut self mutates; self consumes ownership.",
            "steps": [
              "Start with the core goal: Model domain objects with struct and attach methods via impl.",
              "Study the standard syntax pattern (`struct Course { title: String, hours: u32 }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Rust (12h)`).",
              "Avoid common pitfalls (Forgetting #[derive(Debug)] when trying to print structs with {:?}), then try the Practice Exercise below before moving on."
            ],
            "syntax": "struct Course { title: String, hours: u32 }",
            "examples": [
              {
                "title": "Structs & Impl Methods — Simple Example",
                "lang": "Rust",
                "code": "struct Course { title: String, hours: u32 }\nimpl Course {\n    fn summary(&self) -> String { format!(\"{} ({}h)\", self.title, self.hours) }\n}\nfn main() { let c = Course { title: \"Rust\".into(), hours: 12 }; println!(\"{}\", c.summary()); }",
                "output": "Rust (12h)",
                "lineByLine": [
                  "Line 1 (`struct Course { title: String, hours: u32 }`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`impl Course {`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`fn summary(&self) -> String { format!(\"{} ({}h)\", self.title, self.hours) }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`fn main() { let c = Course { title: \"Rust\".into(), hours: 12 }; println!(\"{}\", c.summary()); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: &self borrows immutably; &mut self mutates; self consumes ownership."
                ]
              }
            ],
            "useCases": [
              "Applying Structs & Impl Methods in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting #[derive(Debug)] when trying to print structs with {:?}. Fix: Add #[derive(Debug, Clone, PartialEq)] on data structs."
            ],
            "bestPractices": [
              "Add #[derive(Debug, Clone, PartialEq)] on data structs."
            ],
            "recap": "Structs & Impl Methods lets you model domain objects with struct and attach methods via impl in Rust. Key rule to remember: Add #[derive(Debug, Clone, PartialEq)] on data structs.",
            "practice": "Derive Debug formatting on a struct.",
            "solution": "#[derive(Debug)]"
          }
        ],
        "practicalTask": {
          "title": "Structs & Impl Methods Practice",
          "goal": "Experiment with Structs & Impl Methods in Rust.",
          "steps": [
            "Read the lesson overview and trace how Structs & Impl Methods behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "struct Course { title: String, hours: u32 }\nimpl Course {\n    fn summary(&self) -> String { format!(\"{} ({}h)\", self.title, self.hours) }\n}\nfn main() { let c = Course { title: \"Rust\".into(), hours: 12 }; println!(\"{}\", c.summary()); }",
          "expected": "Rust (12h)"
        },
        "quiz": [
          {
            "q": "In Rust (Structs & Impl Methods), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add #[derive(Debug, Clone, PartialEq)] on data structs.",
              "Forgetting #[derive(Debug)] when trying to print structs with {:?}.",
              "Skip testing edge cases and assume defaults handle Structs & Impl Methods",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add #[derive(Debug, Clone, PartialEq)] on data structs."
          }
        ]
      },
      {
        "title": "9. Enums & Exhaustive match",
        "summary": "Model variants with data payloads cleanly and enforce exhaustive handling.",
        "lessons": [
          {
            "title": "Enums & Exhaustive match",
            "overview": "Model variants with data payloads cleanly and enforce exhaustive handling.",
            "why": "Enums & Exhaustive match is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: The compiler guarantees you never forget a variant case.",
            "steps": [
              "Start with the core goal: Model variants with data payloads cleanly and enforce exhaustive handling.",
              "Study the standard syntax pattern (`enum State { Loading, Ready(u32), Failed(String) }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Items: 10`).",
              "Avoid common pitfalls (Overusing _ => {} catch-alls that hide newly added variants later), then try the Practice Exercise below before moving on."
            ],
            "syntax": "enum State { Loading, Ready(u32), Failed(String) }",
            "examples": [
              {
                "title": "Enums & Exhaustive match — Simple Example",
                "lang": "Rust",
                "code": "enum State { Loading, Ready(u32), Failed(String) }\nfn main() {\n    let s = State::Ready(10);\n    match s { State::Ready(n) => println!(\"Items: {}\", n), _ => {} }\n}",
                "output": "Items: 10",
                "lineByLine": [
                  "Line 1 (`enum State { Loading, Ready(u32), Failed(String) }`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`fn main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`let s = State::Ready(10);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`match s { State::Ready(n) => println!(\"Items: {}\", n), _ => {} }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: The compiler guarantees you never forget a variant case."
                ]
              }
            ],
            "useCases": [
              "Applying Enums & Exhaustive match in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Overusing _ => {} catch-alls that hide newly added variants later. Fix: Use 'if let State::Ready(n) = s' when handling only 1 variant."
            ],
            "bestPractices": [
              "Use 'if let State::Ready(n) = s' when handling only 1 variant."
            ],
            "recap": "Enums & Exhaustive match lets you model variants with data payloads cleanly and enforce exhaustive handling in Rust. Key rule to remember: Use 'if let State::Ready(n) = s' when handling only 1 variant.",
            "practice": "Keyword ensuring all enum cases are covered?",
            "solution": "match"
          }
        ],
        "practicalTask": {
          "title": "Enums & Exhaustive match Practice",
          "goal": "Experiment with Enums & Exhaustive match in Rust.",
          "steps": [
            "Read the lesson overview and trace how Enums & Exhaustive match behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "enum State { Loading, Ready(u32), Failed(String) }\nfn main() {\n    let s = State::Ready(10);\n    match s { State::Ready(n) => println!(\"Items: {}\", n), _ => {} }\n}",
          "expected": "Items: 10"
        },
        "quiz": [
          {
            "q": "In Rust (Enums & Exhaustive match), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'if let State::Ready(n) = s' when handling only 1 variant.",
              "Overusing _ => {} catch-alls that hide newly added variants later.",
              "Skip testing edge cases and assume defaults handle Enums & Exhaustive match",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'if let State::Ready(n) = s' when handling only 1 variant."
          }
        ]
      },
      {
        "title": "10. Error Handling: Option, Result & ?",
        "summary": "Propagate recoverable errors cleanly with Result<T, E> and ?.",
        "lessons": [
          {
            "title": "Error Handling: Option, Result & ?",
            "overview": "Propagate recoverable errors cleanly with Result<T, E> and ?.",
            "why": "Error Handling: Option, Result & ? is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: '?' returns Err early automatically if parse() fails.",
            "steps": [
              "Start with the core goal: Propagate recoverable errors cleanly with Result<T, E> and ?.",
              "Study the standard syntax pattern (`fn parse_age(s: &str) -> Result<u32, std::num::ParseIntError> {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Ok(21)`).",
              "Avoid common pitfalls (Calling .unwrap() everywhere in production code (panics on Err/None!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fn parse_age(s: &str) -> Result<u32, std::num::ParseIntError> {",
            "examples": [
              {
                "title": "Error Handling: Option, Result & ? — Simple Example",
                "lang": "Rust",
                "code": "fn parse_age(s: &str) -> Result<u32, std::num::ParseIntError> {\n    let n: u32 = s.trim().parse()?;\n    Ok(n)\n}\nfn main() { println!(\"{:?}\", parse_age(\"21\")); }",
                "output": "Ok(21)",
                "lineByLine": [
                  "Line 1 (`fn parse_age(s: &str) -> Result<u32, std::num::ParseIntError> {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let n: u32 = s.trim().parse()?;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`Ok(n)`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`fn main() { println!(\"{:?}\", parse_age(\"21\")); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: '?' returns Err early automatically if parse() fails."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling: Option, Result & ? in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Calling .unwrap() everywhere in production code (panics on Err/None!). Fix: Use .expect(\"context\") only where failure is truly impossible, or propagate with ?."
            ],
            "bestPractices": [
              "Use .expect(\"context\") only where failure is truly impossible, or propagate with ?."
            ],
            "recap": "Error Handling: Option, Result & ? lets you propagate recoverable errors cleanly with result<t, e> and ? in Rust. Key rule to remember: Use .expect(\"context\") only where failure is truly impossible, or propagate with ?.",
            "practice": "Unwrap Option with default value 0.",
            "solution": "opt.unwrap_or(0)"
          }
        ],
        "practicalTask": {
          "title": "Error Handling: Option, Result & ? Practice",
          "goal": "Experiment with Error Handling: Option, Result & ? in Rust.",
          "steps": [
            "Read the lesson overview and trace how Error Handling: Option, Result & ? behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fn parse_age(s: &str) -> Result<u32, std::num::ParseIntError> {\n    let n: u32 = s.trim().parse()?;\n    Ok(n)\n}\nfn main() { println!(\"{:?}\", parse_age(\"21\")); }",
          "expected": "Ok(21)"
        },
        "quiz": [
          {
            "q": "In Rust (Error Handling: Option, Result & ?), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use .expect(\"context\") only where failure is truly impossible, or propagate with ?.",
              "Calling .unwrap() everywhere in production code (panics on Err/None!).",
              "Skip testing edge cases and assume defaults handle Error Handling: Option, Result & ?",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use .expect(\"context\") only where failure is truly impossible, or propagate with ?."
          }
        ]
      },
      {
        "title": "11. Collections: Vec, HashMap & Iterators",
        "summary": "Process Vec<T> and HashMap<K, V> with zero-cost iterator chains.",
        "lessons": [
          {
            "title": "Collections: Vec, HashMap & Iterators",
            "overview": "Process Vec<T> and HashMap<K, V> with zero-cost iterator chains.",
            "why": "Collections: Vec, HashMap & Iterators is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: entry().or_insert() inserts or updates in a single map lookup!",
            "steps": [
              "Start with the core goal: Process Vec<T> and HashMap<K, V> with zero-cost iterator chains.",
              "Study the standard syntax pattern (`use std::collections::HashMap;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"rust\": 1}`).",
              "Avoid common pitfalls (Collecting intermediate Vecs inside iterator chains needlessly), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use std::collections::HashMap;",
            "examples": [
              {
                "title": "Collections: Vec, HashMap & Iterators — Simple Example",
                "lang": "Rust",
                "code": "use std::collections::HashMap;\nfn main() {\n    let mut m = HashMap::new();\n    *m.entry(\"rust\").or_insert(0) += 1;\n    println!(\"{:?}\", m);\n}",
                "output": "{\"rust\": 1}",
                "lineByLine": [
                  "Line 1 (`use std::collections::HashMap;`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`fn main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`let mut m = HashMap::new();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (Comment): m.entry(\"rust\").or_insert(0) += 1;",
                  "Line 5 (`println!(\"{:?}\", m);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: entry().or_insert() inserts or updates in a single map lookup!"
                ]
              }
            ],
            "useCases": [
              "Applying Collections: Vec, HashMap & Iterators in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Collecting intermediate Vecs inside iterator chains needlessly. Fix: Chain .iter().filter(...).map(...).collect() cleanly."
            ],
            "bestPractices": [
              "Chain .iter().filter(...).map(...).collect() cleanly."
            ],
            "recap": "Collections: Vec, HashMap & Iterators lets you process vec<t> and hashmap<k, v> with zero-cost iterator chains in Rust. Key rule to remember: Chain .iter().filter(...).map(...).collect() cleanly.",
            "practice": "Sum a Vec<i32> v using iterators.",
            "solution": "v.iter().sum::<i32>()"
          }
        ],
        "practicalTask": {
          "title": "Collections: Vec, HashMap & Iterators Practice",
          "goal": "Experiment with Collections: Vec, HashMap & Iterators in Rust.",
          "steps": [
            "Read the lesson overview and trace how Collections: Vec, HashMap & Iterators behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use std::collections::HashMap;\nfn main() {\n    let mut m = HashMap::new();\n    *m.entry(\"rust\").or_insert(0) += 1;\n    println!(\"{:?}\", m);\n}",
          "expected": "{\"rust\": 1}"
        },
        "quiz": [
          {
            "q": "In Rust (Collections: Vec, HashMap & Iterators), which practice should you follow to avoid common mistakes?",
            "options": [
              "Chain .iter().filter(...).map(...).collect() cleanly.",
              "Collecting intermediate Vecs inside iterator chains needlessly.",
              "Skip testing edge cases and assume defaults handle Collections: Vec, HashMap & Iterators",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Chain .iter().filter(...).map(...).collect() cleanly."
          }
        ]
      },
      {
        "title": "12. Generics & Traits",
        "summary": "Share behavior across types using trait bounds (<T: Display>).",
        "lessons": [
          {
            "title": "Generics & Traits",
            "overview": "Share behavior across types using trait bounds (<T: Display>).",
            "why": "Generics & Traits is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Traits give Rust polymorphism with static dispatch speed (zero vtable unless dyn Trait).",
            "steps": [
              "Start with the core goal: Share behavior across types using trait bounds (<T: Display>).",
              "Study the standard syntax pattern (`trait Named { fn name(&self) -> &str; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Rust`).",
              "Avoid common pitfalls (Over-engineering generic lifetimes before concrete types are clear), then try the Practice Exercise below before moving on."
            ],
            "syntax": "trait Named { fn name(&self) -> &str; }",
            "examples": [
              {
                "title": "Generics & Traits — Simple Example",
                "lang": "Rust",
                "code": "trait Named { fn name(&self) -> &str; }\nstruct Lang; impl Named for Lang { fn name(&self) -> &str { \"Rust\" } }\nfn show(x: &impl Named) { println!(\"{}\", x.name()); }\nfn main() { show(&Lang); }",
                "output": "Rust",
                "lineByLine": [
                  "Line 1 (`trait Named { fn name(&self) -> &str; }`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`struct Lang; impl Named for Lang { fn name(&self) -> &str { \"Rust\" } }`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`fn show(x: &impl Named) { println!(\"{}\", x.name()); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`fn main() { show(&Lang); }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Traits give Rust polymorphism with static dispatch speed (zero vtable unless dyn Trait)."
                ]
              }
            ],
            "useCases": [
              "Applying Generics & Traits in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Over-engineering generic lifetimes before concrete types are clear. Fix: Start with concrete types, then generalize with traits where duplicated."
            ],
            "bestPractices": [
              "Start with concrete types, then generalize with traits where duplicated."
            ],
            "recap": "Generics & Traits lets you share behavior across types using trait bounds (<t: display>) in Rust. Key rule to remember: Start with concrete types, then generalize with traits where duplicated.",
            "practice": "Standard trait for human-readable {} formatting?",
            "solution": "std::fmt::Display"
          }
        ],
        "practicalTask": {
          "title": "Generics & Traits Practice",
          "goal": "Experiment with Generics & Traits in Rust.",
          "steps": [
            "Read the lesson overview and trace how Generics & Traits behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "trait Named { fn name(&self) -> &str; }\nstruct Lang; impl Named for Lang { fn name(&self) -> &str { \"Rust\" } }\nfn show(x: &impl Named) { println!(\"{}\", x.name()); }\nfn main() { show(&Lang); }",
          "expected": "Rust"
        },
        "quiz": [
          {
            "q": "In Rust (Generics & Traits), which practice should you follow to avoid common mistakes?",
            "options": [
              "Start with concrete types, then generalize with traits where duplicated.",
              "Over-engineering generic lifetimes before concrete types are clear.",
              "Skip testing edge cases and assume defaults handle Generics & Traits",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Start with concrete types, then generalize with traits where duplicated."
          }
        ]
      },
      {
        "title": "13. Lifetimes Basics ('a)",
        "summary": "Help the borrow checker relate input and output reference scopes.",
        "lessons": [
          {
            "title": "Lifetimes Basics ('a)",
            "overview": "Help the borrow checker relate input and output reference scopes.",
            "why": "Lifetimes Basics ('a) is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 'a guarantees the returned reference stays valid as long as both inputs.",
            "steps": [
              "Start with the core goal: Help the borrow checker relate input and output reference scopes.",
              "Study the standard syntax pattern (`fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`rust`).",
              "Avoid common pitfalls (Fighting lifetimes by storing references inside structs prematurely—own String instead!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {",
            "examples": [
              {
                "title": "Lifetimes Basics ('a) — Simple Example",
                "lang": "Rust",
                "code": "fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\nfn main() { println!(\"{}\", longer(\"hi\", \"rust\")); }",
                "output": "rust",
                "lineByLine": [
                  "Line 1 (`fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`if a.len() >= b.len() { a } else { b }`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`fn main() { println!(\"{}\", longer(\"hi\", \"rust\")); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: 'a guarantees the returned reference stays valid as long as both inputs."
                ]
              }
            ],
            "useCases": [
              "Applying Lifetimes Basics ('a) in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Fighting lifetimes by storing references inside structs prematurely—own String instead!"
            ],
            "bestPractices": [
              "Own data in structs when learning; use lifetimes on fast helper functions."
            ],
            "recap": "Lifetimes Basics ('a) lets you help the borrow checker relate input and output reference scopes in Rust. Key rule to remember: Own data in structs when learning; use lifetimes on fast helper functions.",
            "practice": "Static lifetime for string literals?",
            "solution": "'static"
          }
        ],
        "practicalTask": {
          "title": "Lifetimes Basics ('a) Practice",
          "goal": "Experiment with Lifetimes Basics ('a) in Rust.",
          "steps": [
            "Read the lesson overview and trace how Lifetimes Basics ('a) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\nfn main() { println!(\"{}\", longer(\"hi\", \"rust\")); }",
          "expected": "rust"
        },
        "quiz": [
          {
            "q": "In Rust (Lifetimes Basics ('a)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Own data in structs when learning; use lifetimes on fast helper functions.",
              "Fighting lifetimes by storing references inside structs prematurely—own String instead!",
              "Skip testing edge cases and assume defaults handle Lifetimes Basics ('a)",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Own data in structs when learning; use lifetimes on fast helper functions."
          }
        ]
      },
      {
        "title": "14. Modules, Crates & Cargo Testing",
        "summary": "Organize code into mod submodules and run cargo test.",
        "lessons": [
          {
            "title": "Modules, Crates & Cargo Testing",
            "overview": "Organize code into mod submodules and run cargo test.",
            "why": "Modules, Crates & Cargo Testing is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Unit tests live right beside code in #[cfg(test)] mod tests.",
            "steps": [
              "Start with the core goal: Organize code into mod submodules and run cargo test.",
              "Study the standard syntax pattern (`#[cfg(test)]`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run cargo test`).",
              "Avoid common pitfalls (Leaving unused warnings unaddressed), then try the Practice Exercise below before moving on."
            ],
            "syntax": "#[cfg(test)]",
            "examples": [
              {
                "title": "Modules, Crates & Cargo Testing — Simple Example",
                "lang": "Rust",
                "code": "#[cfg(test)]\nmod tests { #[test] fn works() { assert_eq!(2 + 2, 4); } }\nfn main() { println!(\"Run cargo test\"); }",
                "output": "Run cargo test",
                "lineByLine": [
                  "Line 1 (Comment): [cfg(test)]",
                  "Line 2 (`mod tests { #[test] fn works() { assert_eq!(2 + 2, 4); } }`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`fn main() { println!(\"Run cargo test\"); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Unit tests live right beside code in #[cfg(test)] mod tests."
                ]
              }
            ],
            "useCases": [
              "Applying Modules, Crates & Cargo Testing in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Leaving unused warnings unaddressed. Fix: Run cargo test and cargo clippy in CI."
            ],
            "bestPractices": [
              "Run cargo test and cargo clippy in CI."
            ],
            "recap": "Modules, Crates & Cargo Testing lets you organize code into mod submodules and run cargo test in Rust. Key rule to remember: Run cargo test and cargo clippy in CI.",
            "practice": "Macro asserting equality in Rust tests?",
            "solution": "assert_eq!(a, b);"
          }
        ],
        "practicalTask": {
          "title": "Modules, Crates & Cargo Testing Practice",
          "goal": "Experiment with Modules, Crates & Cargo Testing in Rust.",
          "steps": [
            "Read the lesson overview and trace how Modules, Crates & Cargo Testing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "#[cfg(test)]\nmod tests { #[test] fn works() { assert_eq!(2 + 2, 4); } }\nfn main() { println!(\"Run cargo test\"); }",
          "expected": "Run cargo test"
        },
        "quiz": [
          {
            "q": "In Rust (Modules, Crates & Cargo Testing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run cargo test and cargo clippy in CI.",
              "Leaving unused warnings unaddressed.",
              "Skip testing edge cases and assume defaults handle Modules, Crates & Cargo Testing",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run cargo test and cargo clippy in CI."
          }
        ]
      },
      {
        "title": "15. Fearless Concurrency (Threads & Channels)",
        "summary": "Spawn threads safely—Send/Sync prevent data races at compile time.",
        "lessons": [
          {
            "title": "Fearless Concurrency (Threads & Channels)",
            "overview": "Spawn threads safely—Send/Sync prevent data races at compile time.",
            "why": "Fearless Concurrency (Threads & Channels) is an essential building block in Rust. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Rust refuses to compile unsynchronized mutable sharing across threads!",
            "steps": [
              "Start with the core goal: Spawn threads safely—Send/Sync prevent data races at compile time.",
              "Study the standard syntax pattern (`use std::thread;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Result: 42`).",
              "Avoid common pitfalls (Sharing a plain Rc<T> across threads (use Arc<Mutex<T>> for threads)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use std::thread;",
            "examples": [
              {
                "title": "Fearless Concurrency (Threads & Channels) — Simple Example",
                "lang": "Rust",
                "code": "use std::thread;\nfn main() {\n    let h = thread::spawn(|| 21 * 2);\n    println!(\"Result: {}\", h.join().unwrap());\n}",
                "output": "Result: 42",
                "lineByLine": [
                  "Line 1 (`use std::thread;`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`fn main() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`let h = thread::spawn(|| 21 * 2);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`println!(\"Result: {}\", h.join().unwrap());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Rust step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Rust refuses to compile unsynchronized mutable sharing across threads!"
                ]
              }
            ],
            "useCases": [
              "Applying Fearless Concurrency (Threads & Channels) in day-to-day Rust development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Sharing a plain Rc<T> across threads (use Arc<Mutex<T>> for threads)."
            ],
            "bestPractices": [
              "Prefer message channels (std::sync::mpsc) before shared Mutexes."
            ],
            "recap": "Fearless Concurrency (Threads & Channels) lets you spawn threads safely—send/sync prevent data races at compile time in Rust. Key rule to remember: Prefer message channels (std::sync::mpsc) before shared Mutexes.",
            "practice": "Thread-safe reference-counted pointer in Rust?",
            "solution": "std::sync::Arc<T>"
          }
        ],
        "practicalTask": {
          "title": "Fearless Concurrency (Threads & Channels) Practice",
          "goal": "Experiment with Fearless Concurrency (Threads & Channels) in Rust.",
          "steps": [
            "Read the lesson overview and trace how Fearless Concurrency (Threads & Channels) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use std::thread;\nfn main() {\n    let h = thread::spawn(|| 21 * 2);\n    println!(\"Result: {}\", h.join().unwrap());\n}",
          "expected": "Result: 42"
        },
        "quiz": [
          {
            "q": "In Rust (Fearless Concurrency (Threads & Channels)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer message channels (std::sync::mpsc) before shared Mutexes.",
              "Sharing a plain Rc<T> across threads (use Arc<Mutex<T>> for threads).",
              "Skip testing edge cases and assume defaults handle Fearless Concurrency (Threads & Channels)",
              "Copy code blindly without checking Rust output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer message channels (std::sync::mpsc) before shared Mutexes."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Fast Grep-Lite CLI in Rust",
        "difficulty": "Advanced",
        "description": "Build a command-line text searcher reading files via std::fs and printing matching lines with line numbers.",
        "skills": [
          "Cargo",
          "Result Error Handling",
          "Iterators",
          "Slices"
        ],
        "requirements": [
          "Read query and filename from std::env::args.",
          "Propagate I/O errors cleanly with ?."
        ],
        "setup": "cargo new minireader",
        "plan": [
          "Parse args cleanly.",
          "Read file with fs::read_to_string(&path)?.",
          "Filter lines with .enumerate()."
        ],
        "starterCode": "for (idx, line) in contents.lines().enumerate() { if line.contains(query) { println!(\"{}:{}\", idx+1, line); } }",
        "explanation": "contents.lines() iterates lazily over zero-copy &str slices.",
        "expectedResult": "Blazing-fast native text search binary.",
        "extensions": [
          "Add --ignore-case flag."
        ]
      }
    ]
  },
  "kotlin": {
    "id": "kotlin",
    "title": "Kotlin",
    "category": "Programming Languages",
    "difficulty": "Intermediate",
    "intro": "Kotlin is a concise, null-safe JVM and multiplatform language—the official primary language for modern Android app development.",
    "prerequisites": [
      "Basic programming logic"
    ],
    "outcomes": [
      "Prevent NullPointerExceptions with nullable types (?.) and Elvis (?:)",
      "Model data cleanly with data class",
      "Write concise Android/backend logic"
    ],
    "modules": [
      {
        "title": "1. Kotlin Setup & Entry Point",
        "summary": "Write concise, expressive JVM/Android code with fun main().",
        "lessons": [
          {
            "title": "Kotlin Setup & Entry Point",
            "overview": "Write concise, expressive JVM/Android code with fun main().",
            "why": "Kotlin Setup & Entry Point is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Zero boilerplate class wrapper needed for entry points or scripts.",
            "steps": [
              "Start with the core goal: Write concise, expressive JVM/Android code with fun main().",
              "Study the standard syntax pattern (`fun main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Kotlin!`).",
              "Avoid common pitfalls (Putting semicolons everywhere out of Java habit (optional in Kotlin)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fun main() {",
            "examples": [
              {
                "title": "Kotlin Setup & Entry Point — Simple Example",
                "lang": "Kotlin",
                "code": "fun main() {\n    println(\"Hello, Kotlin!\")\n}",
                "output": "Hello, Kotlin!",
                "lineByLine": [
                  "Line 1 (`fun main() {`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`println(\"Hello, Kotlin!\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`}`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Zero boilerplate class wrapper needed for entry points or scripts."
                ]
              }
            ],
            "useCases": [
              "Applying Kotlin Setup & Entry Point in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Putting semicolons everywhere out of Java habit (optional in Kotlin). Fix: Use IntelliJ IDEA or Android Studio."
            ],
            "bestPractices": [
              "Use IntelliJ IDEA or Android Studio."
            ],
            "recap": "Kotlin Setup & Entry Point lets you write concise, expressive jvm/android code with fun main() in Kotlin. Key rule to remember: Use IntelliJ IDEA or Android Studio.",
            "practice": "Print interpolated variable name.",
            "solution": "println(\"Hi $name\")"
          }
        ],
        "practicalTask": {
          "title": "Kotlin Setup & Entry Point Practice",
          "goal": "Experiment with Kotlin Setup & Entry Point in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Kotlin Setup & Entry Point behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fun main() {\n    println(\"Hello, Kotlin!\")\n}",
          "expected": "Hello, Kotlin!"
        },
        "quiz": [
          {
            "q": "In Kotlin (Kotlin Setup & Entry Point), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use IntelliJ IDEA or Android Studio.",
              "Putting semicolons everywhere out of Java habit (optional in Kotlin).",
              "Skip testing edge cases and assume defaults handle Kotlin Setup & Entry Point",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use IntelliJ IDEA or Android Studio."
          }
        ]
      },
      {
        "title": "2. val, var & Null Safety",
        "summary": "Eliminate NullPointerException with ?, ?., and ?:.",
        "lessons": [
          {
            "title": "val vs var & Nullable Types (?)",
            "overview": "Kotlin distinguishes non-null String from nullable String?, forcing safe handling via ?. and ?:.",
            "why": "NullPointerExceptions are one of the top crashes in Java/Android; Kotlin catches them at compile time.",
            "steps": [
              "Prefer val (immutable) over var.",
              "Use ?. safe calls and ?: Elvis fallback.",
              "Declare models with data class."
            ],
            "syntax": "val len = name?.length ?: 0",
            "examples": [
              {
                "title": "Data Class & Safe Call",
                "lang": "Kotlin",
                "code": "data class Course(val title: String, val hours: Int)\n\nfun formatLabel(tag: String?): String = tag?.uppercase() ?: \"GENERAL\"\n\nfun main() {\n    val c = Course(\"Kotlin Android\", 14)\n    println(\"${c.title} [${formatLabel(null)}]\")\n}",
                "output": "Kotlin Android [GENERAL]",
                "lineByLine": [
                  "Line 1 (`data class Course(val title: String, val hours: Int)`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`fun formatLabel(tag: String?): String = tag?.uppercase() ?: \"GENERAL\"`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`fun main() {`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`val c = Course(\"Kotlin Android\", 14)`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`println(\"${c.title} [${formatLabel(null)}]\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 6 (`}`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: data class auto-generates equals, hashCode, toString, and copy."
                ]
              }
            ],
            "useCases": [
              "Applying val vs var & Nullable Types (?) in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Overusing !! (not-null assertion) which crashes if the value is actually null. Fix: Use val by default and avoid !! unless an invariant is proven."
            ],
            "bestPractices": [
              "Use val by default and avoid !! unless an invariant is proven."
            ],
            "recap": "Kotlin brings null safety and concise data classes to Android and JVM development.",
            "practice": "Write a Kotlin filter on listOf(1, 2, 3, 4) keeping even numbers.",
            "solution": "println(listOf(1, 2, 3, 4).filter { it % 2 == 0 })"
          }
        ],
        "practicalTask": {
          "title": "val, var & Null Safety Mini-Task",
          "goal": "Practice val, var & Null Safety in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how val vs var & Nullable Types (?) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "data class Course(val title: String, val hours: Int)\n\nfun formatLabel(tag: String?): String = tag?.uppercase() ?: \"GENERAL\"\n\nfun main() {\n    val c = Course(\"Kotlin Android\", 14)\n    println(\"${c.title} [${formatLabel(null)}]\")\n}",
          "expected": "Kotlin Android [GENERAL]"
        },
        "quiz": [
          {
            "q": "In Kotlin (val, var & Null Safety), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use val by default and avoid !! unless an invariant is proven.",
              "Overusing !! (not-null assertion) which crashes if the value is actually null.",
              "Skip testing edge cases and assume defaults handle val, var & Null Safety",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use val by default and avoid !! unless an invariant is proven."
          }
        ]
      },
      {
        "title": "3. Basic Types, Strings & Templates",
        "summary": "Work cleanly with Int, Double, Boolean, and multiline strings.",
        "lessons": [
          {
            "title": "Basic Types, Strings & Templates",
            "overview": "Work cleanly with Int, Double, Boolean, and multiline strings.",
            "why": "Basic Types, Strings & Templates is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Use ${expr} whenever interpolating expressions or properties.",
            "steps": [
              "Start with the core goal: Work cleanly with Int, Double, Boolean, and multiline strings.",
              "Study the standard syntax pattern (`val course = \"Kotlin\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Kotlin takes 720 mins`).",
              "Avoid common pitfalls (Numeric widening isn't implicit (Int doesn't auto-convert to Long—call .toLong())), then try the Practice Exercise below before moving on."
            ],
            "syntax": "val course = \"Kotlin\"",
            "examples": [
              {
                "title": "Basic Types, Strings & Templates — Simple Example",
                "lang": "Kotlin",
                "code": "val course = \"Kotlin\"\nval hours = 12\nprintln(\"$course takes ${hours * 60} mins\")",
                "output": "Kotlin takes 720 mins",
                "lineByLine": [
                  "Line 1 (`val course = \"Kotlin\"`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`val hours = 12`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`println(\"$course takes ${hours * 60} mins\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Use ${expr} whenever interpolating expressions or properties."
                ]
              }
            ],
            "useCases": [
              "Applying Basic Types, Strings & Templates in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Numeric widening isn't implicit (Int doesn't auto-convert to Long—call .toLong()). Fix: Prefer immutable val everywhere possible."
            ],
            "bestPractices": [
              "Prefer immutable val everywhere possible."
            ],
            "recap": "Basic Types, Strings & Templates lets you work cleanly with int, double, boolean, and multiline strings in Kotlin. Key rule to remember: Prefer immutable val everywhere possible.",
            "practice": "Convert Int x to Double.",
            "solution": "x.toDouble()"
          }
        ],
        "practicalTask": {
          "title": "Basic Types, Strings & Templates Practice",
          "goal": "Experiment with Basic Types, Strings & Templates in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Basic Types, Strings & Templates behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "val course = \"Kotlin\"\nval hours = 12\nprintln(\"$course takes ${hours * 60} mins\")",
          "expected": "Kotlin takes 720 mins"
        },
        "quiz": [
          {
            "q": "In Kotlin (Basic Types, Strings & Templates), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer immutable val everywhere possible.",
              "Numeric widening isn't implicit (Int doesn't auto-convert to Long—call .toLong()).",
              "Skip testing edge cases and assume defaults handle Basic Types, Strings & Templates",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer immutable val everywhere possible."
          }
        ]
      },
      {
        "title": "4. Control Flow: if & when Expressions",
        "summary": "Use if and when as clean value-returning expressions.",
        "lessons": [
          {
            "title": "Control Flow: if & when Expressions",
            "overview": "Use if and when as clean value-returning expressions.",
            "why": "Control Flow: if & when Expressions is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: when replaces switch and supports ranges (in 1..10) and type checks (is String).",
            "steps": [
              "Start with the core goal: Use if and when as clean value-returning expressions.",
              "Study the standard syntax pattern (`val score = 88`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`B`).",
              "Avoid common pitfalls (Omitting else when using 'when' as an expression), then try the Practice Exercise below before moving on."
            ],
            "syntax": "val score = 88",
            "examples": [
              {
                "title": "Control Flow: if & when Expressions — Simple Example",
                "lang": "Kotlin",
                "code": "val score = 88\nval tier = when {\n    score >= 90 -> \"A\"\n    score >= 75 -> \"B\"\n    else -> \"C\"\n}\nprintln(tier)",
                "output": "B",
                "lineByLine": [
                  "Line 1 (`val score = 88`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`val tier = when {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`score >= 90 -> \"A\"`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`score >= 75 -> \"B\"`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`else -> \"C\"`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 6 (`}`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: when replaces switch and supports ranges (in 1..10) and type checks (is String)."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow: if & when Expressions in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Omitting else when using 'when' as an expression. Fix: Use 'when' with sealed classes/enums for exhaustive checks."
            ],
            "bestPractices": [
              "Use 'when' with sealed classes/enums for exhaustive checks."
            ],
            "recap": "Control Flow: if & when Expressions lets you use if and when as clean value-returning expressions in Kotlin. Key rule to remember: Use 'when' with sealed classes/enums for exhaustive checks.",
            "practice": "Check if x is between 1 and 10.",
            "solution": "if (x in 1..10)"
          }
        ],
        "practicalTask": {
          "title": "Control Flow: if & when Expressions Practice",
          "goal": "Experiment with Control Flow: if & when Expressions in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Control Flow: if & when Expressions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "val score = 88\nval tier = when {\n    score >= 90 -> \"A\"\n    score >= 75 -> \"B\"\n    else -> \"C\"\n}\nprintln(tier)",
          "expected": "B"
        },
        "quiz": [
          {
            "q": "In Kotlin (Control Flow: if & when Expressions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'when' with sealed classes/enums for exhaustive checks.",
              "Omitting else when using 'when' as an expression.",
              "Skip testing edge cases and assume defaults handle Control Flow: if & when Expressions",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'when' with sealed classes/enums for exhaustive checks."
          }
        ]
      },
      {
        "title": "5. Loops & Ranges (1..5, downTo, step)",
        "summary": "Iterate ranges and collections cleanly with indices.",
        "lessons": [
          {
            "title": "Loops & Ranges (1..5, downTo, step)",
            "overview": "Iterate ranges and collections cleanly with indices.",
            "why": "Loops & Ranges (1..5, downTo, step) is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: until (0 until 5) excludes the upper bound cleanly for indices.",
            "steps": [
              "Start with the core goal: Iterate ranges and collections cleanly with indices.",
              "Study the standard syntax pattern (`for (i in 1..5 step 2) print(\"$i \")`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1 3 5`).",
              "Avoid common pitfalls (Writing 0..list.size instead of 0 until list.size (or list.indices)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "for (i in 1..5 step 2) print(\"$i \")",
            "examples": [
              {
                "title": "Loops & Ranges (1..5, downTo, step) — Simple Example",
                "lang": "Kotlin",
                "code": "for (i in 1..5 step 2) print(\"$i \")",
                "output": "1 3 5",
                "lineByLine": [
                  "Line 1 (`for (i in 1..5 step 2) print(\"$i \")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: until (0 until 5) excludes the upper bound cleanly for indices."
                ]
              }
            ],
            "useCases": [
              "Applying Loops & Ranges (1..5, downTo, step) in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing 0..list.size instead of 0 until list.size (or list.indices)."
            ],
            "bestPractices": [
              "Prefer .forEachIndexed or for ((i, v) in list.withIndex())."
            ],
            "recap": "Loops & Ranges (1..5, downTo, step) lets you iterate ranges and collections cleanly with indices in Kotlin. Key rule to remember: Prefer .forEachIndexed or for ((i, v) in list.withIndex()).",
            "practice": "Loop 5 down to 1.",
            "solution": "for (i in 5 downTo 1) println(i)"
          }
        ],
        "practicalTask": {
          "title": "Loops & Ranges (1..5, downTo, step) Practice",
          "goal": "Experiment with Loops & Ranges (1..5, downTo, step) in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Loops & Ranges (1..5, downTo, step) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "for (i in 1..5 step 2) print(\"$i \")",
          "expected": "1 3 5"
        },
        "quiz": [
          {
            "q": "In Kotlin (Loops & Ranges (1..5, downTo, step)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer .forEachIndexed or for ((i, v) in list.withIndex()).",
              "Writing 0..list.size instead of 0 until list.size (or list.indices).",
              "Skip testing edge cases and assume defaults handle Loops & Ranges (1..5, downTo, step)",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer .forEachIndexed or for ((i, v) in list.withIndex())."
          }
        ]
      },
      {
        "title": "6. Functions, Default & Named Args",
        "summary": "Eliminate overloaded wrapper functions with default arguments.",
        "lessons": [
          {
            "title": "Functions, Default & Named Args",
            "overview": "Eliminate overloaded wrapper functions with default arguments.",
            "why": "Functions, Default & Named Args is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Single-expression functions use '=' cleanly.",
            "steps": [
              "Start with the core goal: Eliminate overloaded wrapper functions with default arguments.",
              "Study the standard syntax pattern (`fun tag(text: String, upper: Boolean = false) = if (upper) text.uppercase() else text`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`KOTLIN`).",
              "Avoid common pitfalls (Confusing positional order on boolean flags—use named arguments!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fun tag(text: String, upper: Boolean = false) = if (upper) text.uppercase() else text",
            "examples": [
              {
                "title": "Functions, Default & Named Args — Simple Example",
                "lang": "Kotlin",
                "code": "fun tag(text: String, upper: Boolean = false) = if (upper) text.uppercase() else text\nprintln(tag(\"kotlin\", upper = true))",
                "output": "KOTLIN",
                "lineByLine": [
                  "Line 1 (`fun tag(text: String, upper: Boolean = false) = if (upper) text.uppercase() else text`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`println(tag(\"kotlin\", upper = true))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Single-expression functions use '=' cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Functions, Default & Named Args in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Confusing positional order on boolean flags—use named arguments!"
            ],
            "bestPractices": [
              "Pass named arguments like upper = true for clarity."
            ],
            "recap": "Functions, Default & Named Args lets you eliminate overloaded wrapper functions with default arguments in Kotlin. Key rule to remember: Pass named arguments like upper = true for clarity.",
            "practice": "Write single-expression add(a: Int, b: Int).",
            "solution": "fun add(a: Int, b: Int) = a + b"
          }
        ],
        "practicalTask": {
          "title": "Functions, Default & Named Args Practice",
          "goal": "Experiment with Functions, Default & Named Args in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Functions, Default & Named Args behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fun tag(text: String, upper: Boolean = false) = if (upper) text.uppercase() else text\nprintln(tag(\"kotlin\", upper = true))",
          "expected": "KOTLIN"
        },
        "quiz": [
          {
            "q": "In Kotlin (Functions, Default & Named Args), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pass named arguments like upper = true for clarity.",
              "Confusing positional order on boolean flags—use named arguments!",
              "Skip testing edge cases and assume defaults handle Functions, Default & Named Args",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pass named arguments like upper = true for clarity."
          }
        ]
      },
      {
        "title": "7. Classes, Properties & Constructors",
        "summary": "Declare concise classes with primary constructor val/var properties.",
        "lessons": [
          {
            "title": "Classes, Properties & Constructors",
            "overview": "Declare concise classes with primary constructor val/var properties.",
            "why": "Classes, Properties & Constructors is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Kotlin generates getters/setters automatically—no manual getName() needed.",
            "steps": [
              "Start with the core goal: Declare concise classes with primary constructor val/var properties.",
              "Study the standard syntax pattern (`class User(val name: String, var points: Int = 0)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha: 10`).",
              "Avoid common pitfalls (Writing Java-style get/set boilerplate manually), then try the Practice Exercise below before moving on."
            ],
            "syntax": "class User(val name: String, var points: Int = 0)",
            "examples": [
              {
                "title": "Classes, Properties & Constructors — Simple Example",
                "lang": "Kotlin",
                "code": "class User(val name: String, var points: Int = 0)\nval u = User(\"Asha\", 10)\nprintln(\"${u.name}: ${u.points}\")",
                "output": "Asha: 10",
                "lineByLine": [
                  "Line 1 (`class User(val name: String, var points: Int = 0)`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`val u = User(\"Asha\", 10)`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`println(\"${u.name}: ${u.points}\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Kotlin generates getters/setters automatically—no manual getName() needed."
                ]
              }
            ],
            "useCases": [
              "Applying Classes, Properties & Constructors in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing Java-style get/set boilerplate manually. Fix: Keep properties val unless mutation is required."
            ],
            "bestPractices": [
              "Keep properties val unless mutation is required."
            ],
            "recap": "Classes, Properties & Constructors lets you declare concise classes with primary constructor val/var properties in Kotlin. Key rule to remember: Keep properties val unless mutation is required.",
            "practice": "Add an init validation block.",
            "solution": "init { require(points >= 0) }"
          }
        ],
        "practicalTask": {
          "title": "Classes, Properties & Constructors Practice",
          "goal": "Experiment with Classes, Properties & Constructors in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Classes, Properties & Constructors behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "class User(val name: String, var points: Int = 0)\nval u = User(\"Asha\", 10)\nprintln(\"${u.name}: ${u.points}\")",
          "expected": "Asha: 10"
        },
        "quiz": [
          {
            "q": "In Kotlin (Classes, Properties & Constructors), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep properties val unless mutation is required.",
              "Writing Java-style get/set boilerplate manually.",
              "Skip testing edge cases and assume defaults handle Classes, Properties & Constructors",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep properties val unless mutation is required."
          }
        ]
      },
      {
        "title": "8. Data Classes, copy() & Destructuring",
        "summary": "Model records in 1 line with data class.",
        "lessons": [
          {
            "title": "Data Classes, copy() & Destructuring",
            "overview": "Model records in 1 line with data class.",
            "why": "Data Classes, copy() & Destructuring is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: copy() makes immutable state updates effortless in Android/Compose.",
            "steps": [
              "Start with the core goal: Model records in 1 line with data class.",
              "Study the standard syntax pattern (`data class Item(val id: Int, val done: Boolean = false)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Item(id=1, done=true)`).",
              "Avoid common pitfalls (Putting mutable vars inside data classes used as Map keys), then try the Practice Exercise below before moving on."
            ],
            "syntax": "data class Item(val id: Int, val done: Boolean = false)",
            "examples": [
              {
                "title": "Data Classes, copy() & Destructuring — Simple Example",
                "lang": "Kotlin",
                "code": "data class Item(val id: Int, val done: Boolean = false)\nval a = Item(1)\nval b = a.copy(done = true)\nprintln(b)",
                "output": "Item(id=1, done=true)",
                "lineByLine": [
                  "Line 1 (`data class Item(val id: Int, val done: Boolean = false)`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`val a = Item(1)`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`val b = a.copy(done = true)`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`println(b)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: copy() makes immutable state updates effortless in Android/Compose."
                ]
              }
            ],
            "useCases": [
              "Applying Data Classes, copy() & Destructuring in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Putting mutable vars inside data classes used as Map keys. Fix: Keep data class properties val."
            ],
            "bestPractices": [
              "Keep data class properties val."
            ],
            "recap": "Data Classes, copy() & Destructuring lets you model records in 1 line with data class in Kotlin. Key rule to remember: Keep data class properties val.",
            "practice": "Destructure id and done from Item.",
            "solution": "val (id, done) = item"
          }
        ],
        "practicalTask": {
          "title": "Data Classes, copy() & Destructuring Practice",
          "goal": "Experiment with Data Classes, copy() & Destructuring in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Data Classes, copy() & Destructuring behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "data class Item(val id: Int, val done: Boolean = false)\nval a = Item(1)\nval b = a.copy(done = true)\nprintln(b)",
          "expected": "Item(id=1, done=true)"
        },
        "quiz": [
          {
            "q": "In Kotlin (Data Classes, copy() & Destructuring), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep data class properties val.",
              "Putting mutable vars inside data classes used as Map keys.",
              "Skip testing edge cases and assume defaults handle Data Classes, copy() & Destructuring",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep data class properties val."
          }
        ]
      },
      {
        "title": "9. Inheritance, Interfaces & Sealed Classes",
        "summary": "Restrict class hierarchies cleanly with sealed class / sealed interface.",
        "lessons": [
          {
            "title": "Inheritance, Interfaces & Sealed Classes",
            "overview": "Restrict class hierarchies cleanly with sealed class / sealed interface.",
            "why": "Inheritance, Interfaces & Sealed Classes is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Classes are final by default—mark open only when inheritance is intended.",
            "steps": [
              "Start with the core goal: Restrict class hierarchies cleanly with sealed class / sealed interface.",
              "Study the standard syntax pattern (`sealed interface UiState { data object Loading : UiState; data class Ready(val n: Int) : UiState }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Ready(n=5)`).",
              "Avoid common pitfalls (Forgetting 'open' when trying to subclass a plain class), then try the Practice Exercise below before moving on."
            ],
            "syntax": "sealed interface UiState { data object Loading : UiState; data class Ready(val n: Int) : UiState }",
            "examples": [
              {
                "title": "Inheritance, Interfaces & Sealed Classes — Simple Example",
                "lang": "Kotlin",
                "code": "sealed interface UiState { data object Loading : UiState; data class Ready(val n: Int) : UiState }\nval s: UiState = UiState.Ready(5)\nprintln(s)",
                "output": "Ready(n=5)",
                "lineByLine": [
                  "Line 1 (`sealed interface UiState { data object Loading : UiState; data class Ready(val n: Int) : UiState }`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`val s: UiState = UiState.Ready(5)`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`println(s)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Classes are final by default—mark open only when inheritance is intended."
                ]
              }
            ],
            "useCases": [
              "Applying Inheritance, Interfaces & Sealed Classes in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting 'open' when trying to subclass a plain class. Fix: Use sealed interfaces with when for exhaustive UI states."
            ],
            "bestPractices": [
              "Use sealed interfaces with when for exhaustive UI states."
            ],
            "recap": "Inheritance, Interfaces & Sealed Classes lets you restrict class hierarchies cleanly with sealed class / sealed interface in Kotlin. Key rule to remember: Use sealed interfaces with when for exhaustive UI states.",
            "practice": "Check type safely without casting.",
            "solution": "if (s is UiState.Ready) println(s.n)"
          }
        ],
        "practicalTask": {
          "title": "Inheritance, Interfaces & Sealed Classes Practice",
          "goal": "Experiment with Inheritance, Interfaces & Sealed Classes in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Inheritance, Interfaces & Sealed Classes behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "sealed interface UiState { data object Loading : UiState; data class Ready(val n: Int) : UiState }\nval s: UiState = UiState.Ready(5)\nprintln(s)",
          "expected": "Ready(n=5)"
        },
        "quiz": [
          {
            "q": "In Kotlin (Inheritance, Interfaces & Sealed Classes), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use sealed interfaces with when for exhaustive UI states.",
              "Forgetting 'open' when trying to subclass a plain class.",
              "Skip testing edge cases and assume defaults handle Inheritance, Interfaces & Sealed Classes",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use sealed interfaces with when for exhaustive UI states."
          }
        ]
      },
      {
        "title": "10. Collections: List, Set, Map & Lambdas",
        "summary": "Filter, map, and group using concise collection operators.",
        "lessons": [
          {
            "title": "Collections: List, Set, Map & Lambdas",
            "overview": "Filter, map, and group using concise collection operators.",
            "why": "Collections: List, Set, Map & Lambdas is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: listOf/mapOf are read-only by default; use mutableListOf when adding/removing.",
            "steps": [
              "Start with the core goal: Filter, map, and group using concise collection operators.",
              "Study the standard syntax pattern (`val nums = listOf(1, 2, 3, 4)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[20, 40]`).",
              "Avoid common pitfalls (Calling .toMutableList() blindly on huge lists in loops), then try the Practice Exercise below before moving on."
            ],
            "syntax": "val nums = listOf(1, 2, 3, 4)",
            "examples": [
              {
                "title": "Collections: List, Set, Map & Lambdas — Simple Example",
                "lang": "Kotlin",
                "code": "val nums = listOf(1, 2, 3, 4)\nprintln(nums.filter { it % 2 == 0 }.map { it * 10 })",
                "output": "[20, 40]",
                "lineByLine": [
                  "Line 1 (`val nums = listOf(1, 2, 3, 4)`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`println(nums.filter { it % 2 == 0 }.map { it * 10 })`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: listOf/mapOf are read-only by default; use mutableListOf when adding/removing."
                ]
              }
            ],
            "useCases": [
              "Applying Collections: List, Set, Map & Lambdas in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Calling .toMutableList() blindly on huge lists in loops. Fix: Use .asSequence() when chaining 4+ steps on large lists."
            ],
            "bestPractices": [
              "Use .asSequence() when chaining 4+ steps on large lists."
            ],
            "recap": "Collections: List, Set, Map & Lambdas lets you filter, map, and group using concise collection operators in Kotlin. Key rule to remember: Use .asSequence() when chaining 4+ steps on large lists.",
            "practice": "Create a read-only map of 'py' to 15.",
            "solution": "mapOf(\"py\" to 15)"
          }
        ],
        "practicalTask": {
          "title": "Collections: List, Set, Map & Lambdas Practice",
          "goal": "Experiment with Collections: List, Set, Map & Lambdas in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Collections: List, Set, Map & Lambdas behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "val nums = listOf(1, 2, 3, 4)\nprintln(nums.filter { it % 2 == 0 }.map { it * 10 })",
          "expected": "[20, 40]"
        },
        "quiz": [
          {
            "q": "In Kotlin (Collections: List, Set, Map & Lambdas), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use .asSequence() when chaining 4+ steps on large lists.",
              "Calling .toMutableList() blindly on huge lists in loops.",
              "Skip testing edge cases and assume defaults handle Collections: List, Set, Map & Lambdas",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use .asSequence() when chaining 4+ steps on large lists."
          }
        ]
      },
      {
        "title": "11. Extension & Scope Functions (let, apply)",
        "summary": "Add helpers cleanly without inheritance and configure objects with apply.",
        "lessons": [
          {
            "title": "Extension & Scope Functions (let, apply)",
            "overview": "Add helpers cleanly without inheritance and configure objects with apply.",
            "why": "Extension & Scope Functions (let, apply) is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: let handles nullable objects cleanly: name?.let { println(it) }.",
            "steps": [
              "Start with the core goal: Add helpers cleanly without inheritance and configure objects with apply.",
              "Study the standard syntax pattern (`fun String.clean() = trim().lowercase()`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`kotlin`).",
              "Avoid common pitfalls (Nesting let/run/also/apply 4 levels deep until unreadable), then try the Practice Exercise below before moving on."
            ],
            "syntax": "fun String.clean() = trim().lowercase()",
            "examples": [
              {
                "title": "Extension & Scope Functions (let, apply) — Simple Example",
                "lang": "Kotlin",
                "code": "fun String.clean() = trim().lowercase()\nprintln(\"  KOTLIN \".clean())",
                "output": "kotlin",
                "lineByLine": [
                  "Line 1 (`fun String.clean() = trim().lowercase()`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`println(\"  KOTLIN \".clean())`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: let handles nullable objects cleanly: name?.let { println(it) }."
                ]
              }
            ],
            "useCases": [
              "Applying Extension & Scope Functions (let, apply) in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Nesting let/run/also/apply 4 levels deep until unreadable. Fix: Use 'apply' for object configuration and '?.let' for null-safe blocks."
            ],
            "bestPractices": [
              "Use 'apply' for object configuration and '?.let' for null-safe blocks."
            ],
            "recap": "Extension & Scope Functions (let, apply) lets you add helpers cleanly without inheritance and configure objects with apply in Kotlin. Key rule to remember: Use 'apply' for object configuration and '?.let' for null-safe blocks.",
            "practice": "Safely print length only if text != null.",
            "solution": "text?.let { println(it.length) }"
          }
        ],
        "practicalTask": {
          "title": "Extension & Scope Functions (let, apply) Practice",
          "goal": "Experiment with Extension & Scope Functions (let, apply) in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Extension & Scope Functions (let, apply) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "fun String.clean() = trim().lowercase()\nprintln(\"  KOTLIN \".clean())",
          "expected": "kotlin"
        },
        "quiz": [
          {
            "q": "In Kotlin (Extension & Scope Functions (let, apply)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'apply' for object configuration and '?.let' for null-safe blocks.",
              "Nesting let/run/also/apply 4 levels deep until unreadable.",
              "Skip testing edge cases and assume defaults handle Extension & Scope Functions (let, apply)",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'apply' for object configuration and '?.let' for null-safe blocks."
          }
        ]
      },
      {
        "title": "12. Generics & Inline Reified Types",
        "summary": "Write reusable generic helpers without type erasure limits.",
        "lessons": [
          {
            "title": "Generics & Inline Reified Types",
            "overview": "Write reusable generic helpers without type erasure limits.",
            "why": "Generics & Inline Reified Types is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: reified preserves generic type T at runtime inside inline functions!",
            "steps": [
              "Start with the core goal: Write reusable generic helpers without type erasure limits.",
              "Study the standard syntax pattern (`inline fun <reified T> isType(x: Any) = x is T`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Trying `x is T` on a normal non-reified generic function), then try the Practice Exercise below before moving on."
            ],
            "syntax": "inline fun <reified T> isType(x: Any) = x is T",
            "examples": [
              {
                "title": "Generics & Inline Reified Types — Simple Example",
                "lang": "Kotlin",
                "code": "inline fun <reified T> isType(x: Any) = x is T\nprintln(isType<String>(\"hi\"))",
                "output": "true",
                "lineByLine": [
                  "Line 1 (`inline fun <reified T> isType(x: Any) = x is T`): Executes a core Kotlin step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`println(isType<String>(\"hi\"))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: reified preserves generic type T at runtime inside inline functions!"
                ]
              }
            ],
            "useCases": [
              "Applying Generics & Inline Reified Types in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Trying `x is T` on a normal non-reified generic function. Fix: Use variance modifiers (out T, in T) like List<out T>."
            ],
            "bestPractices": [
              "Use variance modifiers (out T, in T) like List<out T>."
            ],
            "recap": "Generics & Inline Reified Types lets you write reusable generic helpers without type erasure limits in Kotlin. Key rule to remember: Use variance modifiers (out T, in T) like List<out T>.",
            "practice": "Declare a read-only producer interface.",
            "solution": "interface Source<out T> { fun get(): T }"
          }
        ],
        "practicalTask": {
          "title": "Generics & Inline Reified Types Practice",
          "goal": "Experiment with Generics & Inline Reified Types in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Generics & Inline Reified Types behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "inline fun <reified T> isType(x: Any) = x is T\nprintln(isType<String>(\"hi\"))",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In Kotlin (Generics & Inline Reified Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use variance modifiers (out T, in T) like List<out T>.",
              "Trying `x is T` on a normal non-reified generic function.",
              "Skip testing edge cases and assume defaults handle Generics & Inline Reified Types",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use variance modifiers (out T, in T) like List<out T>."
          }
        ]
      },
      {
        "title": "13. Exception Handling & runCatching",
        "summary": "Handle failures cleanly and return Result values with runCatching.",
        "lessons": [
          {
            "title": "Exception Handling & runCatching",
            "overview": "Handle failures cleanly and return Result values with runCatching.",
            "why": "Exception Handling & runCatching is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Note: Kotlin has NO checked exceptions—try/catch is always explicit where needed.",
            "steps": [
              "Start with the core goal: Handle failures cleanly and return Result values with runCatching.",
              "Study the standard syntax pattern (`val parsed = runCatching { \"42\".toInt() }.getOrDefault(0)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`42`).",
              "Avoid common pitfalls (Catching CancellationException inside coroutines with runCatching blindly), then try the Practice Exercise below before moving on."
            ],
            "syntax": "val parsed = runCatching { \"42\".toInt() }.getOrDefault(0)",
            "examples": [
              {
                "title": "Exception Handling & runCatching — Simple Example",
                "lang": "Kotlin",
                "code": "val parsed = runCatching { \"42\".toInt() }.getOrDefault(0)\nprintln(parsed)",
                "output": "42",
                "lineByLine": [
                  "Line 1 (`val parsed = runCatching { \"42\".toInt() }.getOrDefault(0)`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`println(parsed)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Note: Kotlin has NO checked exceptions—try/catch is always explicit where needed."
                ]
              }
            ],
            "useCases": [
              "Applying Exception Handling & runCatching in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Catching CancellationException inside coroutines with runCatching blindly. Fix: Use require() for argument checks and check() for state invariants."
            ],
            "bestPractices": [
              "Use require() for argument checks and check() for state invariants."
            ],
            "recap": "Exception Handling & runCatching lets you handle failures cleanly and return result values with runcatching in Kotlin. Key rule to remember: Use require() for argument checks and check() for state invariants.",
            "practice": "Throw IllegalArgumentException if n < 0.",
            "solution": "require(n >= 0) { \"Must be non-negative\" }"
          }
        ],
        "practicalTask": {
          "title": "Exception Handling & runCatching Practice",
          "goal": "Experiment with Exception Handling & runCatching in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Exception Handling & runCatching behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "val parsed = runCatching { \"42\".toInt() }.getOrDefault(0)\nprintln(parsed)",
          "expected": "42"
        },
        "quiz": [
          {
            "q": "In Kotlin (Exception Handling & runCatching), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use require() for argument checks and check() for state invariants.",
              "Catching CancellationException inside coroutines with runCatching blindly.",
              "Skip testing edge cases and assume defaults handle Exception Handling & runCatching",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use require() for argument checks and check() for state invariants."
          }
        ]
      },
      {
        "title": "14. Coroutines & Structured Concurrency",
        "summary": "Write clean non-blocking async code using suspend and launch/async.",
        "lessons": [
          {
            "title": "Coroutines & Structured Concurrency",
            "overview": "Write clean non-blocking async code using suspend and launch/async.",
            "why": "Coroutines & Structured Concurrency is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Thousands of coroutines run smoothly on a tiny thread pool.",
            "steps": [
              "Start with the core goal: Write clean non-blocking async code using suspend and launch/async.",
              "Study the standard syntax pattern (`// suspend fun fetch(): Data = withContext(Dispatchers.IO) { ... }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Coroutines replace callback pyramids with sequential code`).",
              "Avoid common pitfalls (Using GlobalScope.launch (leaks coroutines across screen lifecycles!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// suspend fun fetch(): Data = withContext(Dispatchers.IO) { ... }",
            "examples": [
              {
                "title": "Coroutines & Structured Concurrency — Simple Example",
                "lang": "Kotlin",
                "code": "// suspend fun fetch(): Data = withContext(Dispatchers.IO) { ... }\nprintln(\"Coroutines replace callback pyramids with sequential code\")",
                "output": "Coroutines replace callback pyramids with sequential code",
                "lineByLine": [
                  "Line 1 (Comment): suspend fun fetch(): Data = withContext(Dispatchers.IO) { ... }",
                  "Line 2 (`println(\"Coroutines replace callback pyramids with sequential code\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Thousands of coroutines run smoothly on a tiny thread pool."
                ]
              }
            ],
            "useCases": [
              "Applying Coroutines & Structured Concurrency in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using GlobalScope.launch (leaks coroutines across screen lifecycles!). Fix: Always launch coroutines inside structured scopes like viewModelScope or coroutineScope."
            ],
            "bestPractices": [
              "Always launch coroutines inside structured scopes like viewModelScope or coroutineScope."
            ],
            "recap": "Coroutines & Structured Concurrency lets you write clean non-blocking async code using suspend and launch/async in Kotlin. Key rule to remember: Always launch coroutines inside structured scopes like viewModelScope or coroutineScope.",
            "practice": "Dispatcher for blocking network/disk I/O?",
            "solution": "Dispatchers.IO"
          }
        ],
        "practicalTask": {
          "title": "Coroutines & Structured Concurrency Practice",
          "goal": "Experiment with Coroutines & Structured Concurrency in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Coroutines & Structured Concurrency behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// suspend fun fetch(): Data = withContext(Dispatchers.IO) { ... }\nprintln(\"Coroutines replace callback pyramids with sequential code\")",
          "expected": "Coroutines replace callback pyramids with sequential code"
        },
        "quiz": [
          {
            "q": "In Kotlin (Coroutines & Structured Concurrency), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always launch coroutines inside structured scopes like viewModelScope or coroutineScope.",
              "Using GlobalScope.launch (leaks coroutines across screen lifecycles!).",
              "Skip testing edge cases and assume defaults handle Coroutines & Structured Concurrency",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always launch coroutines inside structured scopes like viewModelScope or coroutineScope."
          }
        ]
      },
      {
        "title": "15. Jetpack Compose & Ktor Overview",
        "summary": "See Kotlin powering declarative Android UIs and lightweight Ktor backends.",
        "lessons": [
          {
            "title": "Jetpack Compose & Ktor Overview",
            "overview": "See Kotlin powering declarative Android UIs and lightweight Ktor backends.",
            "why": "Jetpack Compose & Ktor Overview is an essential building block in Kotlin. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: One modern null-safe language works across mobile and server.",
            "steps": [
              "Start with the core goal: See Kotlin powering declarative Android UIs and lightweight Ktor backends.",
              "Study the standard syntax pattern (`// @Composable fun Badge(text: String) { Text(text) }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Kotlin Multiplatform shares logic across Android, iOS & Web`).",
              "Avoid common pitfalls (Blocking the main UI thread on Android), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// @Composable fun Badge(text: String) { Text(text) }",
            "examples": [
              {
                "title": "Jetpack Compose & Ktor Overview — Simple Example",
                "lang": "Kotlin",
                "code": "// @Composable fun Badge(text: String) { Text(text) }\nprintln(\"Kotlin Multiplatform shares logic across Android, iOS & Web\")",
                "output": "Kotlin Multiplatform shares logic across Android, iOS & Web",
                "lineByLine": [
                  "Line 1 (Comment): @Composable fun Badge(text: String) { Text(text) }",
                  "Line 2 (`println(\"Kotlin Multiplatform shares logic across Android, iOS & Web\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: One modern null-safe language works across mobile and server."
                ]
              }
            ],
            "useCases": [
              "Applying Jetpack Compose & Ktor Overview in day-to-day Kotlin development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Blocking the main UI thread on Android. Fix: Use StateFlow / Compose state for reactive UIs."
            ],
            "bestPractices": [
              "Use StateFlow / Compose state for reactive UIs."
            ],
            "recap": "Jetpack Compose & Ktor Overview lets you see kotlin powering declarative android uis and lightweight ktor backends in Kotlin. Key rule to remember: Use StateFlow / Compose state for reactive UIs.",
            "practice": "Declarative UI toolkit for Kotlin Android?",
            "solution": "Jetpack Compose"
          }
        ],
        "practicalTask": {
          "title": "Jetpack Compose & Ktor Overview Practice",
          "goal": "Experiment with Jetpack Compose & Ktor Overview in Kotlin.",
          "steps": [
            "Read the lesson overview and trace how Jetpack Compose & Ktor Overview behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// @Composable fun Badge(text: String) { Text(text) }\nprintln(\"Kotlin Multiplatform shares logic across Android, iOS & Web\")",
          "expected": "Kotlin Multiplatform shares logic across Android, iOS & Web"
        },
        "quiz": [
          {
            "q": "In Kotlin (Jetpack Compose & Ktor Overview), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use StateFlow / Compose state for reactive UIs.",
              "Blocking the main UI thread on Android.",
              "Skip testing edge cases and assume defaults handle Jetpack Compose & Ktor Overview",
              "Copy code blindly without checking Kotlin output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use StateFlow / Compose state for reactive UIs."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Kotlin Study Tracker CLI",
        "difficulty": "Intermediate",
        "description": "Build a Kotlin console app tracking lessons with data classes and extension functions.",
        "skills": [
          "Data Classes",
          "Null Safety",
          "Collection Lambdas"
        ],
        "requirements": [
          "Compute completion percentage safely.",
          "Use extension function String.slugify()."
        ],
        "setup": "kotlinc Main.kt -include-runtime -d app.jar && java -jar app.jar",
        "plan": [
          "Define Lesson data class.",
          "Filter completed lessons with .count { it.done }.",
          "Print summary."
        ],
        "starterCode": "fun String.slugify() = lowercase().replace(\" \", \"-\")",
        "explanation": "Extension functions add readable helpers without subclassing.",
        "expectedResult": "Concise, null-safe Kotlin app.",
        "extensions": [
          "Port UI to Jetpack Compose on Android."
        ]
      }
    ]
  },
  "swift": {
    "id": "swift",
    "title": "Swift",
    "category": "Programming Languages",
    "difficulty": "Intermediate",
    "intro": "Swift is Apple's fast, type-safe language for iOS, macOS, watchOS, and SwiftUI applications—featuring Optionals and value-type structs.",
    "prerequisites": [
      "Basic programming logic"
    ],
    "outcomes": [
      "Use let/var and Optionals safely with if let / guard let",
      "Model state with structs and protocols",
      "Build declarative SwiftUI views"
    ],
    "modules": [
      {
        "title": "1. Swift Basics & Type Inference",
        "summary": "Write safe, fast Apple-platform code with let and var.",
        "lessons": [
          {
            "title": "Swift Basics & Type Inference",
            "overview": "Write safe, fast Apple-platform code with let and var.",
            "why": "Swift Basics & Type Inference is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Prefer let constants by default; compiler warns if var is never mutated.",
            "steps": [
              "Start with the core goal: Write safe, fast Apple-platform code with let and var.",
              "Study the standard syntax pattern (`let language = \"Swift\"`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Swift: 15 modules`).",
              "Avoid common pitfalls (Adding unnecessary semicolons or forgetting spaces around '='), then try the Practice Exercise below before moving on."
            ],
            "syntax": "let language = \"Swift\"",
            "examples": [
              {
                "title": "Swift Basics & Type Inference — Simple Example",
                "lang": "Swift",
                "code": "let language = \"Swift\"\nvar lessons = 15\nprint(\"\\(language): \\(lessons) modules\")",
                "output": "Swift: 15 modules",
                "lineByLine": [
                  "Line 1 (`let language = \"Swift\"`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`var lessons = 15`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`print(\"\\(language): \\(lessons) modules\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Prefer let constants by default; compiler warns if var is never mutated."
                ]
              }
            ],
            "useCases": [
              "Applying Swift Basics & Type Inference in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Adding unnecessary semicolons or forgetting spaces around '='. Fix: Let Swift infer obvious types while annotating function signatures."
            ],
            "bestPractices": [
              "Let Swift infer obvious types while annotating function signatures."
            ],
            "recap": "Swift Basics & Type Inference lets you write safe, fast apple-platform code with let and var in Swift. Key rule to remember: Let Swift infer obvious types while annotating function signatures.",
            "practice": "Declare a constant Double pi = 3.14.",
            "solution": "let pi = 3.14"
          }
        ],
        "practicalTask": {
          "title": "Swift Basics & Type Inference Practice",
          "goal": "Experiment with Swift Basics & Type Inference in Swift.",
          "steps": [
            "Read the lesson overview and trace how Swift Basics & Type Inference behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "let language = \"Swift\"\nvar lessons = 15\nprint(\"\\(language): \\(lessons) modules\")",
          "expected": "Swift: 15 modules"
        },
        "quiz": [
          {
            "q": "In Swift (Swift Basics & Type Inference), which practice should you follow to avoid common mistakes?",
            "options": [
              "Let Swift infer obvious types while annotating function signatures.",
              "Adding unnecessary semicolons or forgetting spaces around '='.",
              "Skip testing edge cases and assume defaults handle Swift Basics & Type Inference",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Let Swift infer obvious types while annotating function signatures."
          }
        ]
      },
      {
        "title": "2. Strings, Numbers & Control Flow",
        "summary": "Interpolate strings and iterate cleanly with for-in ranges.",
        "lessons": [
          {
            "title": "Strings, Numbers & Control Flow",
            "overview": "Interpolate strings and iterate cleanly with for-in ranges.",
            "why": "Strings, Numbers & Control Flow is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 1...3 is closed (inclusive); 1..<3 is half-open.",
            "steps": [
              "Start with the core goal: Interpolate strings and iterate cleanly with for-in ranges.",
              "Study the standard syntax pattern (`for i in 1...3 {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Step 1`).",
              "Avoid common pitfalls (Forgetting that Swift Strings are indexed by String.Index, not raw Int), then try the Practice Exercise below before moving on."
            ],
            "syntax": "for i in 1...3 {",
            "examples": [
              {
                "title": "Strings, Numbers & Control Flow — Simple Example",
                "lang": "Swift",
                "code": "for i in 1...3 {\n    print(\"Step \\(i)\")\n}",
                "output": "Step 1\nStep 2\nStep 3",
                "lineByLine": [
                  "Line 1 (`for i in 1...3 {`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 2 (`print(\"Step \\(i)\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`}`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 1...3 is closed (inclusive); 1..<3 is half-open."
                ]
              }
            ],
            "useCases": [
              "Applying Strings, Numbers & Control Flow in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting that Swift Strings are indexed by String.Index, not raw Int. Fix: Use switch cleanly—Swift switches are exhaustive and don't fall through."
            ],
            "bestPractices": [
              "Use switch cleanly—Swift switches are exhaustive and don't fall through."
            ],
            "recap": "Strings, Numbers & Control Flow lets you interpolate strings and iterate cleanly with for-in ranges in Swift. Key rule to remember: Use switch cleanly—Swift switches are exhaustive and don't fall through.",
            "practice": "Half-open range 0 up to 4 (excluding 4)?",
            "solution": "0..<4"
          }
        ],
        "practicalTask": {
          "title": "Strings, Numbers & Control Flow Practice",
          "goal": "Experiment with Strings, Numbers & Control Flow in Swift.",
          "steps": [
            "Read the lesson overview and trace how Strings, Numbers & Control Flow behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "for i in 1...3 {\n    print(\"Step \\(i)\")\n}",
          "expected": "Step 1\nStep 2\nStep 3"
        },
        "quiz": [
          {
            "q": "In Swift (Strings, Numbers & Control Flow), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use switch cleanly—Swift switches are exhaustive and don't fall through.",
              "Forgetting that Swift Strings are indexed by String.Index, not raw Int.",
              "Skip testing edge cases and assume defaults handle Strings, Numbers & Control Flow",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use switch cleanly—Swift switches are exhaustive and don't fall through."
          }
        ]
      },
      {
        "title": "3. Optionals, if let & guard let",
        "summary": "Safely unwrap optional values without force-unwrapping crashes.",
        "lessons": [
          {
            "title": "let, var & Guard Unwrapping",
            "overview": "Swift uses let for constants, var for variables, and Optional<T> (T?) to represent values that might be absent.",
            "why": "guard let forces early return when optional inputs are missing, keeping happy-path code unindented.",
            "steps": [
              "Prefer let by default.",
              "Unwrap optionals safely using if let, guard let, or ??.",
              "Use struct for data models."
            ],
            "syntax": "guard let name = inputName else { return }",
            "examples": [
              {
                "title": "Struct & Safe Optional Unwrapping",
                "lang": "Swift",
                "code": "struct Course {\n    let title: String\n    let level: String?\n}\n\nfunc describe(_ c: Course) -> String {\n    let lvl = c.level ?? \"All Levels\"\n    return \"\\(c.title) — \\(lvl)\"\n}\n\nprint(describe(Course(title: \"SwiftUI\", level: nil)))",
                "output": "SwiftUI — All Levels",
                "lineByLine": [
                  "\\(expr) interpolates values inside Swift strings.",
                  "?? unwraps nil safely to a default string."
                ]
              }
            ],
            "useCases": [
              "Applying let, var & Guard Unwrapping in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Force-unwrapping with ! on nil values, causing a fatal runtime crash. Fix: Prefer structs and protocols over deep class inheritance in Swift."
            ],
            "bestPractices": [
              "Prefer structs and protocols over deep class inheritance in Swift."
            ],
            "recap": "Swift Optionals and structs eliminate null surprises and accidental shared mutation.",
            "practice": "Write a Swift function using guard let to print an optional Int score.",
            "solution": "func show(_ s: Int?) { guard let v = s else { return }; print(v) }"
          }
        ],
        "practicalTask": {
          "title": "Optionals, if let & guard let Mini-Task",
          "goal": "Practice Optionals, if let & guard let in Swift.",
          "steps": [
            "Read the lesson overview and trace how let, var & Guard Unwrapping behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "struct Course {\n    let title: String\n    let level: String?\n}\n\nfunc describe(_ c: Course) -> String {\n    let lvl = c.level ?? \"All Levels\"\n    return \"\\(c.title) — \\(lvl)\"\n}\n\nprint(describe(Course(title: \"SwiftUI\", level: nil)))",
          "expected": "SwiftUI — All Levels"
        },
        "quiz": [
          {
            "q": "In Swift (Optionals, if let & guard let), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer structs and protocols over deep class inheritance in Swift.",
              "Force-unwrapping with ! on nil values, causing a fatal runtime crash.",
              "Skip testing edge cases and assume defaults handle Optionals, if let & guard let",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer structs and protocols over deep class inheritance in Swift."
          }
        ]
      },
      {
        "title": "4. Arrays, Sets & Dictionaries",
        "summary": "Use value-type collections with copy-on-write speed.",
        "lessons": [
          {
            "title": "Arrays, Sets & Dictionaries",
            "overview": "Use value-type collections with copy-on-write speed.",
            "why": "Arrays, Sets & Dictionaries is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Collections are value types—mutating a copy never corrupts another variable.",
            "steps": [
              "Start with the core goal: Use value-type collections with copy-on-write speed.",
              "Study the standard syntax pattern (`var scores = [\"Swift\": 95, \"UI\": 88]`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`95`).",
              "Avoid common pitfalls (Subscripting an array out of bounds (fatal crash! Check indices.contains(i))), then try the Practice Exercise below before moving on."
            ],
            "syntax": "var scores = [\"Swift\": 95, \"UI\": 88]",
            "examples": [
              {
                "title": "Arrays, Sets & Dictionaries — Simple Example",
                "lang": "Swift",
                "code": "var scores = [\"Swift\": 95, \"UI\": 88]\nscores[\"iOS\"] = 92\nprint(scores[\"Swift\", default: 0])",
                "output": "95",
                "lineByLine": [
                  "Line 1 (`var scores = [\"Swift\": 95, \"UI\": 88]`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`scores[\"iOS\"] = 92`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print(scores[\"Swift\", default: 0])`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Collections are value types—mutating a copy never corrupts another variable."
                ]
              }
            ],
            "useCases": [
              "Applying Arrays, Sets & Dictionaries in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Subscripting an array out of bounds (fatal crash! Check indices.contains(i)). Fix: Use subscript default values: dict[key, default: 0]."
            ],
            "bestPractices": [
              "Use subscript default values: dict[key, default: 0]."
            ],
            "recap": "Arrays, Sets & Dictionaries lets you use value-type collections with copy-on-write speed in Swift. Key rule to remember: Use subscript default values: dict[key, default: 0].",
            "practice": "Check if Set tags contains 'swift'.",
            "solution": "tags.contains(\"swift\")"
          }
        ],
        "practicalTask": {
          "title": "Arrays, Sets & Dictionaries Practice",
          "goal": "Experiment with Arrays, Sets & Dictionaries in Swift.",
          "steps": [
            "Read the lesson overview and trace how Arrays, Sets & Dictionaries behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "var scores = [\"Swift\": 95, \"UI\": 88]\nscores[\"iOS\"] = 92\nprint(scores[\"Swift\", default: 0])",
          "expected": "95"
        },
        "quiz": [
          {
            "q": "In Swift (Arrays, Sets & Dictionaries), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use subscript default values: dict[key, default: 0].",
              "Subscripting an array out of bounds (fatal crash! Check indices.contains(i)).",
              "Skip testing edge cases and assume defaults handle Arrays, Sets & Dictionaries",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use subscript default values: dict[key, default: 0]."
          }
        ]
      },
      {
        "title": "5. Functions & Argument Labels",
        "summary": "Make call sites read like English using external + internal parameter names.",
        "lessons": [
          {
            "title": "Functions & Argument Labels",
            "overview": "Make call sites read like English using external + internal parameter names.",
            "why": "Functions & Argument Labels is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Single-expression functions omit the 'return' keyword.",
            "steps": [
              "Start with the core goal: Make call sites read like English using external + internal parameter names.",
              "Study the standard syntax pattern (`func greet(student name: String, in track: String = \"iOS\") -> String {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Asha — iOS`).",
              "Avoid common pitfalls (Using '_' everywhere and losing self-documenting call sites), then try the Practice Exercise below before moving on."
            ],
            "syntax": "func greet(student name: String, in track: String = \"iOS\") -> String {",
            "examples": [
              {
                "title": "Functions & Argument Labels — Simple Example",
                "lang": "Swift",
                "code": "func greet(student name: String, in track: String = \"iOS\") -> String {\n    \"\\(name) — \\(track)\"\n}\nprint(greet(student: \"Asha\"))",
                "output": "Asha — iOS",
                "lineByLine": [
                  "Line 1 (`func greet(student name: String, in track: String = \"iOS\") -> String {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`\"\\(name) — \\(track)\"`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print(greet(student: \"Asha\"))`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Single-expression functions omit the 'return' keyword."
                ]
              }
            ],
            "useCases": [
              "Applying Functions & Argument Labels in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using '_' everywhere and losing self-documenting call sites. Fix: Keep clear external labels for readability."
            ],
            "bestPractices": [
              "Keep clear external labels for readability."
            ],
            "recap": "Functions & Argument Labels lets you make call sites read like english using external + internal parameter names in Swift. Key rule to remember: Keep clear external labels for readability.",
            "practice": "Hide the first external argument label.",
            "solution": "func log(_ msg: String)"
          }
        ],
        "practicalTask": {
          "title": "Functions & Argument Labels Practice",
          "goal": "Experiment with Functions & Argument Labels in Swift.",
          "steps": [
            "Read the lesson overview and trace how Functions & Argument Labels behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "func greet(student name: String, in track: String = \"iOS\") -> String {\n    \"\\(name) — \\(track)\"\n}\nprint(greet(student: \"Asha\"))",
          "expected": "Asha — iOS"
        },
        "quiz": [
          {
            "q": "In Swift (Functions & Argument Labels), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep clear external labels for readability.",
              "Using '_' everywhere and losing self-documenting call sites.",
              "Skip testing edge cases and assume defaults handle Functions & Argument Labels",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep clear external labels for readability."
          }
        ]
      },
      {
        "title": "6. Closures & Higher-Order Functions",
        "summary": "Pass trailing closures to map, filter, sorted, and reduce.",
        "lessons": [
          {
            "title": "Closures & Higher-Order Functions",
            "overview": "Pass trailing closures to map, filter, sorted, and reduce.",
            "why": "Closures & Higher-Order Functions is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Trailing closure syntax makes Swift DSLs (including SwiftUI!) super readable.",
            "steps": [
              "Start with the core goal: Pass trailing closures to map, filter, sorted, and reduce.",
              "Study the standard syntax pattern (`let nums = [1, 2, 3, 4]`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[2, 4]`).",
              "Avoid common pitfalls (Creating strong reference cycles by capturing self strongly inside escaping closures), then try the Practice Exercise below before moving on."
            ],
            "syntax": "let nums = [1, 2, 3, 4]",
            "examples": [
              {
                "title": "Closures & Higher-Order Functions — Simple Example",
                "lang": "Swift",
                "code": "let nums = [1, 2, 3, 4]\nlet evens = nums.filter { $0 % 2 == 0 }\nprint(evens)",
                "output": "[2, 4]",
                "lineByLine": [
                  "Line 1 (`let nums = [1, 2, 3, 4]`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`let evens = nums.filter { $0 % 2 == 0 }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`print(evens)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Trailing closure syntax makes Swift DSLs (including SwiftUI!) super readable."
                ]
              }
            ],
            "useCases": [
              "Applying Closures & Higher-Order Functions in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Creating strong reference cycles by capturing self strongly inside escaping closures. Fix: Use [weak self] inside escaping async closures."
            ],
            "bestPractices": [
              "Use [weak self] inside escaping async closures."
            ],
            "recap": "Closures & Higher-Order Functions lets you pass trailing closures to map, filter, sorted, and reduce in Swift. Key rule to remember: Use [weak self] inside escaping async closures.",
            "practice": "Double every item in [1, 2, 3] with map.",
            "solution": "[1, 2, 3].map { $0 * 2 }"
          }
        ],
        "practicalTask": {
          "title": "Closures & Higher-Order Functions Practice",
          "goal": "Experiment with Closures & Higher-Order Functions in Swift.",
          "steps": [
            "Read the lesson overview and trace how Closures & Higher-Order Functions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "let nums = [1, 2, 3, 4]\nlet evens = nums.filter { $0 % 2 == 0 }\nprint(evens)",
          "expected": "[2, 4]"
        },
        "quiz": [
          {
            "q": "In Swift (Closures & Higher-Order Functions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use [weak self] inside escaping async closures.",
              "Creating strong reference cycles by capturing self strongly inside escaping closures.",
              "Skip testing edge cases and assume defaults handle Closures & Higher-Order Functions",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use [weak self] inside escaping async closures."
          }
        ]
      },
      {
        "title": "7. Structs vs Classes (Value vs Reference)",
        "summary": "Default to structs for predictable state without shared-mutation bugs.",
        "lessons": [
          {
            "title": "Structs vs Classes (Value vs Reference)",
            "overview": "Default to structs for predictable state without shared-mutation bugs.",
            "why": "Structs vs Classes (Value vs Reference) is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Struct assignment copies cleanly; class assignment shares references.",
            "steps": [
              "Start with the core goal: Default to structs for predictable state without shared-mutation bugs.",
              "Study the standard syntax pattern (`struct Point { var x: Int; var y: Int }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1 9`).",
              "Avoid common pitfalls (Using classes everywhere out of Java/ObjC habit), then try the Practice Exercise below before moving on."
            ],
            "syntax": "struct Point { var x: Int; var y: Int }",
            "examples": [
              {
                "title": "Structs vs Classes (Value vs Reference) — Simple Example",
                "lang": "Swift",
                "code": "struct Point { var x: Int; var y: Int }\nvar a = Point(x: 1, y: 2); var b = a; b.x = 9\nprint(a.x, b.x)",
                "output": "1 9",
                "lineByLine": [
                  "Line 1 (`struct Point { var x: Int; var y: Int }`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`var a = Point(x: 1, y: 2); var b = a; b.x = 9`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`print(a.x, b.x)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Struct assignment copies cleanly; class assignment shares references."
                ]
              }
            ],
            "useCases": [
              "Applying Structs vs Classes (Value vs Reference) in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using classes everywhere out of Java/ObjC habit. Fix: Use structs for data models; use classes only when shared identity or inheritance is needed."
            ],
            "bestPractices": [
              "Use structs for data models; use classes only when shared identity or inheritance is needed."
            ],
            "recap": "Structs vs Classes (Value vs Reference) lets you default to structs for predictable state without shared-mutation bugs in Swift. Key rule to remember: Use structs for data models; use classes only when shared identity or inheritance is needed.",
            "practice": "Keyword needed on a struct method that changes self's properties?",
            "solution": "mutating"
          }
        ],
        "practicalTask": {
          "title": "Structs vs Classes (Value vs Reference) Practice",
          "goal": "Experiment with Structs vs Classes (Value vs Reference) in Swift.",
          "steps": [
            "Read the lesson overview and trace how Structs vs Classes (Value vs Reference) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "struct Point { var x: Int; var y: Int }\nvar a = Point(x: 1, y: 2); var b = a; b.x = 9\nprint(a.x, b.x)",
          "expected": "1 9"
        },
        "quiz": [
          {
            "q": "In Swift (Structs vs Classes (Value vs Reference)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use structs for data models; use classes only when shared identity or inheritance is needed.",
              "Using classes everywhere out of Java/ObjC habit.",
              "Skip testing edge cases and assume defaults handle Structs vs Classes (Value vs Reference)",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use structs for data models; use classes only when shared identity or inheritance is needed."
          }
        ]
      },
      {
        "title": "8. Enums & Associated Values",
        "summary": "Model rich state variants with case payloads and exhaustive switch.",
        "lessons": [
          {
            "title": "Enums & Associated Values",
            "overview": "Model rich state variants with case payloads and exhaustive switch.",
            "why": "Enums & Associated Values is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Enums with associated values eliminate invalid combinations of booleans + optionals.",
            "steps": [
              "Start with the core goal: Model rich state variants with case payloads and exhaustive switch.",
              "Study the standard syntax pattern (`enum LoadState { case idle, loaded(Int), failed(String) }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Count: 12`).",
              "Avoid common pitfalls (Using magic string constants instead of enums), then try the Practice Exercise below before moving on."
            ],
            "syntax": "enum LoadState { case idle, loaded(Int), failed(String) }",
            "examples": [
              {
                "title": "Enums & Associated Values — Simple Example",
                "lang": "Swift",
                "code": "enum LoadState { case idle, loaded(Int), failed(String) }\nlet st = LoadState.loaded(12)\nswitch st { case .loaded(let n): print(\"Count: \\(n)\"); default: break }",
                "output": "Count: 12",
                "lineByLine": [
                  "Line 1 (`enum LoadState { case idle, loaded(Int), failed(String) }`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`let st = LoadState.loaded(12)`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`switch st { case .loaded(let n): print(\"Count: \\(n)\"); default: break }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Enums with associated values eliminate invalid combinations of booleans + optionals."
                ]
              }
            ],
            "useCases": [
              "Applying Enums & Associated Values in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using magic string constants instead of enums."
            ],
            "bestPractices": [
              "Conform simple enums to String, CaseIterable."
            ],
            "recap": "Enums & Associated Values lets you model rich state variants with case payloads and exhaustive switch in Swift. Key rule to remember: Conform simple enums to String, CaseIterable.",
            "practice": "Access all cases of a CaseIterable enum?",
            "solution": "MyEnum.allCases"
          }
        ],
        "practicalTask": {
          "title": "Enums & Associated Values Practice",
          "goal": "Experiment with Enums & Associated Values in Swift.",
          "steps": [
            "Read the lesson overview and trace how Enums & Associated Values behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "enum LoadState { case idle, loaded(Int), failed(String) }\nlet st = LoadState.loaded(12)\nswitch st { case .loaded(let n): print(\"Count: \\(n)\"); default: break }",
          "expected": "Count: 12"
        },
        "quiz": [
          {
            "q": "In Swift (Enums & Associated Values), which practice should you follow to avoid common mistakes?",
            "options": [
              "Conform simple enums to String, CaseIterable.",
              "Using magic string constants instead of enums.",
              "Skip testing edge cases and assume defaults handle Enums & Associated Values",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Conform simple enums to String, CaseIterable."
          }
        ]
      },
      {
        "title": "9. Properties, Computed Props & didSet",
        "summary": "Compute derived properties cleanly and react to changes with didSet.",
        "lessons": [
          {
            "title": "Properties, Computed Props & didSet",
            "overview": "Compute derived properties cleanly and react to changes with didSet.",
            "why": "Properties, Computed Props & didSet is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Computed properties avoid storing redundant out-of-sync fields.",
            "steps": [
              "Start with the core goal: Compute derived properties cleanly and react to changes with didSet.",
              "Study the standard syntax pattern (`struct Square {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`16.0`).",
              "Avoid common pitfalls (Triggering infinite loops by modifying the same property inside didSet), then try the Practice Exercise below before moving on."
            ],
            "syntax": "struct Square {",
            "examples": [
              {
                "title": "Properties, Computed Props & didSet — Simple Example",
                "lang": "Swift",
                "code": "struct Square {\n    var side: Double\n    var area: Double { side * side }\n}\nprint(Square(side: 4).area)",
                "output": "16.0",
                "lineByLine": [
                  "Line 1 (`struct Square {`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`var side: Double`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`var area: Double { side * side }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`}`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`print(Square(side: 4).area)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Computed properties avoid storing redundant out-of-sync fields."
                ]
              }
            ],
            "useCases": [
              "Applying Properties, Computed Props & didSet in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Triggering infinite loops by modifying the same property inside didSet. Fix: Use lazy var for expensive one-time initialized properties."
            ],
            "bestPractices": [
              "Use lazy var for expensive one-time initialized properties."
            ],
            "recap": "Properties, Computed Props & didSet lets you compute derived properties cleanly and react to changes with didset in Swift. Key rule to remember: Use lazy var for expensive one-time initialized properties.",
            "practice": "Property observer running right after value changes?",
            "solution": "didSet"
          }
        ],
        "practicalTask": {
          "title": "Properties, Computed Props & didSet Practice",
          "goal": "Experiment with Properties, Computed Props & didSet in Swift.",
          "steps": [
            "Read the lesson overview and trace how Properties, Computed Props & didSet behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "struct Square {\n    var side: Double\n    var area: Double { side * side }\n}\nprint(Square(side: 4).area)",
          "expected": "16.0"
        },
        "quiz": [
          {
            "q": "In Swift (Properties, Computed Props & didSet), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use lazy var for expensive one-time initialized properties.",
              "Triggering infinite loops by modifying the same property inside didSet.",
              "Skip testing edge cases and assume defaults handle Properties, Computed Props & didSet",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use lazy var for expensive one-time initialized properties."
          }
        ]
      },
      {
        "title": "10. Protocols & Protocol Extensions",
        "summary": "Compose shared behavior via protocol-oriented programming.",
        "lessons": [
          {
            "title": "Protocols & Protocol Extensions",
            "overview": "Compose shared behavior via protocol-oriented programming.",
            "why": "Protocols & Protocol Extensions is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Protocol-oriented design replaces brittle deep class hierarchies.",
            "steps": [
              "Start with the core goal: Compose shared behavior via protocol-oriented programming.",
              "Study the standard syntax pattern (`protocol Describable { func summary() -> String }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Provides default implementations to every conforming type automatically.`).",
              "Avoid common pitfalls (Creating giant protocols forcing conformers to stub unused methods), then try the Practice Exercise below before moving on."
            ],
            "syntax": "protocol Describable { func summary() -> String }",
            "examples": [
              {
                "title": "Protocols & Protocol Extensions — Simple Example",
                "lang": "Swift",
                "code": "protocol Describable { func summary() -> String }\nextension Describable { func summary() -> String { \"Item\" } }",
                "output": "Provides default implementations to every conforming type automatically.",
                "lineByLine": [
                  "Line 1 (`protocol Describable { func summary() -> String }`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`extension Describable { func summary() -> String { \"Item\" } }`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Protocol-oriented design replaces brittle deep class hierarchies."
                ]
              }
            ],
            "useCases": [
              "Applying Protocols & Protocol Extensions in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Creating giant protocols forcing conformers to stub unused methods. Fix: Keep protocols focused (Codable, Equatable, Identifiable)."
            ],
            "bestPractices": [
              "Keep protocols focused (Codable, Equatable, Identifiable)."
            ],
            "recap": "Protocols & Protocol Extensions lets you compose shared behavior via protocol-oriented programming in Swift. Key rule to remember: Keep protocols focused (Codable, Equatable, Identifiable).",
            "practice": "Protocol enabling automatic JSON encode/decode?",
            "solution": "Codable"
          }
        ],
        "practicalTask": {
          "title": "Protocols & Protocol Extensions Practice",
          "goal": "Experiment with Protocols & Protocol Extensions in Swift.",
          "steps": [
            "Read the lesson overview and trace how Protocols & Protocol Extensions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "protocol Describable { func summary() -> String }\nextension Describable { func summary() -> String { \"Item\" } }",
          "expected": "Provides default implementations to every conforming type automatically."
        },
        "quiz": [
          {
            "q": "In Swift (Protocols & Protocol Extensions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep protocols focused (Codable, Equatable, Identifiable).",
              "Creating giant protocols forcing conformers to stub unused methods.",
              "Skip testing edge cases and assume defaults handle Protocols & Protocol Extensions",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep protocols focused (Codable, Equatable, Identifiable)."
          }
        ]
      },
      {
        "title": "11. Error Handling (throws, do-catch, try?)",
        "summary": "Handle recoverable failures explicitly with typed throwing functions.",
        "lessons": [
          {
            "title": "Error Handling (throws, do-catch, try?)",
            "overview": "Handle recoverable failures explicitly with typed throwing functions.",
            "why": "Error Handling (throws, do-catch, try?) is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: try? converts a throwing call into an Optional safely when you only care about nil vs value.",
            "steps": [
              "Start with the core goal: Handle recoverable failures explicitly with typed throwing functions.",
              "Study the standard syntax pattern (`enum InputError: Error { case negative }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`0`).",
              "Avoid common pitfalls (Using try! on network/disk calls (crashes immediately if an error is thrown!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "enum InputError: Error { case negative }",
            "examples": [
              {
                "title": "Error Handling (throws, do-catch, try?) — Simple Example",
                "lang": "Swift",
                "code": "enum InputError: Error { case negative }\nfunc check(_ n: Int) throws -> Int { if n < 0 { throw InputError.negative }; return n }\nprint((try? check(-1)) ?? 0)",
                "output": "0",
                "lineByLine": [
                  "Line 1 (`enum InputError: Error { case negative }`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`func check(_ n: Int) throws -> Int { if n < 0 { throw InputError.negative }; return n }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`print((try? check(-1)) ?? 0)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: try? converts a throwing call into an Optional safely when you only care about nil vs value."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling (throws, do-catch, try?) in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using try! on network/disk calls (crashes immediately if an error is thrown!). Fix: Reserve try! only for static bundled resources verified by tests."
            ],
            "bestPractices": [
              "Reserve try! only for static bundled resources verified by tests."
            ],
            "recap": "Error Handling (throws, do-catch, try?) lets you handle recoverable failures explicitly with typed throwing functions in Swift. Key rule to remember: Reserve try! only for static bundled resources verified by tests.",
            "practice": "Catch errors cleanly in Swift.",
            "solution": "do { try work() } catch { print(error) }"
          }
        ],
        "practicalTask": {
          "title": "Error Handling (throws, do-catch, try?) Practice",
          "goal": "Experiment with Error Handling (throws, do-catch, try?) in Swift.",
          "steps": [
            "Read the lesson overview and trace how Error Handling (throws, do-catch, try?) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "enum InputError: Error { case negative }\nfunc check(_ n: Int) throws -> Int { if n < 0 { throw InputError.negative }; return n }\nprint((try? check(-1)) ?? 0)",
          "expected": "0"
        },
        "quiz": [
          {
            "q": "In Swift (Error Handling (throws, do-catch, try?)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Reserve try! only for static bundled resources verified by tests.",
              "Using try! on network/disk calls (crashes immediately if an error is thrown!).",
              "Skip testing edge cases and assume defaults handle Error Handling (throws, do-catch, try?)",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Reserve try! only for static bundled resources verified by tests."
          }
        ]
      },
      {
        "title": "12. Codable & JSON Serialization",
        "summary": "Encode and decode JSON cleanly with zero manual dictionary parsing.",
        "lessons": [
          {
            "title": "Codable & JSON Serialization",
            "overview": "Encode and decode JSON cleanly with zero manual dictionary parsing.",
            "why": "Codable & JSON Serialization is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: JSONDecoder maps snake_case API keys automatically via keyDecodingStrategy = .convertFromSnakeCase.",
            "steps": [
              "Start with the core goal: Encode and decode JSON cleanly with zero manual dictionary parsing.",
              "Study the standard syntax pattern (`import Foundation`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"name\":\"Swift\"}`).",
              "Avoid common pitfalls (Writing error-prone manual [String: Any] casts), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import Foundation",
            "examples": [
              {
                "title": "Codable & JSON Serialization — Simple Example",
                "lang": "Swift",
                "code": "import Foundation\nstruct Tag: Codable { let name: String }\nlet data = try JSONEncoder().encode(Tag(name: \"Swift\"))\nprint(String(data: data, encoding: .utf8)!)",
                "output": "{\"name\":\"Swift\"}",
                "lineByLine": [
                  "Line 1 (`import Foundation`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`struct Tag: Codable { let name: String }`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`let data = try JSONEncoder().encode(Tag(name: \"Swift\"))`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`print(String(data: data, encoding: .utf8)!)`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: JSONDecoder maps snake_case API keys automatically via keyDecodingStrategy = .convertFromSnakeCase."
                ]
              }
            ],
            "useCases": [
              "Applying Codable & JSON Serialization in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing error-prone manual [String: Any] casts. Fix: Define CodingKeys enum when JSON keys differ from Swift property names."
            ],
            "bestPractices": [
              "Define CodingKeys enum when JSON keys differ from Swift property names."
            ],
            "recap": "Codable & JSON Serialization lets you encode and decode json cleanly with zero manual dictionary parsing in Swift. Key rule to remember: Define CodingKeys enum when JSON keys differ from Swift property names.",
            "practice": "Strategy decoding snake_case JSON to camelCase?",
            "solution": ".convertFromSnakeCase"
          }
        ],
        "practicalTask": {
          "title": "Codable & JSON Serialization Practice",
          "goal": "Experiment with Codable & JSON Serialization in Swift.",
          "steps": [
            "Read the lesson overview and trace how Codable & JSON Serialization behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import Foundation\nstruct Tag: Codable { let name: String }\nlet data = try JSONEncoder().encode(Tag(name: \"Swift\"))\nprint(String(data: data, encoding: .utf8)!)",
          "expected": "{\"name\":\"Swift\"}"
        },
        "quiz": [
          {
            "q": "In Swift (Codable & JSON Serialization), which practice should you follow to avoid common mistakes?",
            "options": [
              "Define CodingKeys enum when JSON keys differ from Swift property names.",
              "Writing error-prone manual [String: Any] casts.",
              "Skip testing edge cases and assume defaults handle Codable & JSON Serialization",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Define CodingKeys enum when JSON keys differ from Swift property names."
          }
        ]
      },
      {
        "title": "13. ARC & Memory Management (weak / unowned)",
        "summary": "Prevent retain cycles cleanly in delegates and closures.",
        "lessons": [
          {
            "title": "ARC & Memory Management (weak / unowned)",
            "overview": "Prevent retain cycles cleanly in delegates and closures.",
            "why": "ARC & Memory Management (weak / unowned) is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: ARC automatically frees objects when strong retain count hits zero.",
            "steps": [
              "Start with the core goal: Prevent retain cycles cleanly in delegates and closures.",
              "Study the standard syntax pattern (`class Parent {}`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`weak prevents strong reference cycles`).",
              "Avoid common pitfalls (Two objects holding strong references to each other (memory leak!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "class Parent {}",
            "examples": [
              {
                "title": "ARC & Memory Management (weak / unowned) — Simple Example",
                "lang": "Swift",
                "code": "class Parent {}\nclass Child { weak var parent: Parent? }\nprint(\"weak prevents strong reference cycles\")",
                "output": "weak prevents strong reference cycles",
                "lineByLine": [
                  "Line 1 (`class Parent {}`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`class Child { weak var parent: Parent? }`): Executes a core Swift step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print(\"weak prevents strong reference cycles\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: ARC automatically frees objects when strong retain count hits zero."
                ]
              }
            ],
            "useCases": [
              "Applying ARC & Memory Management (weak / unowned) in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Two objects holding strong references to each other (memory leak!). Fix: Use weak var for delegates and [weak self] in async callbacks."
            ],
            "bestPractices": [
              "Use weak var for delegates and [weak self] in async callbacks."
            ],
            "recap": "ARC & Memory Management (weak / unowned) lets you prevent retain cycles cleanly in delegates and closures in Swift. Key rule to remember: Use weak var for delegates and [weak self] in async callbacks.",
            "practice": "Why must weak properties always be optional var?",
            "solution": "ARC sets them to nil automatically when the target deallocates."
          }
        ],
        "practicalTask": {
          "title": "ARC & Memory Management (weak / unowned) Practice",
          "goal": "Experiment with ARC & Memory Management (weak / unowned) in Swift.",
          "steps": [
            "Read the lesson overview and trace how ARC & Memory Management (weak / unowned) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "class Parent {}\nclass Child { weak var parent: Parent? }\nprint(\"weak prevents strong reference cycles\")",
          "expected": "weak prevents strong reference cycles"
        },
        "quiz": [
          {
            "q": "In Swift (ARC & Memory Management (weak / unowned)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use weak var for delegates and [weak self] in async callbacks.",
              "Two objects holding strong references to each other (memory leak!).",
              "Skip testing edge cases and assume defaults handle ARC & Memory Management (weak / unowned)",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use weak var for delegates and [weak self] in async callbacks."
          }
        ]
      },
      {
        "title": "14. Swift Concurrency (async/await & Actors)",
        "summary": "Write race-free concurrent code with async/await, Task, and actor.",
        "lessons": [
          {
            "title": "Swift Concurrency (async/await & Actors)",
            "overview": "Write race-free concurrent code with async/await, Task, and actor.",
            "why": "Swift Concurrency (async/await & Actors) is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Actors serialize access to their state automatically—compiler prevents data races.",
            "steps": [
              "Start with the core goal: Write race-free concurrent code with async/await, Task, and actor.",
              "Study the standard syntax pattern (`// actor Counter { var n = 0; func inc() { n += 1 } }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Actors protect mutable state from data races`).",
              "Avoid common pitfalls (Updating UI state on a background thread (mark UI classes @MainActor!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// actor Counter { var n = 0; func inc() { n += 1 } }",
            "examples": [
              {
                "title": "Swift Concurrency (async/await & Actors) — Simple Example",
                "lang": "Swift",
                "code": "// actor Counter { var n = 0; func inc() { n += 1 } }\nprint(\"Actors protect mutable state from data races\")",
                "output": "Actors protect mutable state from data races",
                "lineByLine": [
                  "Line 1 (Comment): actor Counter { var n = 0; func inc() { n += 1 } }",
                  "Line 2 (`print(\"Actors protect mutable state from data races\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Actors serialize access to their state automatically—compiler prevents data races."
                ]
              }
            ],
            "useCases": [
              "Applying Swift Concurrency (async/await & Actors) in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Updating UI state on a background thread (mark UI classes @MainActor!). Fix: Annotate view models with @MainActor for safe UI updates."
            ],
            "bestPractices": [
              "Annotate view models with @MainActor for safe UI updates."
            ],
            "recap": "Swift Concurrency (async/await & Actors) lets you write race-free concurrent code with async/await, task, and actor in Swift. Key rule to remember: Annotate view models with @MainActor for safe UI updates.",
            "practice": "Attribute ensuring code runs on the main UI thread?",
            "solution": "@MainActor"
          }
        ],
        "practicalTask": {
          "title": "Swift Concurrency (async/await & Actors) Practice",
          "goal": "Experiment with Swift Concurrency (async/await & Actors) in Swift.",
          "steps": [
            "Read the lesson overview and trace how Swift Concurrency (async/await & Actors) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// actor Counter { var n = 0; func inc() { n += 1 } }\nprint(\"Actors protect mutable state from data races\")",
          "expected": "Actors protect mutable state from data races"
        },
        "quiz": [
          {
            "q": "In Swift (Swift Concurrency (async/await & Actors)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Annotate view models with @MainActor for safe UI updates.",
              "Updating UI state on a background thread (mark UI classes @MainActor!).",
              "Skip testing edge cases and assume defaults handle Swift Concurrency (async/await & Actors)",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Annotate view models with @MainActor for safe UI updates."
          }
        ]
      },
      {
        "title": "15. SwiftUI & Swift Package Manager Basics",
        "summary": "Build declarative UIs with @State and organize modules with SPM.",
        "lessons": [
          {
            "title": "SwiftUI & Swift Package Manager Basics",
            "overview": "Build declarative UIs with @State and organize modules with SPM.",
            "why": "SwiftUI & Swift Package Manager Basics is an essential building block in Swift. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Swift Package Manager handles dependencies natively inside Package.swift.",
            "steps": [
              "Start with the core goal: Build declarative UIs with @State and organize modules with SPM.",
              "Study the standard syntax pattern (`// struct CounterView: View { @State private var n = 0; var body: some View { Button(\"\\(n)\") { n += 1 } } }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`SwiftUI updates automatically from @State`).",
              "Avoid common pitfalls (Mutating @State from outside the View instead of passing @Binding), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// struct CounterView: View { @State private var n = 0; var body: some View { Button(\"\\(n)\") { n += 1 } } }",
            "examples": [
              {
                "title": "SwiftUI & Swift Package Manager Basics — Simple Example",
                "lang": "Swift",
                "code": "// struct CounterView: View { @State private var n = 0; var body: some View { Button(\"\\(n)\") { n += 1 } } }\nprint(\"SwiftUI updates automatically from @State\")",
                "output": "SwiftUI updates automatically from @State",
                "lineByLine": [
                  "Line 1 (Comment): struct CounterView: View { @State private var n = 0; var body: some View { Button(\"\\(n)\") { n += 1 } } }",
                  "Line 2 (`print(\"SwiftUI updates automatically from @State\")`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Swift Package Manager handles dependencies natively inside Package.swift."
                ]
              }
            ],
            "useCases": [
              "Applying SwiftUI & Swift Package Manager Basics in day-to-day Swift development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Mutating @State from outside the View instead of passing @Binding."
            ],
            "bestPractices": [
              "Write unit tests with Swift Testing (@Test #expect) or XCTest."
            ],
            "recap": "SwiftUI & Swift Package Manager Basics lets you build declarative uis with @state and organize modules with spm in Swift. Key rule to remember: Write unit tests with Swift Testing (@Test #expect) or XCTest.",
            "practice": "Property wrapper binding child control to parent @State?",
            "solution": "@Binding"
          }
        ],
        "practicalTask": {
          "title": "SwiftUI & Swift Package Manager Basics Practice",
          "goal": "Experiment with SwiftUI & Swift Package Manager Basics in Swift.",
          "steps": [
            "Read the lesson overview and trace how SwiftUI & Swift Package Manager Basics behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// struct CounterView: View { @State private var n = 0; var body: some View { Button(\"\\(n)\") { n += 1 } } }\nprint(\"SwiftUI updates automatically from @State\")",
          "expected": "SwiftUI updates automatically from @State"
        },
        "quiz": [
          {
            "q": "In Swift (SwiftUI & Swift Package Manager Basics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Write unit tests with Swift Testing (@Test #expect) or XCTest.",
              "Mutating @State from outside the View instead of passing @Binding.",
              "Skip testing edge cases and assume defaults handle SwiftUI & Swift Package Manager Basics",
              "Copy code blindly without checking Swift output or types"
            ],
            "answer": 0,
            "explain": "Correct! Write unit tests with Swift Testing (@Test #expect) or XCTest."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Swift Habit Streak Calculator",
        "difficulty": "Intermediate",
        "description": "Build a Swift struct and unit-tested streak calculator ready to drop into a SwiftUI app.",
        "skills": [
          "Structs",
          "Optionals",
          "Array map/filter"
        ],
        "requirements": [
          "Track completed dates.",
          "Compute longest streak safely."
        ],
        "setup": "swift package init --type executable",
        "plan": [
          "Define Habit struct.",
          "Implement streak method.",
          "Test with swift test."
        ],
        "starterCode": "struct Habit { let title: String; var days: Set<String> }",
        "explanation": "Set<String> deduplicates completed days automatically.",
        "expectedResult": "Clean Swift module ready for iOS.",
        "extensions": [
          "Wrap in a SwiftUI ContentView."
        ]
      }
    ]
  },
  "dart": {
    "id": "dart",
    "title": "Dart",
    "category": "Programming Languages",
    "difficulty": "Beginner",
    "intro": "Dart is a client-optimized, sound null-safe language by Google powering cross-platform Flutter apps for Android, iOS, web, and desktop.",
    "prerequisites": [
      "Basic programming logic"
    ],
    "outcomes": [
      "Use sound null safety (?, ??, late)",
      "Write async/await Futures and Streams",
      "Define clean classes with named parameters"
    ],
    "modules": [
      {
        "title": "1. Dart Setup & main() Entry Point",
        "summary": "Run fast ahead-of-time or JIT Dart code for CLI, server, and Flutter.",
        "lessons": [
          {
            "title": "Dart Setup & main() Entry Point",
            "overview": "Run fast ahead-of-time or JIT Dart code for CLI, server, and Flutter.",
            "why": "Dart Setup & main() Entry Point is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Dart powers Flutter with sub-second stateful Hot Reload.",
            "steps": [
              "Start with the core goal: Run fast ahead-of-time or JIT Dart code for CLI, server, and Flutter.",
              "Study the standard syntax pattern (`void main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Dart!`).",
              "Avoid common pitfalls (Forgetting semicolons ';' at statement ends), then try the Practice Exercise below before moving on."
            ],
            "syntax": "void main() {",
            "examples": [
              {
                "title": "Dart Setup & main() Entry Point — Simple Example",
                "lang": "Dart",
                "code": "void main() {\n  print('Hello, Dart!');\n}",
                "output": "Hello, Dart!",
                "lineByLine": [
                  "Line 1 (`void main() {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`print('Hello, Dart!');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Dart powers Flutter with sub-second stateful Hot Reload."
                ]
              }
            ],
            "useCases": [
              "Applying Dart Setup & main() Entry Point in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting semicolons ';' at statement ends. Fix: Format files uniformly with dart format ."
            ],
            "bestPractices": [
              "Format files uniformly with dart format ."
            ],
            "recap": "Dart Setup & main() Entry Point lets you run fast ahead-of-time or jit dart code for cli, server, and flutter in Dart. Key rule to remember: Format files uniformly with dart format .",
            "practice": "Command to run a Dart file?",
            "solution": "dart run bin/main.dart"
          }
        ],
        "practicalTask": {
          "title": "Dart Setup & main() Entry Point Practice",
          "goal": "Experiment with Dart Setup & main() Entry Point in Dart.",
          "steps": [
            "Read the lesson overview and trace how Dart Setup & main() Entry Point behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "void main() {\n  print('Hello, Dart!');\n}",
          "expected": "Hello, Dart!"
        },
        "quiz": [
          {
            "q": "In Dart (Dart Setup & main() Entry Point), which practice should you follow to avoid common mistakes?",
            "options": [
              "Format files uniformly with dart format .",
              "Forgetting semicolons ';' at statement ends.",
              "Skip testing edge cases and assume defaults handle Dart Setup & main() Entry Point",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Format files uniformly with dart format ."
          }
        ]
      },
      {
        "title": "2. Variables: final, const & var",
        "summary": "Understand compile-time const vs runtime-once final.",
        "lessons": [
          {
            "title": "Variables: final, const & var",
            "overview": "Understand compile-time const vs runtime-once final.",
            "why": "Variables: final, const & var is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: const objects are canonicalized at compile time (great for Flutter widgets!).",
            "steps": [
              "Start with the core goal: Understand compile-time const vs runtime-once final.",
              "Study the standard syntax pattern (`void main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`3 2026-...`).",
              "Avoid common pitfalls (Trying to assign DateTime.now() to a const variable (must be final)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "void main() {",
            "examples": [
              {
                "title": "Variables: final, const & var — Simple Example",
                "lang": "Dart",
                "code": "void main() {\n  const maxRetries = 3;\n  final now = DateTime.now();\n  print('$maxRetries $now');\n}",
                "output": "3 2026-...",
                "lineByLine": [
                  "Line 1 (`void main() {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const maxRetries = 3;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`final now = DateTime.now();`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print('$maxRetries $now');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: const objects are canonicalized at compile time (great for Flutter widgets!)."
                ]
              }
            ],
            "useCases": [
              "Applying Variables: final, const & var in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Trying to assign DateTime.now() to a const variable (must be final). Fix: Prefer final for local variables that aren't reassigned."
            ],
            "bestPractices": [
              "Prefer final for local variables that aren't reassigned."
            ],
            "recap": "Variables: final, const & var lets you understand compile-time const vs runtime-once final in Dart. Key rule to remember: Prefer final for local variables that aren't reassigned.",
            "practice": "Difference between final and const?",
            "solution": "final is set once at runtime; const is fixed at compile time."
          }
        ],
        "practicalTask": {
          "title": "Variables: final, const & var Practice",
          "goal": "Experiment with Variables: final, const & var in Dart.",
          "steps": [
            "Read the lesson overview and trace how Variables: final, const & var behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "void main() {\n  const maxRetries = 3;\n  final now = DateTime.now();\n  print('$maxRetries $now');\n}",
          "expected": "3 2026-..."
        },
        "quiz": [
          {
            "q": "In Dart (Variables: final, const & var), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer final for local variables that aren't reassigned.",
              "Trying to assign DateTime.now() to a const variable (must be final).",
              "Skip testing edge cases and assume defaults handle Variables: final, const & var",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer final for local variables that aren't reassigned."
          }
        ]
      },
      {
        "title": "3. Sound Null Safety (?, ??, !)",
        "summary": "Write null-safe code verified by the Dart analyzer.",
        "lessons": [
          {
            "title": "Sound Null Safety (?, ??, !)",
            "overview": "Write null-safe code verified by the Dart analyzer.",
            "why": "Sound Null Safety (?, ??, !) is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Non-nullable types like String can never hold null at runtime.",
            "steps": [
              "Start with the core goal: Write null-safe code verified by the Dart analyzer.",
              "Study the standard syntax pattern (`void main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`0`).",
              "Avoid common pitfalls (Using the bang operator bio! blindly when bio might be null), then try the Practice Exercise below before moving on."
            ],
            "syntax": "void main() {",
            "examples": [
              {
                "title": "Sound Null Safety (?, ??, !) — Simple Example",
                "lang": "Dart",
                "code": "void main() {\n  String? bio;\n  print(bio?.length ?? 0);\n}",
                "output": "0",
                "lineByLine": [
                  "Line 1 (`void main() {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`String? bio;`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print(bio?.length ?? 0);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Non-nullable types like String can never hold null at runtime."
                ]
              }
            ],
            "useCases": [
              "Applying Sound Null Safety (?, ??, !) in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using the bang operator bio! blindly when bio might be null. Fix: Use ?. and ?? or promote via `if (bio != null) { ... }`."
            ],
            "bestPractices": [
              "Use ?. and ?? or promote via `if (bio != null) { ... }`."
            ],
            "recap": "Sound Null Safety (?, ??, !) lets you write null-safe code verified by the dart analyzer in Dart. Key rule to remember: Use ?. and ?? or promote via `if (bio != null) { ... }`.",
            "practice": "Fallback to 'Guest' when String? name is null.",
            "solution": "name ?? 'Guest'"
          }
        ],
        "practicalTask": {
          "title": "Sound Null Safety (?, ??, !) Practice",
          "goal": "Experiment with Sound Null Safety (?, ??, !) in Dart.",
          "steps": [
            "Read the lesson overview and trace how Sound Null Safety (?, ??, !) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "void main() {\n  String? bio;\n  print(bio?.length ?? 0);\n}",
          "expected": "0"
        },
        "quiz": [
          {
            "q": "In Dart (Sound Null Safety (?, ??, !)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use ?. and ?? or promote via `if (bio != null) { ... }`.",
              "Using the bang operator bio! blindly when bio might be null.",
              "Skip testing edge cases and assume defaults handle Sound Null Safety (?, ??, !)",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use ?. and ?? or promote via `if (bio != null) { ... }`."
          }
        ]
      },
      {
        "title": "4. Control Flow & Pattern Matching (Dart 3)",
        "summary": "Use if, for, and exhaustive Dart 3 switch expressions.",
        "lessons": [
          {
            "title": "Control Flow & Pattern Matching (Dart 3)",
            "overview": "Use if, for, and exhaustive Dart 3 switch expressions.",
            "why": "Control Flow & Pattern Matching (Dart 3) is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Dart 3 switch expressions return values and support record/object destructuring.",
            "steps": [
              "Start with the core goal: Use if, for, and exhaustive Dart 3 switch expressions.",
              "Study the standard syntax pattern (`void main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Great`).",
              "Avoid common pitfalls (Forgetting break or default in older switch statements), then try the Practice Exercise below before moving on."
            ],
            "syntax": "void main() {",
            "examples": [
              {
                "title": "Control Flow & Pattern Matching (Dart 3) — Simple Example",
                "lang": "Dart",
                "code": "void main() {\n  var score = 85;\n  var label = switch (score) { >= 80 => 'Great', _ => 'Keep going' };\n  print(label);\n}",
                "output": "Great",
                "lineByLine": [
                  "Line 1 (`void main() {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`var score = 85;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`var label = switch (score) { >= 80 => 'Great', _ => 'Keep going' };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`print(label);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Dart 3 switch expressions return values and support record/object destructuring."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow & Pattern Matching (Dart 3) in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting break or default in older switch statements. Fix: Use collection-if and collection-for inside Flutter widget lists!"
            ],
            "bestPractices": [
              "Use collection-if and collection-for inside Flutter widget lists!"
            ],
            "recap": "Control Flow & Pattern Matching (Dart 3) lets you use if, for, and exhaustive dart 3 switch expressions in Dart. Key rule to remember: Use collection-if and collection-for inside Flutter widget lists!",
            "practice": "Build [0, 2, 4] using collection-for.",
            "solution": "[for (var i = 0; i < 3; i++) i * 2]"
          }
        ],
        "practicalTask": {
          "title": "Control Flow & Pattern Matching (Dart 3) Practice",
          "goal": "Experiment with Control Flow & Pattern Matching (Dart 3) in Dart.",
          "steps": [
            "Read the lesson overview and trace how Control Flow & Pattern Matching (Dart 3) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "void main() {\n  var score = 85;\n  var label = switch (score) { >= 80 => 'Great', _ => 'Keep going' };\n  print(label);\n}",
          "expected": "Great"
        },
        "quiz": [
          {
            "q": "In Dart (Control Flow & Pattern Matching (Dart 3)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use collection-if and collection-for inside Flutter widget lists!",
              "Forgetting break or default in older switch statements.",
              "Skip testing edge cases and assume defaults handle Control Flow & Pattern Matching (Dart 3)",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use collection-if and collection-for inside Flutter widget lists!"
          }
        ]
      },
      {
        "title": "5. Lists, Sets & Maps",
        "summary": "Create typed collections and combine them cleanly with spread (...).",
        "lessons": [
          {
            "title": "Lists, Sets & Maps",
            "overview": "Create typed collections and combine them cleanly with spread (...).",
            "why": "Lists, Sets & Maps is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Null-aware spread (...?) safely skips null lists.",
            "steps": [
              "Start with the core goal: Create typed collections and combine them cleanly with spread (...).",
              "Study the standard syntax pattern (`void main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[1, 2, 3]`).",
              "Avoid common pitfalls (Forgetting Map keys return nullable V? (map['missing'] is null)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "void main() {",
            "examples": [
              {
                "title": "Lists, Sets & Maps — Simple Example",
                "lang": "Dart",
                "code": "void main() {\n  final a = [1, 2];\n  final b = [...a, 3];\n  print(b);\n}",
                "output": "[1, 2, 3]",
                "lineByLine": [
                  "Line 1 (`void main() {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`final a = [1, 2];`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`final b = [...a, 3];`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print(b);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Null-aware spread (...?) safely skips null lists."
                ]
              }
            ],
            "useCases": [
              "Applying Lists, Sets & Maps in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting Map keys return nullable V? (map['missing'] is null). Fix: Use Set<T> for O(1) .contains() checks."
            ],
            "bestPractices": [
              "Use Set<T> for O(1) .contains() checks."
            ],
            "recap": "Lists, Sets & Maps lets you create typed collections and combine them cleanly with spread (...) in Dart. Key rule to remember: Use Set<T> for O(1) .contains() checks.",
            "practice": "Create an empty Set<String> (not Map!).",
            "solution": "final s = <String>{};"
          }
        ],
        "practicalTask": {
          "title": "Lists, Sets & Maps Practice",
          "goal": "Experiment with Lists, Sets & Maps in Dart.",
          "steps": [
            "Read the lesson overview and trace how Lists, Sets & Maps behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "void main() {\n  final a = [1, 2];\n  final b = [...a, 3];\n  print(b);\n}",
          "expected": "[1, 2, 3]"
        },
        "quiz": [
          {
            "q": "In Dart (Lists, Sets & Maps), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Set<T> for O(1) .contains() checks.",
              "Forgetting Map keys return nullable V? (map['missing'] is null).",
              "Skip testing edge cases and assume defaults handle Lists, Sets & Maps",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Set<T> for O(1) .contains() checks."
          }
        ]
      },
      {
        "title": "6. Functions & Named Parameters",
        "summary": "Use required named parameters and arrow => syntax.",
        "lessons": [
          {
            "title": "Named Parameters, Null Safety & Futures",
            "overview": "Dart functions frequently use curly-brace named parameters ({required this.title}) which make Flutter widget trees super readable.",
            "why": "Sound null safety guarantees non-nullable variables can never hold null at runtime.",
            "steps": [
              "Use final for immutable locals.",
              "Use required for mandatory named params.",
              "Await Futures with async/await."
            ],
            "syntax": "class Lesson { final String title; const Lesson({required this.title}); }",
            "examples": [
              {
                "title": "Dart Class & Async Future",
                "lang": "Dart",
                "code": "class Course {\n  final String name;\n  final int lessons;\n  const Course({required this.name, this.lessons = 10});\n}\n\nFuture<void> main() async {\n  const c = Course(name: 'Dart & Flutter', lessons: 14);\n  await Future.delayed(Duration(milliseconds: 50));\n  print('${c.name}: ${c.lessons} lessons');\n}",
                "output": "Dart & Flutter: 14 lessons",
                "lineByLine": [
                  "Line 1 (`class Course {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`final String name;`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`final int lessons;`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`const Course({required this.name, this.lessons = 10});`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`Future<void> main() async {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: this.lessons = 10 provides a clean default named value."
                ]
              }
            ],
            "useCases": [
              "Applying Named Parameters, Null Safety & Futures in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting 'required' on a non-nullable named parameter. Fix: Use const constructors whenever fields are compile-time constants."
            ],
            "bestPractices": [
              "Use const constructors whenever fields are compile-time constants."
            ],
            "recap": "Dart combines sound null safety, named parameters, and clean async Futures.",
            "practice": "Write a Dart function greet({required String name, String role = 'Student'}).",
            "solution": "String greet({required String name, String role = 'Student'}) => '$name ($role)';"
          }
        ],
        "practicalTask": {
          "title": "Functions & Named Parameters Mini-Task",
          "goal": "Practice Functions & Named Parameters in Dart.",
          "steps": [
            "Read the lesson overview and trace how Named Parameters, Null Safety & Futures behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "class Course {\n  final String name;\n  final int lessons;\n  const Course({required this.name, this.lessons = 10});\n}\n\nFuture<void> main() async {\n  const c = Course(name: 'Dart & Flutter', lessons: 14);\n  await Future.delayed(Duration(milliseconds: 50));\n  print('${c.name}: ${c.lessons} lessons');\n}",
          "expected": "Dart & Flutter: 14 lessons"
        },
        "quiz": [
          {
            "q": "In Dart (Functions & Named Parameters), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use const constructors whenever fields are compile-time constants.",
              "Forgetting 'required' on a non-nullable named parameter.",
              "Skip testing edge cases and assume defaults handle Functions & Named Parameters",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use const constructors whenever fields are compile-time constants."
          }
        ]
      },
      {
        "title": "7. Classes, Constructors & Factories",
        "summary": "Define clean models with constructor shorthand and factory constructors.",
        "lessons": [
          {
            "title": "Classes, Constructors & Factories",
            "overview": "Define clean models with constructor shorthand and factory constructors.",
            "why": "Classes, Constructors & Factories is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: this.x shorthand assigns fields directly before constructor body.",
            "steps": [
              "Start with the core goal: Define clean models with constructor shorthand and factory constructors.",
              "Study the standard syntax pattern (`class Point {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`2`).",
              "Avoid common pitfalls (Forgetting const constructor on immutable value classes), then try the Practice Exercise below before moving on."
            ],
            "syntax": "class Point {",
            "examples": [
              {
                "title": "Classes, Constructors & Factories — Simple Example",
                "lang": "Dart",
                "code": "class Point {\n  final int x, y;\n  const Point(this.x, this.y);\n}\nvoid main() => print(const Point(2, 5).x);",
                "output": "2",
                "lineByLine": [
                  "Line 1 (`class Point {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`final int x, y;`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const Point(this.x, this.y);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`void main() => print(const Point(2, 5).x);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: this.x shorthand assigns fields directly before constructor body."
                ]
              }
            ],
            "useCases": [
              "Applying Classes, Constructors & Factories in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting const constructor on immutable value classes. Fix: Use named constructors like Point.origin() for clarity."
            ],
            "bestPractices": [
              "Use named constructors like Point.origin() for clarity."
            ],
            "recap": "Classes, Constructors & Factories lets you define clean models with constructor shorthand and factory constructors in Dart. Key rule to remember: Use named constructors like Point.origin() for clarity.",
            "practice": "Create a factory constructor signature.",
            "solution": "factory User.fromJson(Map<String, dynamic> j)"
          }
        ],
        "practicalTask": {
          "title": "Classes, Constructors & Factories Practice",
          "goal": "Experiment with Classes, Constructors & Factories in Dart.",
          "steps": [
            "Read the lesson overview and trace how Classes, Constructors & Factories behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "class Point {\n  final int x, y;\n  const Point(this.x, this.y);\n}\nvoid main() => print(const Point(2, 5).x);",
          "expected": "2"
        },
        "quiz": [
          {
            "q": "In Dart (Classes, Constructors & Factories), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use named constructors like Point.origin() for clarity.",
              "Forgetting const constructor on immutable value classes.",
              "Skip testing edge cases and assume defaults handle Classes, Constructors & Factories",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use named constructors like Point.origin() for clarity."
          }
        ]
      },
      {
        "title": "8. Mixins, Enums & Extension Methods",
        "summary": "Share behavior with mixins and add utility methods via extensions.",
        "lessons": [
          {
            "title": "Mixins, Enums & Extension Methods",
            "overview": "Share behavior with mixins and add utility methods via extensions.",
            "why": "Mixins, Enums & Extension Methods is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Enhanced enums in Dart can hold fields and methods directly!",
            "steps": [
              "Start with the core goal: Share behavior with mixins and add utility methods via extensions.",
              "Study the standard syntax pattern (`extension Cap on String { String cap() => isEmpty ? '' : this[0].toUpperCase() + substring(1); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Dart`).",
              "Avoid common pitfalls (Overusing inheritance when a mixin or extension is simpler), then try the Practice Exercise below before moving on."
            ],
            "syntax": "extension Cap on String { String cap() => isEmpty ? '' : this[0].toUpperCase() + substring(1); }",
            "examples": [
              {
                "title": "Mixins, Enums & Extension Methods — Simple Example",
                "lang": "Dart",
                "code": "extension Cap on String { String cap() => isEmpty ? '' : this[0].toUpperCase() + substring(1); }\nvoid main() => print('dart'.cap());",
                "output": "Dart",
                "lineByLine": [
                  "Line 1 (`extension Cap on String { String cap() => isEmpty ? '' : this[0].toUpperCase() + substring(1); }`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`void main() => print('dart'.cap());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Enhanced enums in Dart can hold fields and methods directly!"
                ]
              }
            ],
            "useCases": [
              "Applying Mixins, Enums & Extension Methods in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Overusing inheritance when a mixin or extension is simpler. Fix: Use sealed class hierarchies for exhaustive state switches."
            ],
            "bestPractices": [
              "Use sealed class hierarchies for exhaustive state switches."
            ],
            "recap": "Mixins, Enums & Extension Methods lets you share behavior with mixins and add utility methods via extensions in Dart. Key rule to remember: Use sealed class hierarchies for exhaustive state switches.",
            "practice": "Keyword enabling multiple behavior reuse in Dart?",
            "solution": "mixin (applied with 'with')"
          }
        ],
        "practicalTask": {
          "title": "Mixins, Enums & Extension Methods Practice",
          "goal": "Experiment with Mixins, Enums & Extension Methods in Dart.",
          "steps": [
            "Read the lesson overview and trace how Mixins, Enums & Extension Methods behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "extension Cap on String { String cap() => isEmpty ? '' : this[0].toUpperCase() + substring(1); }\nvoid main() => print('dart'.cap());",
          "expected": "Dart"
        },
        "quiz": [
          {
            "q": "In Dart (Mixins, Enums & Extension Methods), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use sealed class hierarchies for exhaustive state switches.",
              "Overusing inheritance when a mixin or extension is simpler.",
              "Skip testing edge cases and assume defaults handle Mixins, Enums & Extension Methods",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use sealed class hierarchies for exhaustive state switches."
          }
        ]
      },
      {
        "title": "9. Records & Destructuring (Dart 3)",
        "summary": "Return multiple typed values cleanly without wrapper classes.",
        "lessons": [
          {
            "title": "Records & Destructuring (Dart 3)",
            "overview": "Return multiple typed values cleanly without wrapper classes.",
            "why": "Records & Destructuring (Dart 3) is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Records are lightweight, immutable, and have automatic value equality.",
            "steps": [
              "Start with the core goal: Return multiple typed values cleanly without wrapper classes.",
              "Study the standard syntax pattern (`(int, String) pair() => (1, 'Dart');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1: Dart`).",
              "Avoid common pitfalls (Creating throwaway Pair classes just to return 2 values from a helper), then try the Practice Exercise below before moving on."
            ],
            "syntax": "(int, String) pair() => (1, 'Dart');",
            "examples": [
              {
                "title": "Records & Destructuring (Dart 3) — Simple Example",
                "lang": "Dart",
                "code": "(int, String) pair() => (1, 'Dart');\nvoid main() {\n  final (id, name) = pair();\n  print('$id: $name');\n}",
                "output": "1: Dart",
                "lineByLine": [
                  "Line 1 (`(int, String) pair() => (1, 'Dart');`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`void main() {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`final (id, name) = pair();`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print('$id: $name');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Records are lightweight, immutable, and have automatic value equality."
                ]
              }
            ],
            "useCases": [
              "Applying Records & Destructuring (Dart 3) in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Creating throwaway Pair classes just to return 2 values from a helper. Fix: Use named record fields ({int min, int max}) for 2+ fields of the same type."
            ],
            "bestPractices": [
              "Use named record fields ({int min, int max}) for 2+ fields of the same type."
            ],
            "recap": "Records & Destructuring (Dart 3) lets you return multiple typed values cleanly without wrapper classes in Dart. Key rule to remember: Use named record fields ({int min, int max}) for 2+ fields of the same type.",
            "practice": "Destructure (a, b) from (10, 20).",
            "solution": "final (a, b) = (10, 20);"
          }
        ],
        "practicalTask": {
          "title": "Records & Destructuring (Dart 3) Practice",
          "goal": "Experiment with Records & Destructuring (Dart 3) in Dart.",
          "steps": [
            "Read the lesson overview and trace how Records & Destructuring (Dart 3) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "(int, String) pair() => (1, 'Dart');\nvoid main() {\n  final (id, name) = pair();\n  print('$id: $name');\n}",
          "expected": "1: Dart"
        },
        "quiz": [
          {
            "q": "In Dart (Records & Destructuring (Dart 3)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use named record fields ({int min, int max}) for 2+ fields of the same type.",
              "Creating throwaway Pair classes just to return 2 values from a helper.",
              "Skip testing edge cases and assume defaults handle Records & Destructuring (Dart 3)",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use named record fields ({int min, int max}) for 2+ fields of the same type."
          }
        ]
      },
      {
        "title": "10. Error Handling (try / on / catch)",
        "summary": "Catch specific exception classes with 'on' and rethrow safely.",
        "lessons": [
          {
            "title": "Error Handling (try / on / catch)",
            "overview": "Catch specific exception classes with 'on' and rethrow safely.",
            "why": "Error Handling (try / on / catch) is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 'on FormatException' matches only that exact exception type cleanly.",
            "steps": [
              "Start with the core goal: Catch specific exception classes with 'on' and rethrow safely.",
              "Study the standard syntax pattern (`void main() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Bad format: Invalid radix-10 number`).",
              "Avoid common pitfalls (Using 'throw e' inside catch (resets stack trace—use 'rethrow'!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "void main() {",
            "examples": [
              {
                "title": "Error Handling (try / on / catch) — Simple Example",
                "lang": "Dart",
                "code": "void main() {\n  try { int.parse('abc'); }\n  on FormatException catch (e) { print('Bad format: ${e.message}'); }\n}",
                "output": "Bad format: Invalid radix-10 number",
                "lineByLine": [
                  "Line 1 (`void main() {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`try { int.parse('abc'); }`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 3 (`on FormatException catch (e) { print('Bad format: ${e.message}'); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 'on FormatException' matches only that exact exception type cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling (try / on / catch) in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using 'throw e' inside catch (resets stack trace—use 'rethrow'!)."
            ],
            "bestPractices": [
              "Use 'rethrow;' when forwarding a caught exception."
            ],
            "recap": "Error Handling (try / on / catch) lets you catch specific exception classes with 'on' and rethrow safely in Dart. Key rule to remember: Use 'rethrow;' when forwarding a caught exception.",
            "practice": "Keyword preserving original stack trace when rethrowing?",
            "solution": "rethrow"
          }
        ],
        "practicalTask": {
          "title": "Error Handling (try / on / catch) Practice",
          "goal": "Experiment with Error Handling (try / on / catch) in Dart.",
          "steps": [
            "Read the lesson overview and trace how Error Handling (try / on / catch) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "void main() {\n  try { int.parse('abc'); }\n  on FormatException catch (e) { print('Bad format: ${e.message}'); }\n}",
          "expected": "Bad format: Invalid radix-10 number"
        },
        "quiz": [
          {
            "q": "In Dart (Error Handling (try / on / catch)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'rethrow;' when forwarding a caught exception.",
              "Using 'throw e' inside catch (resets stack trace—use 'rethrow'!).",
              "Skip testing edge cases and assume defaults handle Error Handling (try / on / catch)",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'rethrow;' when forwarding a caught exception."
          }
        ]
      },
      {
        "title": "11. Futures & async/await",
        "summary": "Handle single async results cleanly without callback hell.",
        "lessons": [
          {
            "title": "Futures & async/await",
            "overview": "Handle single async results cleanly without callback hell.",
            "why": "Futures & async/await is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always await Futures or handle errors with try/catch.",
            "steps": [
              "Start with the core goal: Handle single async results cleanly without callback hell.",
              "Study the standard syntax pattern (`Future<String> load() async => 'Loaded!';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Loaded!`).",
              "Avoid common pitfalls (Forgetting await inside async functions (returns 'Instance of Future<...>'!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "Future<String> load() async => 'Loaded!';",
            "examples": [
              {
                "title": "Futures & async/await — Simple Example",
                "lang": "Dart",
                "code": "Future<String> load() async => 'Loaded!';\nFuture<void> main() async => print(await load());",
                "output": "Loaded!",
                "lineByLine": [
                  "Line 1 (`Future<String> load() async => 'Loaded!';`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`Future<void> main() async => print(await load());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Always await Futures or handle errors with try/catch."
                ]
              }
            ],
            "useCases": [
              "Applying Futures & async/await in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting await inside async functions (returns 'Instance of Future<...>'!). Fix: Run independent Futures concurrently with Future.wait([...])."
            ],
            "bestPractices": [
              "Run independent Futures concurrently with Future.wait([...])."
            ],
            "recap": "Futures & async/await lets you handle single async results cleanly without callback hell in Dart. Key rule to remember: Run independent Futures concurrently with Future.wait([...]).",
            "practice": "Wait for 2 Futures concurrently.",
            "solution": "await Future.wait([f1(), f2()]);"
          }
        ],
        "practicalTask": {
          "title": "Futures & async/await Practice",
          "goal": "Experiment with Futures & async/await in Dart.",
          "steps": [
            "Read the lesson overview and trace how Futures & async/await behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "Future<String> load() async => 'Loaded!';\nFuture<void> main() async => print(await load());",
          "expected": "Loaded!"
        },
        "quiz": [
          {
            "q": "In Dart (Futures & async/await), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run independent Futures concurrently with Future.wait([...]).",
              "Forgetting await inside async functions (returns 'Instance of Future<...>'!).",
              "Skip testing edge cases and assume defaults handle Futures & async/await",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run independent Futures concurrently with Future.wait([...])."
          }
        ]
      },
      {
        "title": "12. Streams & Reactive Events",
        "summary": "Listen to multi-event async sequences with Stream and await for.",
        "lessons": [
          {
            "title": "Streams & Reactive Events",
            "overview": "Listen to multi-event async sequences with Stream and await for.",
            "why": "Streams & Reactive Events is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Streams power WebSockets, file chunks, and Flutter BLoC state updates.",
            "steps": [
              "Start with the core goal: Listen to multi-event async sequences with Stream and await for.",
              "Study the standard syntax pattern (`Stream<int> ticks() async* { for (var i = 1; i <= 3; i++) yield i; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1`).",
              "Avoid common pitfalls (Subscribing to Streams without canceling StreamSubscription on dispose), then try the Practice Exercise below before moving on."
            ],
            "syntax": "Stream<int> ticks() async* { for (var i = 1; i <= 3; i++) yield i; }",
            "examples": [
              {
                "title": "Streams & Reactive Events — Simple Example",
                "lang": "Dart",
                "code": "Stream<int> ticks() async* { for (var i = 1; i <= 3; i++) yield i; }\nFuture<void> main() async { await for (final x in ticks()) print(x); }",
                "output": "1\n2\n3",
                "lineByLine": [
                  "Line 1 (`Stream<int> ticks() async* { for (var i = 1; i <= 3; i++) yield i; }`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`Future<void> main() async { await for (final x in ticks()) print(x); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Streams power WebSockets, file chunks, and Flutter BLoC state updates."
                ]
              }
            ],
            "useCases": [
              "Applying Streams & Reactive Events in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Subscribing to Streams without canceling StreamSubscription on dispose. Fix: Use async* with yield to build custom Streams cleanly."
            ],
            "bestPractices": [
              "Use async* with yield to build custom Streams cleanly."
            ],
            "recap": "Streams & Reactive Events lets you listen to multi-event async sequences with stream and await for in Dart. Key rule to remember: Use async* with yield to build custom Streams cleanly.",
            "practice": "Generator keyword for an async Stream?",
            "solution": "async*"
          }
        ],
        "practicalTask": {
          "title": "Streams & Reactive Events Practice",
          "goal": "Experiment with Streams & Reactive Events in Dart.",
          "steps": [
            "Read the lesson overview and trace how Streams & Reactive Events behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "Stream<int> ticks() async* { for (var i = 1; i <= 3; i++) yield i; }\nFuture<void> main() async { await for (final x in ticks()) print(x); }",
          "expected": "1\n2\n3"
        },
        "quiz": [
          {
            "q": "In Dart (Streams & Reactive Events), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use async* with yield to build custom Streams cleanly.",
              "Subscribing to Streams without canceling StreamSubscription on dispose.",
              "Skip testing edge cases and assume defaults handle Streams & Reactive Events",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use async* with yield to build custom Streams cleanly."
          }
        ]
      },
      {
        "title": "13. JSON Parsing & dart:convert",
        "summary": "Decode JSON strings cleanly into typed Dart models.",
        "lessons": [
          {
            "title": "JSON Parsing & dart:convert",
            "overview": "Decode JSON strings cleanly into typed Dart models.",
            "why": "JSON Parsing & dart:convert is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Write fromJson factories so UI code never relies on fragile string keys.",
            "steps": [
              "Start with the core goal: Decode JSON strings cleanly into typed Dart models.",
              "Study the standard syntax pattern (`import 'dart:convert';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Assuming jsonDecode returns a typed class automatically), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import 'dart:convert';",
            "examples": [
              {
                "title": "JSON Parsing & dart:convert — Simple Example",
                "lang": "Dart",
                "code": "import 'dart:convert';\nvoid main() {\n  final obj = jsonDecode('{\"ok\":true}') as Map<String, dynamic>;\n  print(obj['ok']);\n}",
                "output": "true",
                "lineByLine": [
                  "Line 1 (`import 'dart:convert';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`void main() {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`final obj = jsonDecode('{\"ok\":true}') as Map<String, dynamic>;`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print(obj['ok']);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Write fromJson factories so UI code never relies on fragile string keys."
                ]
              }
            ],
            "useCases": [
              "Applying JSON Parsing & dart:convert in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Assuming jsonDecode returns a typed class automatically. Fix: Catch FormatException on malformed JSON."
            ],
            "bestPractices": [
              "Catch FormatException on malformed JSON."
            ],
            "recap": "JSON Parsing & dart:convert lets you decode json strings cleanly into typed dart models in Dart. Key rule to remember: Catch FormatException on malformed JSON.",
            "practice": "Encode Dart map to JSON string.",
            "solution": "jsonEncode({'a': 1})"
          }
        ],
        "practicalTask": {
          "title": "JSON Parsing & dart:convert Practice",
          "goal": "Experiment with JSON Parsing & dart:convert in Dart.",
          "steps": [
            "Read the lesson overview and trace how JSON Parsing & dart:convert behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import 'dart:convert';\nvoid main() {\n  final obj = jsonDecode('{\"ok\":true}') as Map<String, dynamic>;\n  print(obj['ok']);\n}",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In Dart (JSON Parsing & dart:convert), which practice should you follow to avoid common mistakes?",
            "options": [
              "Catch FormatException on malformed JSON.",
              "Assuming jsonDecode returns a typed class automatically.",
              "Skip testing edge cases and assume defaults handle JSON Parsing & dart:convert",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Catch FormatException on malformed JSON."
          }
        ]
      },
      {
        "title": "14. Isolates for CPU-Heavy Work",
        "summary": "Run heavy parsing/crypto off the UI thread using Isolate.run().",
        "lessons": [
          {
            "title": "Isolates for CPU-Heavy Work",
            "overview": "Run heavy parsing/crypto off the UI thread using Isolate.run().",
            "why": "Isolates for CPU-Heavy Work is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Dart Isolates don't share mutable memory—preventing data races.",
            "steps": [
              "Start with the core goal: Run heavy parsing/crypto off the UI thread using Isolate.run().",
              "Study the standard syntax pattern (`import 'dart:isolate';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`42`).",
              "Avoid common pitfalls (Running 50MB JSON parsing on Flutter's main UI isolate (causes jank!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import 'dart:isolate';",
            "examples": [
              {
                "title": "Isolates for CPU-Heavy Work — Simple Example",
                "lang": "Dart",
                "code": "import 'dart:isolate';\nFuture<void> main() async {\n  final res = await Isolate.run(() => 21 * 2);\n  print(res);\n}",
                "output": "42",
                "lineByLine": [
                  "Line 1 (`import 'dart:isolate';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`Future<void> main() async {`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`final res = await Isolate.run(() => 21 * 2);`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print(res);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Dart step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Dart Isolates don't share mutable memory—preventing data races."
                ]
              }
            ],
            "useCases": [
              "Applying Isolates for CPU-Heavy Work in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Running 50MB JSON parsing on Flutter's main UI isolate (causes jank!). Fix: Use Isolate.run() in Dart 2.19+ for clean one-shot background work."
            ],
            "bestPractices": [
              "Use Isolate.run() in Dart 2.19+ for clean one-shot background work."
            ],
            "recap": "Isolates for CPU-Heavy Work lets you run heavy parsing/crypto off the ui thread using isolate.run() in Dart. Key rule to remember: Use Isolate.run() in Dart 2.19+ for clean one-shot background work.",
            "practice": "Why don't Dart isolates cause mutex deadlocks?",
            "solution": "Each isolate has its own isolated memory heap and communicates via messages."
          }
        ],
        "practicalTask": {
          "title": "Isolates for CPU-Heavy Work Practice",
          "goal": "Experiment with Isolates for CPU-Heavy Work in Dart.",
          "steps": [
            "Read the lesson overview and trace how Isolates for CPU-Heavy Work behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import 'dart:isolate';\nFuture<void> main() async {\n  final res = await Isolate.run(() => 21 * 2);\n  print(res);\n}",
          "expected": "42"
        },
        "quiz": [
          {
            "q": "In Dart (Isolates for CPU-Heavy Work), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Isolate.run() in Dart 2.19+ for clean one-shot background work.",
              "Running 50MB JSON parsing on Flutter's main UI isolate (causes jank!).",
              "Skip testing edge cases and assume defaults handle Isolates for CPU-Heavy Work",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Isolate.run() in Dart 2.19+ for clean one-shot background work."
          }
        ]
      },
      {
        "title": "15. Testing, Linting & Pub Packages",
        "summary": "Write unit tests with package:test and lint cleanly via analysis_options.yaml.",
        "lessons": [
          {
            "title": "Testing, Linting & Pub Packages",
            "overview": "Write unit tests with package:test and lint cleanly via analysis_options.yaml.",
            "why": "Testing, Linting & Pub Packages is an essential building block in Dart. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: dart analyze catches null-safety and lint warnings statically.",
            "steps": [
              "Start with the core goal: Write unit tests with package:test and lint cleanly via analysis_options.yaml.",
              "Study the standard syntax pattern (`// test('adds', () => expect(2 + 3, equals(5)));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Run: dart analyze && dart test`).",
              "Avoid common pitfalls (Ignoring dart analyze warnings before shipping), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// test('adds', () => expect(2 + 3, equals(5)));",
            "examples": [
              {
                "title": "Testing, Linting & Pub Packages — Simple Example",
                "lang": "Dart",
                "code": "// test('adds', () => expect(2 + 3, equals(5)));\nvoid main() => print('Run: dart analyze && dart test');",
                "output": "Run: dart analyze && dart test",
                "lineByLine": [
                  "Line 1 (Comment): test('adds', () => expect(2 + 3, equals(5)));",
                  "Line 2 (`void main() => print('Run: dart analyze && dart test');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: dart analyze catches null-safety and lint warnings statically."
                ]
              }
            ],
            "useCases": [
              "Applying Testing, Linting & Pub Packages in day-to-day Dart development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Ignoring dart analyze warnings before shipping. Fix: Enable package:lints or flutter_lints in pubspec.yaml."
            ],
            "bestPractices": [
              "Enable package:lints or flutter_lints in pubspec.yaml."
            ],
            "recap": "Testing, Linting & Pub Packages lets you write unit tests with package:test and lint cleanly via analysis_options.yaml in Dart. Key rule to remember: Enable package:lints or flutter_lints in pubspec.yaml.",
            "practice": "Command to run static analysis in Dart?",
            "solution": "dart analyze"
          }
        ],
        "practicalTask": {
          "title": "Testing, Linting & Pub Packages Practice",
          "goal": "Experiment with Testing, Linting & Pub Packages in Dart.",
          "steps": [
            "Read the lesson overview and trace how Testing, Linting & Pub Packages behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// test('adds', () => expect(2 + 3, equals(5)));\nvoid main() => print('Run: dart analyze && dart test');",
          "expected": "Run: dart analyze && dart test"
        },
        "quiz": [
          {
            "q": "In Dart (Testing, Linting & Pub Packages), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable package:lints or flutter_lints in pubspec.yaml.",
              "Ignoring dart analyze warnings before shipping.",
              "Skip testing edge cases and assume defaults handle Testing, Linting & Pub Packages",
              "Copy code blindly without checking Dart output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable package:lints or flutter_lints in pubspec.yaml."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Dart CLI Quiz Engine",
        "difficulty": "Beginner",
        "description": "Create a null-safe Dart console quiz engine using classes, named constructors, and lists.",
        "skills": [
          "Dart Classes",
          "Null Safety",
          "Lists"
        ],
        "requirements": [
          "Model Question class with required fields.",
          "Compute final percentage."
        ],
        "setup": "dart run bin/quiz.dart",
        "plan": [
          "Define Question class.",
          "Score answers in a loop.",
          "Print breakdown."
        ],
        "starterCode": "class Question { final String text; final int answer; const Question({required this.text, required this.answer}); }",
        "explanation": "Mastering Dart classes directly translates to writing clean Flutter widgets.",
        "expectedResult": "Reusable quiz core module.",
        "extensions": [
          "Add async file loading via dart:io."
        ]
      }
    ]
  },
  "assembly": {
    "id": "assembly",
    "title": "Assembly Language",
    "category": "Programming Languages",
    "difficulty": "Advanced",
    "intro": "Assembly Language maps 1-to-1 with CPU machine instructions—essential for understanding registers, stack frames, OS bootloaders, and reverse engineering.",
    "prerequisites": [
      "C Programming basics & binary/hex numbers"
    ],
    "outcomes": [
      "Understand CPU registers (RAX, RBX, RSP, RIP) and flags",
      "Trace arithmetic, jumps, and stack calls",
      "Read disassembled functions in security/systems work"
    ],
    "modules": [
      {
        "title": "1. CPU Architecture & Binary/Hex Basics",
        "summary": "Understand bytes, bits, hexadecimal, and little-endian layout.",
        "lessons": [
          {
            "title": "CPU Architecture & Binary/Hex Basics",
            "overview": "Understand bytes, bits, hexadecimal, and little-endian layout.",
            "why": "CPU Architecture & Binary/Hex Basics is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Registers, memory dumps, and machine opcodes all read naturally in hex.",
            "steps": [
              "Start with the core goal: Understand bytes, bits, hexadecimal, and little-endian layout.",
              "Study the standard syntax pattern (`; 0x4D 0x5A = 'MZ', 64-bit word = 8 bytes (QWORD)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`0x1234 stored little-endian as 34 12`).",
              "Avoid common pitfalls (Mixing up decimal 10 with hex 0x10 (which is 16!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "; 0x4D 0x5A = 'MZ', 64-bit word = 8 bytes (QWORD)",
            "examples": [
              {
                "title": "CPU Architecture & Binary/Hex Basics — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "; 0x4D 0x5A = 'MZ', 64-bit word = 8 bytes (QWORD)\n; Little-endian stores least-significant byte at lowest address",
                "output": "0x1234 stored little-endian as 34 12",
                "lineByLine": [
                  "Line 1 (`; 0x4D 0x5A = 'MZ', 64-bit word = 8 bytes (QWORD)`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`; Little-endian stores least-significant byte at lowest address`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Registers, memory dumps, and machine opcodes all read naturally in hex."
                ]
              }
            ],
            "useCases": [
              "Applying CPU Architecture & Binary/Hex Basics in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Mixing up decimal 10 with hex 0x10 (which is 16!). Fix: Prefix hex literals clearly with 0x."
            ],
            "bestPractices": [
              "Prefix hex literals clearly with 0x."
            ],
            "recap": "CPU Architecture & Binary/Hex Basics lets you understand bytes, bits, hexadecimal, and little-endian layout in Assembly Language. Key rule to remember: Prefix hex literals clearly with 0x.",
            "practice": "Convert binary 1111 to hexadecimal.",
            "solution": "0xF (15)"
          }
        ],
        "practicalTask": {
          "title": "CPU Architecture & Binary/Hex Basics Practice",
          "goal": "Experiment with CPU Architecture & Binary/Hex Basics in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how CPU Architecture & Binary/Hex Basics behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "; 0x4D 0x5A = 'MZ', 64-bit word = 8 bytes (QWORD)\n; Little-endian stores least-significant byte at lowest address",
          "expected": "0x1234 stored little-endian as 34 12"
        },
        "quiz": [
          {
            "q": "In Assembly Language (CPU Architecture & Binary/Hex Basics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefix hex literals clearly with 0x.",
              "Mixing up decimal 10 with hex 0x10 (which is 16!).",
              "Skip testing edge cases and assume defaults handle CPU Architecture & Binary/Hex Basics",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefix hex literals clearly with 0x."
          }
        ]
      },
      {
        "title": "2. x86-64 General-Purpose Registers",
        "summary": "Learn RAX, RBX, RCX, RDX, RSI, RDI, RSP, RBP, and R8–R15.",
        "lessons": [
          {
            "title": "x86-64 General-Purpose Registers",
            "overview": "Learn RAX, RBX, RCX, RDX, RSI, RDI, RSP, RBP, and R8–R15.",
            "why": "x86-64 General-Purpose Registers is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Writing to 32-bit EAX automatically zeroes the upper 32 bits of RAX!",
            "steps": [
              "Start with the core goal: Learn RAX, RBX, RCX, RDX, RSI, RDI, RSP, RBP, and R8–R15.",
              "Study the standard syntax pattern (`; 64-bit RAX | 32-bit EAX | 16-bit AX | 8-bit AL`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`rax holds 42`).",
              "Avoid common pitfalls (Writing to AL or AX expecting upper bits of RAX to clear (they stay unchanged!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "; 64-bit RAX | 32-bit EAX | 16-bit AX | 8-bit AL",
            "examples": [
              {
                "title": "x86-64 General-Purpose Registers — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "; 64-bit RAX | 32-bit EAX | 16-bit AX | 8-bit AL\nmov rax, 42",
                "output": "rax holds 42",
                "lineByLine": [
                  "Line 1 (`; 64-bit RAX | 32-bit EAX | 16-bit AX | 8-bit AL`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`mov rax, 42`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Writing to 32-bit EAX automatically zeroes the upper 32 bits of RAX!"
                ]
              }
            ],
            "useCases": [
              "Applying x86-64 General-Purpose Registers in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing to AL or AX expecting upper bits of RAX to clear (they stay unchanged!). Fix: Follow System V / Windows ABI rules for caller- vs callee-saved registers."
            ],
            "bestPractices": [
              "Follow System V / Windows ABI rules for caller- vs callee-saved registers."
            ],
            "recap": "x86-64 General-Purpose Registers lets you learn rax, rbx, rcx, rdx, rsi, rdi, rsp, rbp, and r8–r15 in Assembly Language. Key rule to remember: Follow System V / Windows ABI rules for caller- vs callee-saved registers.",
            "practice": "32-bit lower half of RAX?",
            "solution": "EAX"
          }
        ],
        "practicalTask": {
          "title": "x86-64 General-Purpose Registers Practice",
          "goal": "Experiment with x86-64 General-Purpose Registers in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how x86-64 General-Purpose Registers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "; 64-bit RAX | 32-bit EAX | 16-bit AX | 8-bit AL\nmov rax, 42",
          "expected": "rax holds 42"
        },
        "quiz": [
          {
            "q": "In Assembly Language (x86-64 General-Purpose Registers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Follow System V / Windows ABI rules for caller- vs callee-saved registers.",
              "Writing to AL or AX expecting upper bits of RAX to clear (they stay unchanged!).",
              "Skip testing edge cases and assume defaults handle x86-64 General-Purpose Registers",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Follow System V / Windows ABI rules for caller- vs callee-saved registers."
          }
        ]
      },
      {
        "title": "3. Data Movement (mov, lea, xchg)",
        "summary": "Load immediates, copy registers, and compute addresses with lea.",
        "lessons": [
          {
            "title": "Data Movement (mov, lea, xchg)",
            "overview": "Load immediates, copy registers, and compute addresses with lea.",
            "why": "Data Movement (mov, lea, xchg) is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: LEA (Load Effective Address) computes pointer offsets or fast *3/*5/*9 math without altering CPU flags.",
            "steps": [
              "Start with the core goal: Load immediates, copy registers, and compute addresses with lea.",
              "Study the standard syntax pattern (`mov rax, 10`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`rbx = 30`).",
              "Avoid common pitfalls (Thinking mov [rax], [rbx] is legal (x86 forbids memory-to-memory mov!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "mov rax, 10",
            "examples": [
              {
                "title": "Data Movement (mov, lea, xchg) — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "mov rax, 10\nlea rbx, [rax + rax*2]   ; rbx = 30 without touching flags!",
                "output": "rbx = 30",
                "lineByLine": [
                  "Line 1 (`mov rax, 10`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`lea rbx, [rax + rax*2]   ; rbx = 30 without touching flags!`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: LEA (Load Effective Address) computes pointer offsets or fast *3/*5/*9 math without altering CPU flags."
                ]
              }
            ],
            "useCases": [
              "Applying Data Movement (mov, lea, xchg) in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Thinking mov [rax], [rbx] is legal (x86 forbids memory-to-memory mov!). Fix: Move via a register when copying between two RAM addresses."
            ],
            "bestPractices": [
              "Move via a register when copying between two RAM addresses."
            ],
            "recap": "Data Movement (mov, lea, xchg) lets you load immediates, copy registers, and compute addresses with lea in Assembly Language. Key rule to remember: Move via a register when copying between two RAM addresses.",
            "practice": "Compute rax * 5 into rbx using lea.",
            "solution": "lea rbx, [rax + rax*4]"
          }
        ],
        "practicalTask": {
          "title": "Data Movement (mov, lea, xchg) Practice",
          "goal": "Experiment with Data Movement (mov, lea, xchg) in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how Data Movement (mov, lea, xchg) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "mov rax, 10\nlea rbx, [rax + rax*2]   ; rbx = 30 without touching flags!",
          "expected": "rbx = 30"
        },
        "quiz": [
          {
            "q": "In Assembly Language (Data Movement (mov, lea, xchg)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Move via a register when copying between two RAM addresses.",
              "Thinking mov [rax], [rbx] is legal (x86 forbids memory-to-memory mov!).",
              "Skip testing edge cases and assume defaults handle Data Movement (mov, lea, xchg)",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Move via a register when copying between two RAM addresses."
          }
        ]
      },
      {
        "title": "4. Arithmetic & Bitwise Instructions",
        "summary": "Perform add, sub, inc, dec, imul, and, or, xor, shl, shr.",
        "lessons": [
          {
            "title": "Arithmetic & Bitwise Instructions",
            "overview": "Perform add, sub, inc, dec, imul, and, or, xor, shl, shr.",
            "why": "Arithmetic & Bitwise Instructions is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: xor rax, rax clears a register smaller and faster than mov rax, 0.",
            "steps": [
              "Start with the core goal: Perform add, sub, inc, dec, imul, and, or, xor, shl, shr.",
              "Study the standard syntax pattern (`xor rax, rax    ; fastest zeroing idiom (2 bytes)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`rax = 14`).",
              "Avoid common pitfalls (Forgetting shl/shr shifts bits (multiplying/dividing by powers of 2)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "xor rax, rax    ; fastest zeroing idiom (2 bytes)",
            "examples": [
              {
                "title": "Arithmetic & Bitwise Instructions — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "xor rax, rax    ; fastest zeroing idiom (2 bytes)\nadd rax, 7\nshl rax, 1      ; rax = 14",
                "output": "rax = 14",
                "lineByLine": [
                  "Line 1 (`xor rax, rax    ; fastest zeroing idiom (2 bytes)`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`add rax, 7`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`shl rax, 1      ; rax = 14`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: xor rax, rax clears a register smaller and faster than mov rax, 0."
                ]
              }
            ],
            "useCases": [
              "Applying Arithmetic & Bitwise Instructions in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting shl/shr shifts bits (multiplying/dividing by powers of 2). Fix: Use sar (arithmetic shift right) for signed division by 2^k, shr for unsigned."
            ],
            "bestPractices": [
              "Use sar (arithmetic shift right) for signed division by 2^k, shr for unsigned."
            ],
            "recap": "Arithmetic & Bitwise Instructions lets you perform add, sub, inc, dec, imul, and, or, xor, shl, shr in Assembly Language. Key rule to remember: Use sar (arithmetic shift right) for signed division by 2^k, shr for unsigned.",
            "practice": "Fastest idiomatic instruction to set RDX = 0?",
            "solution": "xor rdx, rdx"
          }
        ],
        "practicalTask": {
          "title": "Arithmetic & Bitwise Instructions Practice",
          "goal": "Experiment with Arithmetic & Bitwise Instructions in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how Arithmetic & Bitwise Instructions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "xor rax, rax    ; fastest zeroing idiom (2 bytes)\nadd rax, 7\nshl rax, 1      ; rax = 14",
          "expected": "rax = 14"
        },
        "quiz": [
          {
            "q": "In Assembly Language (Arithmetic & Bitwise Instructions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use sar (arithmetic shift right) for signed division by 2^k, shr for unsigned.",
              "Forgetting shl/shr shifts bits (multiplying/dividing by powers of 2).",
              "Skip testing edge cases and assume defaults handle Arithmetic & Bitwise Instructions",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use sar (arithmetic shift right) for signed division by 2^k, shr for unsigned."
          }
        ]
      },
      {
        "title": "5. Memory Addressing Modes",
        "summary": "Access structs and arrays via [base + index*scale + disp].",
        "lessons": [
          {
            "title": "Memory Addressing Modes",
            "overview": "Access structs and arrays via [base + index*scale + disp].",
            "why": "Memory Addressing Modes is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Scale can be 1, 2, 4, or 8 bytes—matching char/short/int/long.",
            "steps": [
              "Start with the core goal: Access structs and arrays via [base + index*scale + disp].",
              "Study the standard syntax pattern (`; Access int32 array element arr[rcx] where rbx = &arr:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Loads 32-bit element at index rcx`).",
              "Avoid common pitfalls (Using scale 3 or 5 (hardware only supports 1, 2, 4, 8)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "; Access int32 array element arr[rcx] where rbx = &arr:",
            "examples": [
              {
                "title": "Memory Addressing Modes — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "; Access int32 array element arr[rcx] where rbx = &arr:\nmov eax, [rbx + rcx*4]",
                "output": "Loads 32-bit element at index rcx",
                "lineByLine": [
                  "Line 1 (`; Access int32 array element arr[rcx] where rbx = &arr:`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`mov eax, [rbx + rcx*4]`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Scale can be 1, 2, 4, or 8 bytes—matching char/short/int/long."
                ]
              }
            ],
            "useCases": [
              "Applying Memory Addressing Modes in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using scale 3 or 5 (hardware only supports 1, 2, 4, 8). Fix: Specify size explicitly (byte/word/dword/qword) when ambiguous."
            ],
            "bestPractices": [
              "Specify size explicitly (byte/word/dword/qword) when ambiguous."
            ],
            "recap": "Memory Addressing Modes lets you access structs and arrays via [base + index*scale + disp] in Assembly Language. Key rule to remember: Specify size explicitly (byte/word/dword/qword) when ambiguous.",
            "practice": "Scale factor for an array of 64-bit pointers?",
            "solution": "8"
          }
        ],
        "practicalTask": {
          "title": "Memory Addressing Modes Practice",
          "goal": "Experiment with Memory Addressing Modes in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how Memory Addressing Modes behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "; Access int32 array element arr[rcx] where rbx = &arr:\nmov eax, [rbx + rcx*4]",
          "expected": "Loads 32-bit element at index rcx"
        },
        "quiz": [
          {
            "q": "In Assembly Language (Memory Addressing Modes), which practice should you follow to avoid common mistakes?",
            "options": [
              "Specify size explicitly (byte/word/dword/qword) when ambiguous.",
              "Using scale 3 or 5 (hardware only supports 1, 2, 4, 8).",
              "Skip testing edge cases and assume defaults handle Memory Addressing Modes",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Specify size explicitly (byte/word/dword/qword) when ambiguous."
          }
        ]
      },
      {
        "title": "6. CPU Flags (ZF, SF, CF, OF) & cmp/test",
        "summary": "Understand how comparisons set status flags for branching.",
        "lessons": [
          {
            "title": "CPU Flags (ZF, SF, CF, OF) & cmp/test",
            "overview": "Understand how comparisons set status flags for branching.",
            "why": "CPU Flags (ZF, SF, CF, OF) & cmp/test is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: cmp and test update RFLAGS without overwriting registers.",
            "steps": [
              "Start with the core goal: Understand how comparisons set status flags for branching.",
              "Study the standard syntax pattern (`cmp rax, rbx    ; sets flags as if computing rax - rbx`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Zero Flag (ZF) = 1 when operands are equal or rcx is 0`).",
              "Avoid common pitfalls (Using cmp rcx, 0 instead of shorter test rcx, rcx), then try the Practice Exercise below before moving on."
            ],
            "syntax": "cmp rax, rbx    ; sets flags as if computing rax - rbx",
            "examples": [
              {
                "title": "CPU Flags (ZF, SF, CF, OF) & cmp/test — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "cmp rax, rbx    ; sets flags as if computing rax - rbx\ntest rcx, rcx   ; sets ZF=1 if rcx == 0",
                "output": "Zero Flag (ZF) = 1 when operands are equal or rcx is 0",
                "lineByLine": [
                  "Line 1 (`cmp rax, rbx    ; sets flags as if computing rax - rbx`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`test rcx, rcx   ; sets ZF=1 if rcx == 0`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: cmp and test update RFLAGS without overwriting registers."
                ]
              }
            ],
            "useCases": [
              "Applying CPU Flags (ZF, SF, CF, OF) & cmp/test in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using cmp rcx, 0 instead of shorter test rcx, rcx."
            ],
            "bestPractices": [
              "Use unsigned jumps (ja/jb) for unsigned data, signed jumps (jg/jl) for signed data!"
            ],
            "recap": "CPU Flags (ZF, SF, CF, OF) & cmp/test lets you understand how comparisons set status flags for branching in Assembly Language. Key rule to remember: Use unsigned jumps (ja/jb) for unsigned data, signed jumps (jg/jl) for signed data!",
            "practice": "Jump instruction if equal (ZF=1)?",
            "solution": "je / jz"
          }
        ],
        "practicalTask": {
          "title": "CPU Flags (ZF, SF, CF, OF) & cmp/test Practice",
          "goal": "Experiment with CPU Flags (ZF, SF, CF, OF) & cmp/test in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how CPU Flags (ZF, SF, CF, OF) & cmp/test behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "cmp rax, rbx    ; sets flags as if computing rax - rbx\ntest rcx, rcx   ; sets ZF=1 if rcx == 0",
          "expected": "Zero Flag (ZF) = 1 when operands are equal or rcx is 0"
        },
        "quiz": [
          {
            "q": "In Assembly Language (CPU Flags (ZF, SF, CF, OF) & cmp/test), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use unsigned jumps (ja/jb) for unsigned data, signed jumps (jg/jl) for signed data!",
              "Using cmp rcx, 0 instead of shorter test rcx, rcx.",
              "Skip testing edge cases and assume defaults handle CPU Flags (ZF, SF, CF, OF) & cmp/test",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use unsigned jumps (ja/jb) for unsigned data, signed jumps (jg/jl) for signed data!"
          }
        ]
      },
      {
        "title": "7. Conditional Jumps & Loops",
        "summary": "Implement if/else and countdown loops with cmp + jcc.",
        "lessons": [
          {
            "title": "Conditional Jumps & Loops",
            "overview": "Implement if/else and countdown loops with cmp + jcc.",
            "why": "Conditional Jumps & Loops is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: dec rcx + jnz is faster on modern CPUs than the legacy 'loop' opcode.",
            "steps": [
              "Start with the core goal: Implement if/else and countdown loops with cmp + jcc.",
              "Study the standard syntax pattern (`mov rcx, 5`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Loops 5 times until rcx hits 0`).",
              "Avoid common pitfalls (Writing backwards jumps with wrong signed/unsigned conditions), then try the Practice Exercise below before moving on."
            ],
            "syntax": "mov rcx, 5",
            "examples": [
              {
                "title": "Conditional Jumps & Loops — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "mov rcx, 5\nloop_top:\n  dec rcx\n  jnz loop_top",
                "output": "Loops 5 times until rcx hits 0",
                "lineByLine": [
                  "Line 1 (`mov rcx, 5`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`loop_top:`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`dec rcx`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`jnz loop_top`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: dec rcx + jnz is faster on modern CPUs than the legacy 'loop' opcode."
                ]
              }
            ],
            "useCases": [
              "Applying Conditional Jumps & Loops in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing backwards jumps with wrong signed/unsigned conditions. Fix: Align hot loop targets cleanly."
            ],
            "bestPractices": [
              "Align hot loop targets cleanly."
            ],
            "recap": "Conditional Jumps & Loops lets you implement if/else and countdown loops with cmp + jcc in Assembly Language. Key rule to remember: Align hot loop targets cleanly.",
            "practice": "Jump when signed greater than?",
            "solution": "jg"
          }
        ],
        "practicalTask": {
          "title": "Conditional Jumps & Loops Practice",
          "goal": "Experiment with Conditional Jumps & Loops in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how Conditional Jumps & Loops behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "mov rcx, 5\nloop_top:\n  dec rcx\n  jnz loop_top",
          "expected": "Loops 5 times until rcx hits 0"
        },
        "quiz": [
          {
            "q": "In Assembly Language (Conditional Jumps & Loops), which practice should you follow to avoid common mistakes?",
            "options": [
              "Align hot loop targets cleanly.",
              "Writing backwards jumps with wrong signed/unsigned conditions.",
              "Skip testing edge cases and assume defaults handle Conditional Jumps & Loops",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Align hot loop targets cleanly."
          }
        ]
      },
      {
        "title": "8. The Stack (push, pop, RSP)",
        "summary": "Understand LIFO stack growth toward lower memory addresses.",
        "lessons": [
          {
            "title": "The Stack (push, pop, RSP)",
            "overview": "Understand LIFO stack growth toward lower memory addresses.",
            "why": "The Stack (push, pop, RSP) is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: On x86-64 the stack grows downward (decreasing RSP addresses).",
            "steps": [
              "Start with the core goal: Understand LIFO stack growth toward lower memory addresses.",
              "Study the standard syntax pattern (`push rax    ; rsp -= 8, [rsp] = rax`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Transfers top-of-stack into rbx`).",
              "Avoid common pitfalls (Mismatching push/pop counts before ret (corrupts return address!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "push rax    ; rsp -= 8, [rsp] = rax",
            "examples": [
              {
                "title": "The Stack (push, pop, RSP) — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "push rax    ; rsp -= 8, [rsp] = rax\npop rbx     ; rbx = [rsp], rsp += 8",
                "output": "Transfers top-of-stack into rbx",
                "lineByLine": [
                  "Line 1 (`push rax    ; rsp -= 8, [rsp] = rax`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`pop rbx     ; rbx = [rsp], rsp += 8`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: On x86-64 the stack grows downward (decreasing RSP addresses)."
                ]
              }
            ],
            "useCases": [
              "Applying The Stack (push, pop, RSP) in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Mismatching push/pop counts before ret (corrupts return address!). Fix: Maintain 16-byte RSP stack alignment before every call instruction."
            ],
            "bestPractices": [
              "Maintain 16-byte RSP stack alignment before every call instruction."
            ],
            "recap": "The Stack (push, pop, RSP) lets you understand lifo stack growth toward lower memory addresses in Assembly Language. Key rule to remember: Maintain 16-byte RSP stack alignment before every call instruction.",
            "practice": "Does push increase or decrease RSP?",
            "solution": "Decreases RSP by 8 bytes."
          }
        ],
        "practicalTask": {
          "title": "The Stack (push, pop, RSP) Practice",
          "goal": "Experiment with The Stack (push, pop, RSP) in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how The Stack (push, pop, RSP) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "push rax    ; rsp -= 8, [rsp] = rax\npop rbx     ; rbx = [rsp], rsp += 8",
          "expected": "Transfers top-of-stack into rbx"
        },
        "quiz": [
          {
            "q": "In Assembly Language (The Stack (push, pop, RSP)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Maintain 16-byte RSP stack alignment before every call instruction.",
              "Mismatching push/pop counts before ret (corrupts return address!).",
              "Skip testing edge cases and assume defaults handle The Stack (push, pop, RSP)",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Maintain 16-byte RSP stack alignment before every call instruction."
          }
        ]
      },
      {
        "title": "9. Procedures, call & ret",
        "summary": "Call functions and return cleanly using stack frames.",
        "lessons": [
          {
            "title": "Procedures, call & ret",
            "overview": "Call functions and return cleanly using stack frames.",
            "why": "Procedures, call & ret is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 'call' pushes RIP (return address) and jumps; 'ret' pops RIP back.",
            "steps": [
              "Start with the core goal: Call functions and return cleanly using stack frames.",
              "Study the standard syntax pattern (`add_two:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Returns rdi + rsi in rax`).",
              "Avoid common pitfalls (Clobbering callee-saved registers (rbx, rbp, r12-r15) without saving/restoring them), then try the Practice Exercise below before moving on."
            ],
            "syntax": "add_two:",
            "examples": [
              {
                "title": "Procedures, call & ret — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "add_two:\n  lea rax, [rdi + rsi]\n  ret",
                "output": "Returns rdi + rsi in rax",
                "lineByLine": [
                  "Line 1 (`add_two:`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`lea rax, [rdi + rsi]`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`ret`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 'call' pushes RIP (return address) and jumps; 'ret' pops RIP back."
                ]
              }
            ],
            "useCases": [
              "Applying Procedures, call & ret in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Clobbering callee-saved registers (rbx, rbp, r12-r15) without saving/restoring them. Fix: Push used callee-saved registers at function entry and pop before ret."
            ],
            "bestPractices": [
              "Push used callee-saved registers at function entry and pop before ret."
            ],
            "recap": "Procedures, call & ret lets you call functions and return cleanly using stack frames in Assembly Language. Key rule to remember: Push used callee-saved registers at function entry and pop before ret.",
            "practice": "Which instruction pops the return address back into RIP?",
            "solution": "ret"
          }
        ],
        "practicalTask": {
          "title": "Procedures, call & ret Practice",
          "goal": "Experiment with Procedures, call & ret in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how Procedures, call & ret behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "add_two:\n  lea rax, [rdi + rsi]\n  ret",
          "expected": "Returns rdi + rsi in rax"
        },
        "quiz": [
          {
            "q": "In Assembly Language (Procedures, call & ret), which practice should you follow to avoid common mistakes?",
            "options": [
              "Push used callee-saved registers at function entry and pop before ret.",
              "Clobbering callee-saved registers (rbx, rbp, r12-r15) without saving/restoring them.",
              "Skip testing edge cases and assume defaults handle Procedures, call & ret",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Push used callee-saved registers at function entry and pop before ret."
          }
        ]
      },
      {
        "title": "10. Calling Conventions (System V vs Win64)",
        "summary": "Pass function arguments in the right registers per OS.",
        "lessons": [
          {
            "title": "Calling Conventions (System V vs Win64)",
            "overview": "Pass function arguments in the right registers per OS.",
            "why": "Calling Conventions (System V vs Win64) is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Mixing Linux and Windows register conventions breaks external C library calls.",
            "steps": [
              "Start with the core goal: Pass function arguments in the right registers per OS.",
              "Study the standard syntax pattern (`; Linux/macOS System V: rdi, rsi, rdx, rcx, r8, r9`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Matches C/OS ABI expectations`).",
              "Avoid common pitfalls (Forgetting Windows x64 requires 32 bytes of shadow space on stack before call), then try the Practice Exercise below before moving on."
            ],
            "syntax": "; Linux/macOS System V: rdi, rsi, rdx, rcx, r8, r9",
            "examples": [
              {
                "title": "Calling Conventions (System V vs Win64) — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "; Linux/macOS System V: rdi, rsi, rdx, rcx, r8, r9\n; Windows x64:         rcx, rdx, r8, r9 (+ 32B shadow space)",
                "output": "Matches C/OS ABI expectations",
                "lineByLine": [
                  "Line 1 (`; Linux/macOS System V: rdi, rsi, rdx, rcx, r8, r9`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`; Windows x64:         rcx, rdx, r8, r9 (+ 32B shadow space)`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Mixing Linux and Windows register conventions breaks external C library calls."
                ]
              }
            ],
            "useCases": [
              "Applying Calling Conventions (System V vs Win64) in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Forgetting Windows x64 requires 32 bytes of shadow space on stack before call. Fix: Verify your target OS ABI before writing external calls."
            ],
            "bestPractices": [
              "Verify your target OS ABI before writing external calls."
            ],
            "recap": "Calling Conventions (System V vs Win64) lets you pass function arguments in the right registers per os in Assembly Language. Key rule to remember: Verify your target OS ABI before writing external calls.",
            "practice": "First 2 integer argument registers on Linux x86-64?",
            "solution": "RDI and RSI"
          }
        ],
        "practicalTask": {
          "title": "Calling Conventions (System V vs Win64) Practice",
          "goal": "Experiment with Calling Conventions (System V vs Win64) in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how Calling Conventions (System V vs Win64) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "; Linux/macOS System V: rdi, rsi, rdx, rcx, r8, r9\n; Windows x64:         rcx, rdx, r8, r9 (+ 32B shadow space)",
          "expected": "Matches C/OS ABI expectations"
        },
        "quiz": [
          {
            "q": "In Assembly Language (Calling Conventions (System V vs Win64)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Verify your target OS ABI before writing external calls.",
              "Forgetting Windows x64 requires 32 bytes of shadow space on stack before call.",
              "Skip testing edge cases and assume defaults handle Calling Conventions (System V vs Win64)",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Verify your target OS ABI before writing external calls."
          }
        ]
      },
      {
        "title": "11. Linux Syscalls (sys_write & sys_exit)",
        "summary": "Invoke OS kernel services directly via syscall.",
        "lessons": [
          {
            "title": "x86-64 Registers, MOV, ADD & Syscalls",
            "overview": "CPUs compute inside tiny ultra-fast registers rather than directly in RAM; instructions like mov, add, cmp, and jmp drive every program.",
            "why": "Understanding assembly demystifies recursion stack overflows, compiler optimizations, and malware analysis.",
            "steps": [
              "Load values into registers with mov.",
              "Compute arithmetic with add/sub.",
              "Compare with cmp and branch with je/jne/jl."
            ],
            "syntax": "mov rax, 5\nadd rax, 3    ; rax = 8",
            "examples": [
              {
                "title": "x86-64 Linux Exit Syscall (NASM)",
                "lang": "x86-64 Assembly",
                "code": "section .text\nglobal _start\n\n_start:\n    mov rax, 60     ; syscall number for sys_exit\n    mov rdi, 42     ; exit status code 42\n    syscall         ; invoke Linux kernel",
                "output": "Process exits cleanly with status code 42 (echo $? -> 42).",
                "lineByLine": [
                  "rax holds the syscall ID (60 = exit).",
                  "rdi holds the first argument per the System V AMD64 ABI."
                ]
              }
            ],
            "useCases": [
              "Reverse engineering & vulnerability research",
              "Bootloaders & firmware startup",
              "Performance-critical SIMD kernels"
            ],
            "commonErrors": [
              "Forgetting to restore callee-saved registers or misaligning the 16-byte stack before call. Fix: Inspect compiler output with gcc -S -O2 file.c to learn real x86-64 idioms."
            ],
            "bestPractices": [
              "Inspect compiler output with gcc -S -O2 file.c to learn real x86-64 idioms."
            ],
            "recap": "Assembly reveals how registers, stack frames, and kernel syscalls execute underneath C and Python.",
            "practice": "What register holds the return value of a function on x86-64 System V ABI?",
            "solution": "RAX (64-bit) / EAX (32-bit)."
          }
        ],
        "practicalTask": {
          "title": "Linux Syscalls (sys_write & sys_exit) Mini-Task",
          "goal": "Practice Linux Syscalls (sys_write & sys_exit) in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how x86-64 Registers, MOV, ADD & Syscalls behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "section .text\nglobal _start\n\n_start:\n    mov rax, 60     ; syscall number for sys_exit\n    mov rdi, 42     ; exit status code 42\n    syscall         ; invoke Linux kernel",
          "expected": "Process exits cleanly with status code 42 (echo $? -> 42)."
        },
        "quiz": [
          {
            "q": "In Assembly Language (Linux Syscalls (sys_write & sys_exit)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Inspect compiler output with gcc -S -O2 file.c to learn real x86-64 idioms.",
              "Forgetting to restore callee-saved registers or misaligning the 16-byte stack before call.",
              "Skip testing edge cases and assume defaults handle Linux Syscalls (sys_write & sys_exit)",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Inspect compiler output with gcc -S -O2 file.c to learn real x86-64 idioms."
          }
        ]
      },
      {
        "title": "12. Strings & Byte Scanning (rep movsb / scasb)",
        "summary": "Understand how memcpy/strlen work at instruction level.",
        "lessons": [
          {
            "title": "Strings & Byte Scanning (rep movsb / scasb)",
            "overview": "Understand how memcpy/strlen work at instruction level.",
            "why": "Strings & Byte Scanning (rep movsb / scasb) is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: DF=0 scans forward; DF=1 scans backward.",
            "steps": [
              "Start with the core goal: Understand how memcpy/strlen work at instruction level.",
              "Study the standard syntax pattern (`cld              ; clear direction flag (forward)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Copies byte blocks efficiently in hardware`).",
              "Avoid common pitfalls (Leaving DF=1 set (ABI requires DF=0 before returning to C code!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "cld              ; clear direction flag (forward)",
            "examples": [
              {
                "title": "Strings & Byte Scanning (rep movsb / scasb) — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "cld              ; clear direction flag (forward)\n; rep movsb copies rcx bytes from [rsi] -> [rdi]",
                "output": "Copies byte blocks efficiently in hardware",
                "lineByLine": [
                  "Line 1 (`cld              ; clear direction flag (forward)`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`; rep movsb copies rcx bytes from [rsi] -> [rdi]`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: DF=0 scans forward; DF=1 scans backward."
                ]
              }
            ],
            "useCases": [
              "Applying Strings & Byte Scanning (rep movsb / scasb) in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Leaving DF=1 set (ABI requires DF=0 before returning to C code!). Fix: Call cld before string instructions."
            ],
            "bestPractices": [
              "Call cld before string instructions."
            ],
            "recap": "Strings & Byte Scanning (rep movsb / scasb) lets you understand how memcpy/strlen work at instruction level in Assembly Language. Key rule to remember: Call cld before string instructions.",
            "practice": "Which registers hold source and destination for movsb?",
            "solution": "RSI (source) and RDI (destination)"
          }
        ],
        "practicalTask": {
          "title": "Strings & Byte Scanning (rep movsb / scasb) Practice",
          "goal": "Experiment with Strings & Byte Scanning (rep movsb / scasb) in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how Strings & Byte Scanning (rep movsb / scasb) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "cld              ; clear direction flag (forward)\n; rep movsb copies rcx bytes from [rsi] -> [rdi]",
          "expected": "Copies byte blocks efficiently in hardware"
        },
        "quiz": [
          {
            "q": "In Assembly Language (Strings & Byte Scanning (rep movsb / scasb)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Call cld before string instructions.",
              "Leaving DF=1 set (ABI requires DF=0 before returning to C code!).",
              "Skip testing edge cases and assume defaults handle Strings & Byte Scanning (rep movsb / scasb)",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Call cld before string instructions."
          }
        ]
      },
      {
        "title": "13. SIMD Vector Basics (SSE / AVX)",
        "summary": "Process 4 or 8 numbers simultaneously in XMM/YMM registers.",
        "lessons": [
          {
            "title": "SIMD Vector Basics (SSE / AVX)",
            "overview": "Process 4 or 8 numbers simultaneously in XMM/YMM registers.",
            "why": "SIMD Vector Basics (SSE / AVX) is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Compilers auto-vectorize tight C/Rust/Fortran loops into SSE/AVX.",
            "steps": [
              "Start with the core goal: Process 4 or 8 numbers simultaneously in XMM/YMM registers.",
              "Study the standard syntax pattern (`; addps xmm0, xmm1  -> adds four 32-bit floats in 1 instruction!`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`4x throughput on parallel float arrays`).",
              "Avoid common pitfalls (Unaligned 16/32-byte memory loads on strict aligned instructions (use movups vs movaps)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "; addps xmm0, xmm1  -> adds four 32-bit floats in 1 instruction!",
            "examples": [
              {
                "title": "SIMD Vector Basics (SSE / AVX) — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "; addps xmm0, xmm1  -> adds four 32-bit floats in 1 instruction!",
                "output": "4x throughput on parallel float arrays",
                "lineByLine": [
                  "Line 1 (`; addps xmm0, xmm1  -> adds four 32-bit floats in 1 instruction!`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Compilers auto-vectorize tight C/Rust/Fortran loops into SSE/AVX."
                ]
              }
            ],
            "useCases": [
              "Applying SIMD Vector Basics (SSE / AVX) in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Unaligned 16/32-byte memory loads on strict aligned instructions (use movups vs movaps)."
            ],
            "bestPractices": [
              "Use vectorization reports (-fopt-info-vec) to verify compiler SIMD."
            ],
            "recap": "SIMD Vector Basics (SSE / AVX) lets you process 4 or 8 numbers simultaneously in xmm/ymm registers in Assembly Language. Key rule to remember: Use vectorization reports (-fopt-info-vec) to verify compiler SIMD.",
            "practice": "Width of an XMM register in bits?",
            "solution": "128 bits"
          }
        ],
        "practicalTask": {
          "title": "SIMD Vector Basics (SSE / AVX) Practice",
          "goal": "Experiment with SIMD Vector Basics (SSE / AVX) in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how SIMD Vector Basics (SSE / AVX) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "; addps xmm0, xmm1  -> adds four 32-bit floats in 1 instruction!",
          "expected": "4x throughput on parallel float arrays"
        },
        "quiz": [
          {
            "q": "In Assembly Language (SIMD Vector Basics (SSE / AVX)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use vectorization reports (-fopt-info-vec) to verify compiler SIMD.",
              "Unaligned 16/32-byte memory loads on strict aligned instructions (use movups vs movaps).",
              "Skip testing edge cases and assume defaults handle SIMD Vector Basics (SSE / AVX)",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use vectorization reports (-fopt-info-vec) to verify compiler SIMD."
          }
        ]
      },
      {
        "title": "14. Reading Compiler Disassembly (gcc -S / objdump)",
        "summary": "Inspect how C loops and branches compile down to real assembly.",
        "lessons": [
          {
            "title": "Reading Compiler Disassembly (gcc -S / objdump)",
            "overview": "Inspect how C loops and branches compile down to real assembly.",
            "why": "Reading Compiler Disassembly (gcc -S / objdump) is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Comparing -O0 vs -O2 disassembly teaches compiler optimization deeply.",
            "steps": [
              "Start with the core goal: Inspect how C loops and branches compile down to real assembly.",
              "Study the standard syntax pattern (`; gcc -O2 -S main.c  |  objdump -d -M intel a.out`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays Intel-syntax instructions generated by GCC/Clang`).",
              "Avoid common pitfalls (Reading AT&T syntax backward without -M intel when preferring dest, src order), then try the Practice Exercise below before moving on."
            ],
            "syntax": "; gcc -O2 -S main.c  |  objdump -d -M intel a.out",
            "examples": [
              {
                "title": "Reading Compiler Disassembly (gcc -S / objdump) — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "; gcc -O2 -S main.c  |  objdump -d -M intel a.out",
                "output": "Displays Intel-syntax instructions generated by GCC/Clang",
                "lineByLine": [
                  "Line 1 (`; gcc -O2 -S main.c  |  objdump -d -M intel a.out`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Comparing -O0 vs -O2 disassembly teaches compiler optimization deeply."
                ]
              }
            ],
            "useCases": [
              "Applying Reading Compiler Disassembly (gcc -S / objdump) in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Reading AT&T syntax backward without -M intel when preferring dest, src order. Fix: Use Compiler Explorer (godbolt.org) to see C/Rust -> Assembly live."
            ],
            "bestPractices": [
              "Use Compiler Explorer (godbolt.org) to see C/Rust -> Assembly live."
            ],
            "recap": "Reading Compiler Disassembly (gcc -S / objdump) lets you inspect how c loops and branches compile down to real assembly in Assembly Language. Key rule to remember: Use Compiler Explorer (godbolt.org) to see C/Rust -> Assembly live.",
            "practice": "objdump flag switching disassembly to Intel syntax?",
            "solution": "-M intel"
          }
        ],
        "practicalTask": {
          "title": "Reading Compiler Disassembly (gcc -S / objdump) Practice",
          "goal": "Experiment with Reading Compiler Disassembly (gcc -S / objdump) in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how Reading Compiler Disassembly (gcc -S / objdump) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "; gcc -O2 -S main.c  |  objdump -d -M intel a.out",
          "expected": "Displays Intel-syntax instructions generated by GCC/Clang"
        },
        "quiz": [
          {
            "q": "In Assembly Language (Reading Compiler Disassembly (gcc -S / objdump)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Compiler Explorer (godbolt.org) to see C/Rust -> Assembly live.",
              "Reading AT&T syntax backward without -M intel when preferring dest, src order.",
              "Skip testing edge cases and assume defaults handle Reading Compiler Disassembly (gcc -S / objdump)",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Compiler Explorer (godbolt.org) to see C/Rust -> Assembly live."
          }
        ]
      },
      {
        "title": "15. Debugging Assembly with GDB",
        "summary": "Single-step instructions (si), inspect registers, and read stack frames.",
        "lessons": [
          {
            "title": "Debugging Assembly with GDB",
            "overview": "Single-step instructions (si), inspect registers, and read stack frames.",
            "why": "Debugging Assembly with GDB is an essential building block in Assembly Language. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: x/8gx $rsp dumps 8 64-bit hex stack words clearly.",
            "steps": [
              "Start with the core goal: Single-step instructions (si), inspect registers, and read stack frames.",
              "Study the standard syntax pattern (`; gdb ./app -> break _start -> run -> info registers -> si`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Inspects live RAX, RSP, RIP and flags after each instruction`).",
              "Avoid common pitfalls (Using 's' (step line) instead of 'si' (step 1 machine instruction)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "; gdb ./app -> break _start -> run -> info registers -> si",
            "examples": [
              {
                "title": "Debugging Assembly with GDB — Simple Example",
                "lang": "x86-64 Assembly",
                "code": "; gdb ./app -> break _start -> run -> info registers -> si",
                "output": "Inspects live RAX, RSP, RIP and flags after each instruction",
                "lineByLine": [
                  "Line 1 (`; gdb ./app -> break _start -> run -> info registers -> si`): Executes a core x86-64 Assembly step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: x/8gx $rsp dumps 8 64-bit hex stack words clearly."
                ]
              }
            ],
            "useCases": [
              "Applying Debugging Assembly with GDB in day-to-day Assembly Language development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using 's' (step line) instead of 'si' (step 1 machine instruction)."
            ],
            "bestPractices": [
              "Enable layout asm; layout regs inside GDB TUI for live view."
            ],
            "recap": "Debugging Assembly with GDB lets you single-step instructions (si), inspect registers, and read stack frames in Assembly Language. Key rule to remember: Enable layout asm; layout regs inside GDB TUI for live view.",
            "practice": "GDB command to step exactly one assembly instruction?",
            "solution": "si (stepi)"
          }
        ],
        "practicalTask": {
          "title": "Debugging Assembly with GDB Practice",
          "goal": "Experiment with Debugging Assembly with GDB in x86-64 Assembly.",
          "steps": [
            "Read the lesson overview and trace how Debugging Assembly with GDB behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "; gdb ./app -> break _start -> run -> info registers -> si",
          "expected": "Inspects live RAX, RSP, RIP and flags after each instruction"
        },
        "quiz": [
          {
            "q": "In Assembly Language (Debugging Assembly with GDB), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable layout asm; layout regs inside GDB TUI for live view.",
              "Using 's' (step line) instead of 'si' (step 1 machine instruction).",
              "Skip testing edge cases and assume defaults handle Debugging Assembly with GDB",
              "Copy code blindly without checking Assembly Language output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable layout asm; layout regs inside GDB TUI for live view."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "x86-64 Hello & Exit Binary (NASM)",
        "difficulty": "Advanced",
        "description": "Assemble and link a pure x86-64 Linux program printing a message via sys_write and exiting cleanly via sys_exit.",
        "skills": [
          "NASM",
          "Linux Syscalls",
          "Registers"
        ],
        "requirements": [
          "Use sys_write (rax=1) and sys_exit (rax=60).",
          "Assemble with nasm -f elf64 and ld."
        ],
        "setup": "Linux/WSL with nasm and binutils ld.",
        "plan": [
          "Define msg db in .data.",
          "Invoke sys_write to stdout (rdi=1).",
          "Invoke sys_exit (rdi=0)."
        ],
        "starterCode": "mov rax, 1\nmov rdi, 1\nmov rsi, msg\nmov rdx, len\nsyscall",
        "explanation": "Direct syscalls require zero C runtime overhead, producing tiny executables.",
        "expectedResult": "Prints message to terminal with exit code 0.",
        "extensions": [
          "Write a loop printing digits 0–9."
        ]
      }
    ]
  },
  "perl": {
    "id": "perl",
    "title": "Perl",
    "category": "Programming Languages",
    "difficulty": "Intermediate",
    "intro": "Perl is a classic text-processing and system-administration scripting language famed for first-class regular expressions and one-line log parsing.",
    "prerequisites": [
      "Basic command-line or scripting familiarity"
    ],
    "outcomes": [
      "Use scalars ($), arrays (@), and hashes (%)",
      "Match and transform text with built-in regex operators (=~)",
      "Write safe scripts with use strict; use warnings;"
    ],
    "modules": [
      {
        "title": "1. Perl Setup, strict & warnings",
        "summary": "Write clean, bug-resistant Perl scripts from line 1.",
        "lessons": [
          {
            "title": "Perl Setup, strict & warnings",
            "overview": "Write clean, bug-resistant Perl scripts from line 1.",
            "why": "Perl Setup, strict & warnings is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: strict + warnings catch variable typos and uninitialized values immediately.",
            "steps": [
              "Start with the core goal: Write clean, bug-resistant Perl scripts from line 1.",
              "Study the standard syntax pattern (`use strict;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Perl!`).",
              "Avoid common pitfalls (Writing scripts without 'use strict; use warnings;'), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict;",
            "examples": [
              {
                "title": "Perl Setup, strict & warnings — Simple Example",
                "lang": "Perl",
                "code": "use strict;\nuse warnings;\nprint \"Hello, Perl!\\n\";",
                "output": "Hello, Perl!",
                "lineByLine": [
                  "Line 1 (`use strict;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print \"Hello, Perl!\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: strict + warnings catch variable typos and uninitialized values immediately."
                ]
              }
            ],
            "useCases": [
              "Applying Perl Setup, strict & warnings in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing scripts without 'use strict; use warnings;'."
            ],
            "bestPractices": [
              "Use 'say' via use feature 'say' (or use v5.36; which enables strict+warnings+say!)."
            ],
            "recap": "Perl Setup, strict & warnings lets you write clean, bug-resistant perl scripts from line 1 in Perl. Key rule to remember: Use 'say' via use feature 'say' (or use v5.36; which enables strict+warnings+say!).",
            "practice": "Pragma catching undeclared variables?",
            "solution": "use strict;"
          }
        ],
        "practicalTask": {
          "title": "Perl Setup, strict & warnings Practice",
          "goal": "Experiment with Perl Setup, strict & warnings in Perl.",
          "steps": [
            "Read the lesson overview and trace how Perl Setup, strict & warnings behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict;\nuse warnings;\nprint \"Hello, Perl!\\n\";",
          "expected": "Hello, Perl!"
        },
        "quiz": [
          {
            "q": "In Perl (Perl Setup, strict & warnings), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'say' via use feature 'say' (or use v5.36; which enables strict+warnings+say!).",
              "Writing scripts without 'use strict; use warnings;'.",
              "Skip testing edge cases and assume defaults handle Perl Setup, strict & warnings",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'say' via use feature 'say' (or use v5.36; which enables strict+warnings+say!)."
          }
        ]
      },
      {
        "title": "2. Scalars ($), Strings & Interpolation",
        "summary": "Hold numbers and strings in $scalar variables cleanly.",
        "lessons": [
          {
            "title": "Scalars ($), Strings & Interpolation",
            "overview": "Hold numbers and strings in $scalar variables cleanly.",
            "why": "Scalars ($), Strings & Interpolation is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Perl automatically converts between numeric and string contexts as needed.",
            "steps": [
              "Start with the core goal: Hold numbers and strings in $scalar variables cleanly.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Learning Perl`).",
              "Avoid common pitfalls (Using + to concatenate strings (use '.' in Perl! + is numeric addition)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "Scalars ($), Strings & Interpolation — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nmy $lang = 'Perl';\nprint \"Learning $lang\\n\";",
                "output": "Learning Perl",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`my $lang = 'Perl';`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print \"Learning $lang\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Perl automatically converts between numeric and string contexts as needed."
                ]
              }
            ],
            "useCases": [
              "Applying Scalars ($), Strings & Interpolation in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using + to concatenate strings (use '.' in Perl! + is numeric addition)."
            ],
            "bestPractices": [
              "Use eq/ne for strings and ==/!= for numbers."
            ],
            "recap": "Scalars ($), Strings & Interpolation lets you hold numbers and strings in $scalar variables cleanly in Perl. Key rule to remember: Use eq/ne for strings and ==/!= for numbers.",
            "practice": "Concatenate $a and $b as strings.",
            "solution": "$a . $b"
          }
        ],
        "practicalTask": {
          "title": "Scalars ($), Strings & Interpolation Practice",
          "goal": "Experiment with Scalars ($), Strings & Interpolation in Perl.",
          "steps": [
            "Read the lesson overview and trace how Scalars ($), Strings & Interpolation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nmy $lang = 'Perl';\nprint \"Learning $lang\\n\";",
          "expected": "Learning Perl"
        },
        "quiz": [
          {
            "q": "In Perl (Scalars ($), Strings & Interpolation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use eq/ne for strings and ==/!= for numbers.",
              "Using + to concatenate strings (use '.' in Perl! + is numeric addition).",
              "Skip testing edge cases and assume defaults handle Scalars ($), Strings & Interpolation",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use eq/ne for strings and ==/!= for numbers."
          }
        ]
      },
      {
        "title": "3. Arrays (@) & Slices",
        "summary": "Store ordered lists in @arrays and access items via $arr[0].",
        "lessons": [
          {
            "title": "Arrays (@) & Slices",
            "overview": "Store ordered lists in @arrays and access items via $arr[0].",
            "why": "Arrays (@) & Slices is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Single item access starts with $ ($nums[0]), whole array starts with @ (@nums).",
            "steps": [
              "Start with the core goal: Store ordered lists in @arrays and access items via $arr[0].",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`4 last=40`).",
              "Avoid common pitfalls (Writing @nums[0] instead of $nums[0] for a single scalar element), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "Arrays (@) & Slices — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nmy @nums = (10, 20, 30);\npush @nums, 40;\nprint scalar(@nums), \" last=$nums[-1]\\n\";",
                "output": "4 last=40",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`my @nums = (10, 20, 30);`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`push @nums, 40;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print scalar(@nums), \" last=$nums[-1]\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Single item access starts with $ ($nums[0]), whole array starts with @ (@nums)."
                ]
              }
            ],
            "useCases": [
              "Applying Arrays (@) & Slices in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing @nums[0] instead of $nums[0] for a single scalar element."
            ],
            "bestPractices": [
              "Use push/pop and shift/unshift cleanly."
            ],
            "recap": "Arrays (@) & Slices lets you store ordered lists in @arrays and access items via $arr[0] in Perl. Key rule to remember: Use push/pop and shift/unshift cleanly.",
            "practice": "Get count of elements in @items.",
            "solution": "scalar(@items)"
          }
        ],
        "practicalTask": {
          "title": "Arrays (@) & Slices Practice",
          "goal": "Experiment with Arrays (@) & Slices in Perl.",
          "steps": [
            "Read the lesson overview and trace how Arrays (@) & Slices behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nmy @nums = (10, 20, 30);\npush @nums, 40;\nprint scalar(@nums), \" last=$nums[-1]\\n\";",
          "expected": "4 last=40"
        },
        "quiz": [
          {
            "q": "In Perl (Arrays (@) & Slices), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use push/pop and shift/unshift cleanly.",
              "Writing @nums[0] instead of $nums[0] for a single scalar element.",
              "Skip testing edge cases and assume defaults handle Arrays (@) & Slices",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use push/pop and shift/unshift cleanly."
          }
        ]
      },
      {
        "title": "4. Hashes (%) & Frequency Tables",
        "summary": "Map keys to values cleanly in %hashes.",
        "lessons": [
          {
            "title": "Hashes (%) & Frequency Tables",
            "overview": "Map keys to values cleanly in %hashes.",
            "why": "Hashes (%) & Frequency Tables is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Check existence with exists($h{$k}) before reading.",
            "steps": [
              "Start with the core goal: Map keys to values cleanly in %hashes.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`92`).",
              "Avoid common pitfalls (Testing if ($h{$k}) when 0 is a valid stored value (use exists or defined)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "Hashes (%) & Frequency Tables — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nmy %scores = (Asha => 92, Ravi => 85);\nprint $scores{Asha}, \"\\n\";",
                "output": "92",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`my %scores = (Asha => 92, Ravi => 85);`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print $scores{Asha}, \"\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Check existence with exists($h{$k}) before reading."
                ]
              }
            ],
            "useCases": [
              "Applying Hashes (%) & Frequency Tables in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Testing if ($h{$k}) when 0 is a valid stored value (use exists or defined)."
            ],
            "bestPractices": [
              "Iterate keys sorted: for my $k (sort keys %h)."
            ],
            "recap": "Hashes (%) & Frequency Tables lets you map keys to values cleanly in %hashes in Perl. Key rule to remember: Iterate keys sorted: for my $k (sort keys %h).",
            "practice": "Check if key 'Go' exists in %h.",
            "solution": "exists $h{Go}"
          }
        ],
        "practicalTask": {
          "title": "Hashes (%) & Frequency Tables Practice",
          "goal": "Experiment with Hashes (%) & Frequency Tables in Perl.",
          "steps": [
            "Read the lesson overview and trace how Hashes (%) & Frequency Tables behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nmy %scores = (Asha => 92, Ravi => 85);\nprint $scores{Asha}, \"\\n\";",
          "expected": "92"
        },
        "quiz": [
          {
            "q": "In Perl (Hashes (%) & Frequency Tables), which practice should you follow to avoid common mistakes?",
            "options": [
              "Iterate keys sorted: for my $k (sort keys %h).",
              "Testing if ($h{$k}) when 0 is a valid stored value (use exists or defined).",
              "Skip testing edge cases and assume defaults handle Hashes (%) & Frequency Tables",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Iterate keys sorted: for my $k (sort keys %h)."
          }
        ]
      },
      {
        "title": "5. Control Flow & Statement Modifiers",
        "summary": "Use if, elsif, unless, and concise trailing modifiers.",
        "lessons": [
          {
            "title": "Control Flow & Statement Modifiers",
            "overview": "Use if, elsif, unless, and concise trailing modifiers.",
            "why": "Control Flow & Statement Modifiers is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Trailing 'if'/'unless' reads cleanly for single short statements.",
            "steps": [
              "Start with the core goal: Use if, elsif, unless, and concise trailing modifiers.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Ready`).",
              "Avoid common pitfalls (Writing 'else if' instead of 'elsif' (syntax error in Perl!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "Control Flow & Statement Modifiers — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nmy $ok = 1;\nprint \"Ready\\n\" if $ok;",
                "output": "Ready",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`my $ok = 1;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print \"Ready\\n\" if $ok;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Trailing 'if'/'unless' reads cleanly for single short statements."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow & Statement Modifiers in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing 'else if' instead of 'elsif' (syntax error in Perl!)."
            ],
            "bestPractices": [
              "Always spell 'elsif' with no second 'e'."
            ],
            "recap": "Control Flow & Statement Modifiers lets you use if, elsif, unless, and concise trailing modifiers in Perl. Key rule to remember: Always spell 'elsif' with no second 'e'.",
            "practice": "Correct Perl keyword for 'else if'?",
            "solution": "elsif"
          }
        ],
        "practicalTask": {
          "title": "Control Flow & Statement Modifiers Practice",
          "goal": "Experiment with Control Flow & Statement Modifiers in Perl.",
          "steps": [
            "Read the lesson overview and trace how Control Flow & Statement Modifiers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nmy $ok = 1;\nprint \"Ready\\n\" if $ok;",
          "expected": "Ready"
        },
        "quiz": [
          {
            "q": "In Perl (Control Flow & Statement Modifiers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always spell 'elsif' with no second 'e'.",
              "Writing 'else if' instead of 'elsif' (syntax error in Perl!).",
              "Skip testing edge cases and assume defaults handle Control Flow & Statement Modifiers",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always spell 'elsif' with no second 'e'."
          }
        ]
      },
      {
        "title": "6. Loops (for, foreach, while)",
        "summary": "Iterate arrays, ranges (1..5), and file lines cleanly.",
        "lessons": [
          {
            "title": "Loops (for, foreach, while)",
            "overview": "Iterate arrays, ranges (1..5), and file lines cleanly.",
            "why": "Loops (for, foreach, while) is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Using an explicit loop variable (for my $x) avoids overwriting global $_.",
            "steps": [
              "Start with the core goal: Iterate arrays, ranges (1..5), and file lines cleanly.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1 2 3 4`).",
              "Avoid common pitfalls (Modifying $_ inside nested helper calls accidentally), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "Loops (for, foreach, while) — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nfor my $n (1..4) { print \"$n \"; }",
                "output": "1 2 3 4",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`for my $n (1..4) { print \"$n \"; }`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Key takeaway: Using an explicit loop variable (for my $x) avoids overwriting global $_."
                ]
              }
            ],
            "useCases": [
              "Applying Loops (for, foreach, while) in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Modifying $_ inside nested helper calls accidentally. Fix: Prefer named 'my $line' in loops over implicit $_."
            ],
            "bestPractices": [
              "Prefer named 'my $line' in loops over implicit $_."
            ],
            "recap": "Loops (for, foreach, while) lets you iterate arrays, ranges (1..5), and file lines cleanly in Perl. Key rule to remember: Prefer named 'my $line' in loops over implicit $_.",
            "practice": "Loop from 1 to 5.",
            "solution": "for my $i (1..5) { ... }"
          }
        ],
        "practicalTask": {
          "title": "Loops (for, foreach, while) Practice",
          "goal": "Experiment with Loops (for, foreach, while) in Perl.",
          "steps": [
            "Read the lesson overview and trace how Loops (for, foreach, while) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nfor my $n (1..4) { print \"$n \"; }",
          "expected": "1 2 3 4"
        },
        "quiz": [
          {
            "q": "In Perl (Loops (for, foreach, while)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer named 'my $line' in loops over implicit $_.",
              "Modifying $_ inside nested helper calls accidentally.",
              "Skip testing edge cases and assume defaults handle Loops (for, foreach, while)",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer named 'my $line' in loops over implicit $_."
          }
        ]
      },
      {
        "title": "7. Subroutines & Argument Unpacking",
        "summary": "Define reusable subs unpacking @_ safely.",
        "lessons": [
          {
            "title": "Subroutines & Argument Unpacking",
            "overview": "Define reusable subs unpacking @_ safely.",
            "why": "Subroutines & Argument Unpacking is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: All arguments arrive in array @_ (modern Perl 5.36+ supports sub add($a, $b)!).",
            "steps": [
              "Start with the core goal: Define reusable subs unpacking @_ safely.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`10`).",
              "Avoid common pitfalls (Assuming sub parameters are automatically scoped without my (...) = @_), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "Subroutines & Argument Unpacking — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nsub add { my ($a, $b) = @_; return $a + $b; }\nprint add(3, 7), \"\\n\";",
                "output": "10",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`sub add { my ($a, $b) = @_; return $a + $b; }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`print add(3, 7), \"\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: All arguments arrive in array @_ (modern Perl 5.36+ supports sub add($a, $b)!)."
                ]
              }
            ],
            "useCases": [
              "Applying Subroutines & Argument Unpacking in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Assuming sub parameters are automatically scoped without my (...) = @_. Fix: Check argument counts or use signatures."
            ],
            "bestPractices": [
              "Check argument counts or use signatures."
            ],
            "recap": "Subroutines & Argument Unpacking lets you define reusable subs unpacking @_ safely in Perl. Key rule to remember: Check argument counts or use signatures.",
            "practice": "Array holding passed subroutine arguments in Perl?",
            "solution": "@_"
          }
        ],
        "practicalTask": {
          "title": "Subroutines & Argument Unpacking Practice",
          "goal": "Experiment with Subroutines & Argument Unpacking in Perl.",
          "steps": [
            "Read the lesson overview and trace how Subroutines & Argument Unpacking behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nsub add { my ($a, $b) = @_; return $a + $b; }\nprint add(3, 7), \"\\n\";",
          "expected": "10"
        },
        "quiz": [
          {
            "q": "In Perl (Subroutines & Argument Unpacking), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check argument counts or use signatures.",
              "Assuming sub parameters are automatically scoped without my (...) = @_.",
              "Skip testing edge cases and assume defaults handle Subroutines & Argument Unpacking",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check argument counts or use signatures."
          }
        ]
      },
      {
        "title": "8. References (\\) & Nested Structures",
        "summary": "Build arrays of hashes and deep trees with scalar references.",
        "lessons": [
          {
            "title": "References (\\) & Nested Structures",
            "overview": "Build arrays of hashes and deep trees with scalar references.",
            "why": "References (\\) & Nested Structures is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Arrow '->' dereferences hash/array references cleanly.",
            "steps": [
              "Start with the core goal: Build arrays of hashes and deep trees with scalar references.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`text`).",
              "Avoid common pitfalls (Putting a raw @array directly inside another @array (Perl flattens lists unless referenced with \\@ or []!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "References (\\) & Nested Structures — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nmy $course = { name => 'Perl', tags => ['text', 'logs'] };\nprint $course->{tags}[0], \"\\n\";",
                "output": "text",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`my $course = { name => 'Perl', tags => ['text', 'logs'] };`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print $course->{tags}[0], \"\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Arrow '->' dereferences hash/array references cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying References (\\) & Nested Structures in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Putting a raw @array directly inside another @array (Perl flattens lists unless referenced with \\@ or []!). Fix: Use [ ] for anonymous arrayrefs and { } for anonymous hashrefs."
            ],
            "bestPractices": [
              "Use [ ] for anonymous arrayrefs and { } for anonymous hashrefs."
            ],
            "recap": "References (\\) & Nested Structures lets you build arrays of hashes and deep trees with scalar references in Perl. Key rule to remember: Use [ ] for anonymous arrayrefs and { } for anonymous hashrefs.",
            "practice": "Access key 'id' on hashref $row.",
            "solution": "$row->{id}"
          }
        ],
        "practicalTask": {
          "title": "References (\\) & Nested Structures Practice",
          "goal": "Experiment with References (\\) & Nested Structures in Perl.",
          "steps": [
            "Read the lesson overview and trace how References (\\) & Nested Structures behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nmy $course = { name => 'Perl', tags => ['text', 'logs'] };\nprint $course->{tags}[0], \"\\n\";",
          "expected": "text"
        },
        "quiz": [
          {
            "q": "In Perl (References (\\) & Nested Structures), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use [ ] for anonymous arrayrefs and { } for anonymous hashrefs.",
              "Putting a raw @array directly inside another @array (Perl flattens lists unless referenced with \\@ or []!).",
              "Skip testing edge cases and assume defaults handle References (\\) & Nested Structures",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use [ ] for anonymous arrayrefs and { } for anonymous hashrefs."
          }
        ]
      },
      {
        "title": "9. Regular Expressions (=~ / m//)",
        "summary": "Match and capture text patterns natively with =~.",
        "lessons": [
          {
            "title": "Scalars, Hashes & Built-in Regex",
            "overview": "Perl prefixes variables by type: $scalar, @array, %hash, and integrates regex matching directly via =~.",
            "why": "Legacy Unix tools, bioinformatics pipelines, and quick log transforms still rely heavily on Perl.",
            "steps": [
              "Always begin scripts with use strict; use warnings;.",
              "Declare locals with my.",
              "Match patterns with $line =~ /pattern/."
            ],
            "syntax": "use strict; use warnings;\nmy $text = 'error 404';\nprint $1 if $text =~ /error (\\d+)/;",
            "examples": [
              {
                "title": "Counting Log Levels in Perl",
                "lang": "Perl",
                "code": "use strict;\nuse warnings;\n\nmy @logs = ('INFO start', 'ERROR timeout', 'ERROR disk', 'INFO ok');\nmy %counts;\nfor my $line (@logs) {\n    if ($line =~ /^(\\w+)/) {\n        $counts{$1}++;\n    }\n}\nprint \"Errors: $counts{ERROR}\\n\";",
                "output": "Errors: 2",
                "lineByLine": [
                  "$1 captures the first word matched by ^(\\w+).",
                  "%counts autovivifies numeric keys cleanly."
                ]
              }
            ],
            "useCases": [
              "Log aggregation one-liners",
              "Legacy sysadmin scripts",
              "BioPerl text parsing"
            ],
            "commonErrors": [
              "Omitting use strict; use warnings;, allowing silent typos in variable names."
            ],
            "bestPractices": [
              "Use 3-argument open(my $fh, '<', $path) instead of 2-argument open."
            ],
            "recap": "Perl's sigils and native regex make text transformation concise.",
            "practice": "Write a Perl substitution turning multiple spaces into a single space.",
            "solution": "$s =~ s/\\s+/ /g;"
          }
        ],
        "practicalTask": {
          "title": "Regular Expressions (=~ / m//) Mini-Task",
          "goal": "Practice Regular Expressions (=~ / m//) in Perl.",
          "steps": [
            "Read the lesson overview and trace how Scalars, Hashes & Built-in Regex behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict;\nuse warnings;\n\nmy @logs = ('INFO start', 'ERROR timeout', 'ERROR disk', 'INFO ok');\nmy %counts;\nfor my $line (@logs) {\n    if ($line =~ /^(\\w+)/) {\n        $counts{$1}++;\n    }\n}\nprint \"Errors: $counts{ERROR}\\n\";",
          "expected": "Errors: 2"
        },
        "quiz": [
          {
            "q": "In Perl (Regular Expressions (=~ / m//)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 3-argument open(my $fh, '<', $path) instead of 2-argument open.",
              "Omitting use strict; use warnings;, allowing silent typos in variable names.",
              "Skip testing edge cases and assume defaults handle Regular Expressions (=~ / m//)",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 3-argument open(my $fh, '<', $path) instead of 2-argument open."
          }
        ]
      },
      {
        "title": "10. Substitutions (s///) & Global Flags",
        "summary": "Find and replace text cleanly using s/pattern/repl/g.",
        "lessons": [
          {
            "title": "Substitutions (s///) & Global Flags",
            "overview": "Find and replace text cleanly using s/pattern/repl/g.",
            "why": "Substitutions (s///) & Global Flags is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: /g replaces all occurrences; /i ignores case; /r returns a new string without mutating original!",
            "steps": [
              "Start with the core goal: Find and replace text cleanly using s/pattern/repl/g.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`foo_bar_baz`).",
              "Avoid common pitfalls (Mutating a string accidentally when you meant non-destructive /r), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "Substitutions (s///) & Global Flags — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nmy $s = 'foo   bar   baz';\n$s =~ s/\\s+/_/g;\nprint \"$s\\n\";",
                "output": "foo_bar_baz",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`my $s = 'foo   bar   baz';`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`$s =~ s/\\s+/_/g;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print \"$s\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: /g replaces all occurrences; /i ignores case; /r returns a new string without mutating original!"
                ]
              }
            ],
            "useCases": [
              "Applying Substitutions (s///) & Global Flags in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Mutating a string accidentally when you meant non-destructive /r. Fix: Use s///r in map pipelines to keep inputs intact."
            ],
            "bestPractices": [
              "Use s///r in map pipelines to keep inputs intact."
            ],
            "recap": "Substitutions (s///) & Global Flags lets you find and replace text cleanly using s/pattern/repl/g in Perl. Key rule to remember: Use s///r in map pipelines to keep inputs intact.",
            "practice": "Remove trailing whitespace non-destructively (5.14+).",
            "solution": "my $clean = $s =~ s/\\s+$//r;"
          }
        ],
        "practicalTask": {
          "title": "Substitutions (s///) & Global Flags Practice",
          "goal": "Experiment with Substitutions (s///) & Global Flags in Perl.",
          "steps": [
            "Read the lesson overview and trace how Substitutions (s///) & Global Flags behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nmy $s = 'foo   bar   baz';\n$s =~ s/\\s+/_/g;\nprint \"$s\\n\";",
          "expected": "foo_bar_baz"
        },
        "quiz": [
          {
            "q": "In Perl (Substitutions (s///) & Global Flags), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use s///r in map pipelines to keep inputs intact.",
              "Mutating a string accidentally when you meant non-destructive /r.",
              "Skip testing edge cases and assume defaults handle Substitutions (s///) & Global Flags",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use s///r in map pipelines to keep inputs intact."
          }
        ]
      },
      {
        "title": "11. map, grep & sort Pipelines",
        "summary": "Filter and transform lists functionally in 1 expression.",
        "lessons": [
          {
            "title": "map, grep & sort Pipelines",
            "overview": "Filter and transform lists functionally in 1 expression.",
            "why": "map, grep & sort Pipelines is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: grep filters like filter(); map transforms like map().",
            "steps": [
              "Start with the core goal: Filter and transform lists functionally in 1 expression.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`2,4,6`).",
              "Avoid common pitfalls (Using alphabetical sort on numbers (always use sort { $a <=> $b } for numbers!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "map, grep & sort Pipelines — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nmy @evens = grep { $_ % 2 == 0 } (1..6);\nprint join(',', @evens), \"\\n\";",
                "output": "2,4,6",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`my @evens = grep { $_ % 2 == 0 } (1..6);`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print join(',', @evens), \"\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: grep filters like filter(); map transforms like map()."
                ]
              }
            ],
            "useCases": [
              "Applying map, grep & sort Pipelines in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using alphabetical sort on numbers (always use sort { $a <=> $b } for numbers!)."
            ],
            "bestPractices": [
              "Remember <=> compares numbers while cmp compares strings."
            ],
            "recap": "map, grep & sort Pipelines lets you filter and transform lists functionally in 1 expression in Perl. Key rule to remember: Remember <=> compares numbers while cmp compares strings.",
            "practice": "Sort @nums numerically ascending.",
            "solution": "sort { $a <=> $b } @nums"
          }
        ],
        "practicalTask": {
          "title": "map, grep & sort Pipelines Practice",
          "goal": "Experiment with map, grep & sort Pipelines in Perl.",
          "steps": [
            "Read the lesson overview and trace how map, grep & sort Pipelines behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nmy @evens = grep { $_ % 2 == 0 } (1..6);\nprint join(',', @evens), \"\\n\";",
          "expected": "2,4,6"
        },
        "quiz": [
          {
            "q": "In Perl (map, grep & sort Pipelines), which practice should you follow to avoid common mistakes?",
            "options": [
              "Remember <=> compares numbers while cmp compares strings.",
              "Using alphabetical sort on numbers (always use sort { $a <=> $b } for numbers!).",
              "Skip testing edge cases and assume defaults handle map, grep & sort Pipelines",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Remember <=> compares numbers while cmp compares strings."
          }
        ]
      },
      {
        "title": "12. Safe File I/O (3-Arg open & chomp)",
        "summary": "Read and write files cleanly with lexical filehandles and chomp.",
        "lessons": [
          {
            "title": "Safe File I/O (3-Arg open & chomp)",
            "overview": "Read and write files cleanly with lexical filehandles and chomp.",
            "why": "Safe File I/O (3-Arg open & chomp) is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 3-argument open(my $fh, '<:encoding(UTF-8)', $path) handles UTF-8 and special filenames safely.",
            "steps": [
              "Start with the core goal: Read and write files cleanly with lexical filehandles and chomp.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`[hello]`).",
              "Avoid common pitfalls (Using 2-arg open or bareword FH globals), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "Safe File I/O (3-Arg open & chomp) — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nmy $line = \"hello\\n\";\nchomp($line);\nprint \"[$line]\\n\";",
                "output": "[hello]",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`my $line = \"hello\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`chomp($line);`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`print \"[$line]\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 3-argument open(my $fh, '<:encoding(UTF-8)', $path) handles UTF-8 and special filenames safely."
                ]
              }
            ],
            "useCases": [
              "Applying Safe File I/O (3-Arg open & chomp) in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using 2-arg open or bareword FH globals. Fix: Always check open(...) or die \"Cannot open $path: $!\"."
            ],
            "bestPractices": [
              "Always check open(...) or die \"Cannot open $path: $!\"."
            ],
            "recap": "Safe File I/O (3-Arg open & chomp) lets you read and write files cleanly with lexical filehandles and chomp in Perl. Key rule to remember: Always check open(...) or die \"Cannot open $path: $!\".",
            "practice": "Remove trailing newline from $line.",
            "solution": "chomp($line);"
          }
        ],
        "practicalTask": {
          "title": "Safe File I/O (3-Arg open & chomp) Practice",
          "goal": "Experiment with Safe File I/O (3-Arg open & chomp) in Perl.",
          "steps": [
            "Read the lesson overview and trace how Safe File I/O (3-Arg open & chomp) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nmy $line = \"hello\\n\";\nchomp($line);\nprint \"[$line]\\n\";",
          "expected": "[hello]"
        },
        "quiz": [
          {
            "q": "In Perl (Safe File I/O (3-Arg open & chomp)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always check open(...) or die \"Cannot open $path: $!\".",
              "Using 2-arg open or bareword FH globals.",
              "Skip testing edge cases and assume defaults handle Safe File I/O (3-Arg open & chomp)",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always check open(...) or die \"Cannot open $path: $!\"."
          }
        ]
      },
      {
        "title": "13. Command-Line One-Liners (-n, -p, -e)",
        "summary": "Process logs in 1 terminal command using perl -ne / -pe.",
        "lessons": [
          {
            "title": "Command-Line One-Liners (-n, -p, -e)",
            "overview": "Process logs in 1 terminal command using perl -ne / -pe.",
            "why": "Command-Line One-Liners (-n, -p, -e) is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: -n loops silently; -p loops and prints $_ automatically; -i.bak edits in-place safely.",
            "steps": [
              "Start with the core goal: Process logs in 1 terminal command using perl -ne / -pe.",
              "Study the standard syntax pattern (`# perl -ne 'print if /ERROR/' app.log`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`perl -pe runs loop over every input line`).",
              "Avoid common pitfalls (Running -i without a backup extension on critical files), then try the Practice Exercise below before moving on."
            ],
            "syntax": "# perl -ne 'print if /ERROR/' app.log",
            "examples": [
              {
                "title": "Command-Line One-Liners (-n, -p, -e) — Simple Example",
                "lang": "Perl",
                "code": "# perl -ne 'print if /ERROR/' app.log\nprint \"perl -pe runs loop over every input line\\n\";",
                "output": "perl -pe runs loop over every input line",
                "lineByLine": [
                  "Line 1 (Comment): perl -ne 'print if /ERROR/' app.log",
                  "Line 2 (`print \"perl -pe runs loop over every input line\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: -n loops silently; -p loops and prints $_ automatically; -i.bak edits in-place safely."
                ]
              }
            ],
            "useCases": [
              "Applying Command-Line One-Liners (-n, -p, -e) in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Running -i without a backup extension on critical files. Fix: Test with -pe before adding -i.bak."
            ],
            "bestPractices": [
              "Test with -pe before adding -i.bak."
            ],
            "recap": "Command-Line One-Liners (-n, -p, -e) lets you process logs in 1 terminal command using perl -ne / -pe in Perl. Key rule to remember: Test with -pe before adding -i.bak.",
            "practice": "Flag running a Perl loop and auto-printing each line?",
            "solution": "-p"
          }
        ],
        "practicalTask": {
          "title": "Command-Line One-Liners (-n, -p, -e) Practice",
          "goal": "Experiment with Command-Line One-Liners (-n, -p, -e) in Perl.",
          "steps": [
            "Read the lesson overview and trace how Command-Line One-Liners (-n, -p, -e) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "# perl -ne 'print if /ERROR/' app.log\nprint \"perl -pe runs loop over every input line\\n\";",
          "expected": "perl -pe runs loop over every input line"
        },
        "quiz": [
          {
            "q": "In Perl (Command-Line One-Liners (-n, -p, -e)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test with -pe before adding -i.bak.",
              "Running -i without a backup extension on critical files.",
              "Skip testing edge cases and assume defaults handle Command-Line One-Liners (-n, -p, -e)",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test with -pe before adding -i.bak."
          }
        ]
      },
      {
        "title": "14. CPAN Modules & JSON",
        "summary": "Install and use modules from CPAN (like JSON::PP built into core).",
        "lessons": [
          {
            "title": "CPAN Modules & JSON",
            "overview": "Install and use modules from CPAN (like JSON::PP built into core).",
            "why": "CPAN Modules & JSON is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: JSON::PP ships built into standard Perl 5.14+—zero install needed!",
            "steps": [
              "Start with the core goal: Install and use modules from CPAN (like JSON::PP built into core).",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`{\"ok\":true}`).",
              "Avoid common pitfalls (Reinventing custom JSON/CSV parsers with split(',')), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "CPAN Modules & JSON — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nuse JSON::PP qw(encode_json decode_json);\nprint encode_json({ ok => \\1 }), \"\\n\";",
                "output": "{\"ok\":true}",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`use JSON::PP qw(encode_json decode_json);`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print encode_json({ ok => \\1 }), \"\\n\";`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: JSON::PP ships built into standard Perl 5.14+—zero install needed!"
                ]
              }
            ],
            "useCases": [
              "Applying CPAN Modules & JSON in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Reinventing custom JSON/CSV parsers with split(','). Fix: Use Text::CSV for real CSV files and JSON::PP for JSON."
            ],
            "bestPractices": [
              "Use Text::CSV for real CSV files and JSON::PP for JSON."
            ],
            "recap": "CPAN Modules & JSON lets you install and use modules from cpan (like json::pp built into core) in Perl. Key rule to remember: Use Text::CSV for real CSV files and JSON::PP for JSON.",
            "practice": "Core built-in JSON module in Perl?",
            "solution": "JSON::PP"
          }
        ],
        "practicalTask": {
          "title": "CPAN Modules & JSON Practice",
          "goal": "Experiment with CPAN Modules & JSON in Perl.",
          "steps": [
            "Read the lesson overview and trace how CPAN Modules & JSON behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nuse JSON::PP qw(encode_json decode_json);\nprint encode_json({ ok => \\1 }), \"\\n\";",
          "expected": "{\"ok\":true}"
        },
        "quiz": [
          {
            "q": "In Perl (CPAN Modules & JSON), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Text::CSV for real CSV files and JSON::PP for JSON.",
              "Reinventing custom JSON/CSV parsers with split(',').",
              "Skip testing edge cases and assume defaults handle CPAN Modules & JSON",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Text::CSV for real CSV files and JSON::PP for JSON."
          }
        ]
      },
      {
        "title": "15. Testing with Test::More",
        "summary": "Verify scripts reliably using prove and Test::More.",
        "lessons": [
          {
            "title": "Testing with Test::More",
            "overview": "Verify scripts reliably using prove and Test::More.",
            "why": "Testing with Test::More is an essential building block in Perl. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: prove runs TAP test suites cleanly across t/*.t files.",
            "steps": [
              "Start with the core goal: Verify scripts reliably using prove and Test::More.",
              "Study the standard syntax pattern (`use strict; use warnings;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1..1`).",
              "Avoid common pitfalls (Shipping automation scripts untested), then try the Practice Exercise below before moving on."
            ],
            "syntax": "use strict; use warnings;",
            "examples": [
              {
                "title": "Testing with Test::More — Simple Example",
                "lang": "Perl",
                "code": "use strict; use warnings;\nuse Test::More tests => 1;\nis(2 + 3, 5, 'adds numbers');",
                "output": "1..1\nok 1 - adds numbers",
                "lineByLine": [
                  "Line 1 (`use strict; use warnings;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`use Test::More tests => 1;`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`is(2 + 3, 5, 'adds numbers');`): Executes a core Perl step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: prove runs TAP test suites cleanly across t/*.t files."
                ]
              }
            ],
            "useCases": [
              "Applying Testing with Test::More in day-to-day Perl development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Shipping automation scripts untested. Fix: Run prove -l t/ before committing."
            ],
            "bestPractices": [
              "Run prove -l t/ before committing."
            ],
            "recap": "Testing with Test::More lets you verify scripts reliably using prove and test::more in Perl. Key rule to remember: Run prove -l t/ before committing.",
            "practice": "TAP test runner command shipped with Perl?",
            "solution": "prove"
          }
        ],
        "practicalTask": {
          "title": "Testing with Test::More Practice",
          "goal": "Experiment with Testing with Test::More in Perl.",
          "steps": [
            "Read the lesson overview and trace how Testing with Test::More behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "use strict; use warnings;\nuse Test::More tests => 1;\nis(2 + 3, 5, 'adds numbers');",
          "expected": "1..1\nok 1 - adds numbers"
        },
        "quiz": [
          {
            "q": "In Perl (Testing with Test::More), which practice should you follow to avoid common mistakes?",
            "options": [
              "Run prove -l t/ before committing.",
              "Shipping automation scripts untested.",
              "Skip testing edge cases and assume defaults handle Testing with Test::More",
              "Copy code blindly without checking Perl output or types"
            ],
            "answer": 0,
            "explain": "Correct! Run prove -l t/ before committing."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Apache/Nginx Log Summary Script",
        "difficulty": "Intermediate",
        "description": "Parse HTTP access log lines and report counts per status code (200, 404, 500).",
        "skills": [
          "Perl Regex",
          "Hashes",
          "3-Arg File Open"
        ],
        "requirements": [
          "Handle missing files via die $!.",
          "Sort status counts numerically."
        ],
        "setup": "perl log_summary.pl access.log",
        "plan": [
          "Open file safely.",
          "Capture status code with regex.",
          "Print sorted frequency table."
        ],
        "starterCode": "open(my $fh, '<', $file) or die \"Cannot open $file: $!\";",
        "explanation": "3-argument open protects against filenames containing shell characters.",
        "expectedResult": "Clean HTTP status breakdown.",
        "extensions": [
          "Add top 5 requested URLs."
        ]
      }
    ]
  },
  "solidity": {
    "id": "solidity",
    "title": "Solidity",
    "category": "Programming Languages",
    "difficulty": "Intermediate",
    "intro": "Solidity is the smart-contract language for Ethereum and EVM blockchains—requiring strict care around state storage, gas costs, and security.",
    "prerequisites": [
      "JavaScript or C-style syntax familiarity"
    ],
    "outcomes": [
      "Write contracts with state variables, mappings, events, and modifiers",
      "Enforce access control and emit on-chain events",
      "Prevent reentrancy and integer bugs"
    ],
    "modules": [
      {
        "title": "1. EVM & Smart Contract Anatomy",
        "summary": "Understand deterministic EVM execution, gas, and contract structure.",
        "lessons": [
          {
            "title": "EVM & Smart Contract Anatomy",
            "overview": "Understand deterministic EVM execution, gas, and contract structure.",
            "why": "EVM & Smart Contract Anatomy is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Smart contracts run identically on every Ethereum node.",
            "steps": [
              "Start with the core goal: Understand deterministic EVM execution, gas, and contract structure.",
              "Study the standard syntax pattern (`// SPDX-License-Identifier: MIT`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Deploys contract with public getter msgText()`).",
              "Avoid common pitfalls (Omitting SPDX license identifier or pragma version), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// SPDX-License-Identifier: MIT",
            "examples": [
              {
                "title": "EVM & Smart Contract Anatomy — Simple Example",
                "lang": "Solidity",
                "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract Hello { string public msgText = \"Hi Web3\"; }",
                "output": "Deploys contract with public getter msgText()",
                "lineByLine": [
                  "Line 1 (Comment): SPDX-License-Identifier: MIT",
                  "Line 2 (`pragma solidity ^0.8.20;`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`contract Hello { string public msgText = \"Hi Web3\"; }`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Smart contracts run identically on every Ethereum node."
                ]
              }
            ],
            "useCases": [
              "Applying EVM & Smart Contract Anatomy in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Omitting SPDX license identifier or pragma version. Fix: Pin pragma ^0.8.20+ for built-in overflow protection."
            ],
            "bestPractices": [
              "Pin pragma ^0.8.20+ for built-in overflow protection."
            ],
            "recap": "EVM & Smart Contract Anatomy lets you understand deterministic evm execution, gas, and contract structure in Solidity. Key rule to remember: Pin pragma ^0.8.20+ for built-in overflow protection.",
            "practice": "Keyword making a variable readable via auto-generated getter?",
            "solution": "public"
          }
        ],
        "practicalTask": {
          "title": "EVM & Smart Contract Anatomy Practice",
          "goal": "Experiment with EVM & Smart Contract Anatomy in Solidity.",
          "steps": [
            "Read the lesson overview and trace how EVM & Smart Contract Anatomy behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract Hello { string public msgText = \"Hi Web3\"; }",
          "expected": "Deploys contract with public getter msgText()"
        },
        "quiz": [
          {
            "q": "In Solidity (EVM & Smart Contract Anatomy), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pin pragma ^0.8.20+ for built-in overflow protection.",
              "Omitting SPDX license identifier or pragma version.",
              "Skip testing edge cases and assume defaults handle EVM & Smart Contract Anatomy",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pin pragma ^0.8.20+ for built-in overflow protection."
          }
        ]
      },
      {
        "title": "2. Value Types (uint256, address, bool)",
        "summary": "Use uint256, address, bytes32, and payable safely.",
        "lessons": [
          {
            "title": "Value Types (uint256, address, bool)",
            "overview": "Use uint256, address, bytes32, and payable safely.",
            "why": "Value Types (uint256, address, bool) is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: uint256 is native 32-byte EVM word size (often cheaper gas than uint8!).",
            "steps": [
              "Start with the core goal: Use uint256, address, bytes32, and payable safely.",
              "Study the standard syntax pattern (`uint256 public supply = 1000;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`256-bit unsigned integer and 20-byte address`).",
              "Avoid common pitfalls (Using signed ints or floating point (Solidity has NO floats—use integer decimals like 1e18 wei!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "uint256 public supply = 1000;",
            "examples": [
              {
                "title": "Value Types (uint256, address, bool) — Simple Example",
                "lang": "Solidity",
                "code": "uint256 public supply = 1000;\naddress public admin;",
                "output": "256-bit unsigned integer and 20-byte address",
                "lineByLine": [
                  "Line 1 (`uint256 public supply = 1000;`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`address public admin;`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: uint256 is native 32-byte EVM word size (often cheaper gas than uint8!)."
                ]
              }
            ],
            "useCases": [
              "Applying Value Types (uint256, address, bool) in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using signed ints or floating point (Solidity has NO floats—use integer decimals like 1e18 wei!)."
            ],
            "bestPractices": [
              "Represent token amounts in smallest integer units (wei)."
            ],
            "recap": "Value Types (uint256, address, bool) lets you use uint256, address, bytes32, and payable safely in Solidity. Key rule to remember: Represent token amounts in smallest integer units (wei).",
            "practice": "How many wei equal 1 ETH?",
            "solution": "10^18 (1 ether literal in Solidity)"
          }
        ],
        "practicalTask": {
          "title": "Value Types (uint256, address, bool) Practice",
          "goal": "Experiment with Value Types (uint256, address, bool) in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Value Types (uint256, address, bool) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "uint256 public supply = 1000;\naddress public admin;",
          "expected": "256-bit unsigned integer and 20-byte address"
        },
        "quiz": [
          {
            "q": "In Solidity (Value Types (uint256, address, bool)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Represent token amounts in smallest integer units (wei).",
              "Using signed ints or floating point (Solidity has NO floats—use integer decimals like 1e18 wei!).",
              "Skip testing edge cases and assume defaults handle Value Types (uint256, address, bool)",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Represent token amounts in smallest integer units (wei)."
          }
        ]
      },
      {
        "title": "3. Storage, Memory & Calldata",
        "summary": "Pick the right data location to avoid high gas costs.",
        "lessons": [
          {
            "title": "Storage, Memory & Calldata",
            "overview": "Pick the right data location to avoid high gas costs.",
            "why": "Storage, Memory & Calldata is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: calldata is read-only & cheapest for external inputs; storage persists on-chain (most expensive!).",
            "steps": [
              "Start with the core goal: Pick the right data location to avoid high gas costs.",
              "Study the standard syntax pattern (`function echo(string calldata s) external pure returns (string calldata) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Zero-copy read from transaction calldata`).",
              "Avoid common pitfalls (Copying large arrays to storage inside loops), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function echo(string calldata s) external pure returns (string calldata) {",
            "examples": [
              {
                "title": "Storage, Memory & Calldata — Simple Example",
                "lang": "Solidity",
                "code": "function echo(string calldata s) external pure returns (string calldata) {\n    return s;\n}",
                "output": "Zero-copy read from transaction calldata",
                "lineByLine": [
                  "Line 1 (`function echo(string calldata s) external pure returns (string calldata) {`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`return s;`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`}`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: calldata is read-only & cheapest for external inputs; storage persists on-chain (most expensive!)."
                ]
              }
            ],
            "useCases": [
              "Applying Storage, Memory & Calldata in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Copying large arrays to storage inside loops. Fix: Mark read-only external array/string args as calldata."
            ],
            "bestPractices": [
              "Mark read-only external array/string args as calldata."
            ],
            "recap": "Storage, Memory & Calldata lets you pick the right data location to avoid high gas costs in Solidity. Key rule to remember: Mark read-only external array/string args as calldata.",
            "practice": "Cheapest data location for read-only external string inputs?",
            "solution": "calldata"
          }
        ],
        "practicalTask": {
          "title": "Storage, Memory & Calldata Practice",
          "goal": "Experiment with Storage, Memory & Calldata in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Storage, Memory & Calldata behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function echo(string calldata s) external pure returns (string calldata) {\n    return s;\n}",
          "expected": "Zero-copy read from transaction calldata"
        },
        "quiz": [
          {
            "q": "In Solidity (Storage, Memory & Calldata), which practice should you follow to avoid common mistakes?",
            "options": [
              "Mark read-only external array/string args as calldata.",
              "Copying large arrays to storage inside loops.",
              "Skip testing edge cases and assume defaults handle Storage, Memory & Calldata",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Mark read-only external array/string args as calldata."
          }
        ]
      },
      {
        "title": "4. Functions, Visibility & Mutability",
        "summary": "Use external, public, internal, private, view, and pure accurately.",
        "lessons": [
          {
            "title": "Functions, Visibility & Mutability",
            "overview": "Use external, public, internal, private, view, and pure accurately.",
            "why": "Functions, Visibility & Mutability is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: view reads state without modifying; pure neither reads nor writes state.",
            "steps": [
              "Start with the core goal: Use external, public, internal, private, view, and pure accurately.",
              "Study the standard syntax pattern (`function double(uint256 x) external pure returns (uint256) { return x * 2; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Pure math costs 0 gas when called off-chain.`).",
              "Avoid common pitfalls (Making helper functions public when external/internal suffices), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function double(uint256 x) external pure returns (uint256) { return x * 2; }",
            "examples": [
              {
                "title": "Functions, Visibility & Mutability — Simple Example",
                "lang": "Solidity",
                "code": "function double(uint256 x) external pure returns (uint256) { return x * 2; }",
                "output": "Pure math costs 0 gas when called off-chain.",
                "lineByLine": [
                  "Line 1 (`function double(uint256 x) external pure returns (uint256) { return x * 2; }`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: view reads state without modifying; pure neither reads nor writes state."
                ]
              }
            ],
            "useCases": [
              "Applying Functions, Visibility & Mutability in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Making helper functions public when external/internal suffices. Fix: Mark read-only functions view/pure so clients call them free via RPC."
            ],
            "bestPractices": [
              "Mark read-only functions view/pure so clients call them free via RPC."
            ],
            "recap": "Functions, Visibility & Mutability lets you use external, public, internal, private, view, and pure accurately in Solidity. Key rule to remember: Mark read-only functions view/pure so clients call them free via RPC.",
            "practice": "Mutability keyword for functions reading but not writing state?",
            "solution": "view"
          }
        ],
        "practicalTask": {
          "title": "Functions, Visibility & Mutability Practice",
          "goal": "Experiment with Functions, Visibility & Mutability in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Functions, Visibility & Mutability behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function double(uint256 x) external pure returns (uint256) { return x * 2; }",
          "expected": "Pure math costs 0 gas when called off-chain."
        },
        "quiz": [
          {
            "q": "In Solidity (Functions, Visibility & Mutability), which practice should you follow to avoid common mistakes?",
            "options": [
              "Mark read-only functions view/pure so clients call them free via RPC.",
              "Making helper functions public when external/internal suffices.",
              "Skip testing edge cases and assume defaults handle Functions, Visibility & Mutability",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Mark read-only functions view/pure so clients call them free via RPC."
          }
        ]
      },
      {
        "title": "5. Arrays & Structs",
        "summary": "Store structured records cleanly and avoid unbounded loops.",
        "lessons": [
          {
            "title": "Arrays & Structs",
            "overview": "Store structured records cleanly and avoid unbounded loops.",
            "why": "Arrays & Structs is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Unbounded arrays iterated in transactions can exceed block gas limits (DoS!).",
            "steps": [
              "Start with the core goal: Store structured records cleanly and avoid unbounded loops.",
              "Study the standard syntax pattern (`struct Course { string title; bool active; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Stores dynamic array of Course structs on-chain.`).",
              "Avoid common pitfalls (Looping over an infinitely growing storage array inside a state-changing call), then try the Practice Exercise below before moving on."
            ],
            "syntax": "struct Course { string title; bool active; }",
            "examples": [
              {
                "title": "Arrays & Structs — Simple Example",
                "lang": "Solidity",
                "code": "struct Course { string title; bool active; }\nCourse[] public courses;",
                "output": "Stores dynamic array of Course structs on-chain.",
                "lineByLine": [
                  "Line 1 (`struct Course { string title; bool active; }`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`Course[] public courses;`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Unbounded arrays iterated in transactions can exceed block gas limits (DoS!)."
                ]
              }
            ],
            "useCases": [
              "Applying Arrays & Structs in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Looping over an infinitely growing storage array inside a state-changing call. Fix: Use pagination or mappings instead of iterating unbounded storage arrays."
            ],
            "bestPractices": [
              "Use pagination or mappings instead of iterating unbounded storage arrays."
            ],
            "recap": "Arrays & Structs lets you store structured records cleanly and avoid unbounded loops in Solidity. Key rule to remember: Use pagination or mappings instead of iterating unbounded storage arrays.",
            "practice": "What happens if a loop exceeds the block gas limit?",
            "solution": "Transaction reverts (out of gas) and becomes unusable."
          }
        ],
        "practicalTask": {
          "title": "Arrays & Structs Practice",
          "goal": "Experiment with Arrays & Structs in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Arrays & Structs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "struct Course { string title; bool active; }\nCourse[] public courses;",
          "expected": "Stores dynamic array of Course structs on-chain."
        },
        "quiz": [
          {
            "q": "In Solidity (Arrays & Structs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use pagination or mappings instead of iterating unbounded storage arrays.",
              "Looping over an infinitely growing storage array inside a state-changing call.",
              "Skip testing edge cases and assume defaults handle Arrays & Structs",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use pagination or mappings instead of iterating unbounded storage arrays."
          }
        ]
      },
      {
        "title": "6. Mappings & Nested Mappings",
        "summary": "Perform O(1) key-value lookups on-chain.",
        "lessons": [
          {
            "title": "Mappings & Nested Mappings",
            "overview": "Perform O(1) key-value lookups on-chain.",
            "why": "Mappings & Nested Mappings is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Missing keys return the type's default zero value (0 / false).",
            "steps": [
              "Start with the core goal: Perform O(1) key-value lookups on-chain.",
              "Study the standard syntax pattern (`mapping(address => uint256) public points;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Instant O(1) balance lookup per address.`).",
              "Avoid common pitfalls (Trying to iterate over keys of a mapping directly (mappings are not iterable)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "mapping(address => uint256) public points;",
            "examples": [
              {
                "title": "Mappings & Nested Mappings — Simple Example",
                "lang": "Solidity",
                "code": "mapping(address => uint256) public points;\n// points[msg.sender] += 10;",
                "output": "Instant O(1) balance lookup per address.",
                "lineByLine": [
                  "Line 1 (`mapping(address => uint256) public points;`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): points[msg.sender] += 10;",
                  "Key takeaway: Missing keys return the type's default zero value (0 / false)."
                ]
              }
            ],
            "useCases": [
              "Applying Mappings & Nested Mappings in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Trying to iterate over keys of a mapping directly (mappings are not iterable). Fix: Track an array of keys separately only if bounded enumeration is required."
            ],
            "bestPractices": [
              "Track an array of keys separately only if bounded enumeration is required."
            ],
            "recap": "Mappings & Nested Mappings lets you perform o(1) key-value lookups on-chain in Solidity. Key rule to remember: Track an array of keys separately only if bounded enumeration is required.",
            "practice": "Default value of an uninitialized uint256 in a mapping?",
            "solution": "0"
          }
        ],
        "practicalTask": {
          "title": "Mappings & Nested Mappings Practice",
          "goal": "Experiment with Mappings & Nested Mappings in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Mappings & Nested Mappings behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "mapping(address => uint256) public points;\n// points[msg.sender] += 10;",
          "expected": "Instant O(1) balance lookup per address."
        },
        "quiz": [
          {
            "q": "In Solidity (Mappings & Nested Mappings), which practice should you follow to avoid common mistakes?",
            "options": [
              "Track an array of keys separately only if bounded enumeration is required.",
              "Trying to iterate over keys of a mapping directly (mappings are not iterable).",
              "Skip testing edge cases and assume defaults handle Mappings & Nested Mappings",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Track an array of keys separately only if bounded enumeration is required."
          }
        ]
      },
      {
        "title": "7. Events, Indexing & Access Modifiers",
        "summary": "Emit indexed logs and enforce onlyOwner modifiers.",
        "lessons": [
          {
            "title": "Contracts, Mappings, Events & Modifiers",
            "overview": "A Solidity contract stores persistent state on-chain, emits events for frontend indexers, and uses require() to revert invalid transactions.",
            "why": "Deployed smart contracts are immutable and manage real assets—input checks and access modifiers are critical.",
            "steps": [
              "Specify SPDX license and pragma solidity ^0.8.20;.",
              "Use require(condition, 'message') for validation.",
              "Follow Checks-Effects-Interactions before external calls."
            ],
            "syntax": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\ncontract Counter { uint256 public count; function inc() external { count++; } }",
            "examples": [
              {
                "title": "Course Certificate Registry Contract",
                "lang": "Solidity",
                "code": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract CertificateRegistry {\n    address public owner;\n    mapping(address => bool) public certified;\n    event Issued(address indexed student);\n\n    constructor() { owner = msg.sender; }\n\n    function issue(address student) external {\n        require(msg.sender == owner, \"Only owner\");\n        certified[student] = true;\n        emit Issued(student);\n    }\n}",
                "output": "Only the deployer can mark a student address as certified and emit an Issued event.",
                "lineByLine": [
                  "msg.sender is the caller address.",
                  "0.8+ has built-in overflow checks."
                ]
              }
            ],
            "useCases": [
              "Applying Contracts, Mappings, Events & Modifiers in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Updating balance AFTER sending Ether (reentrancy vulnerability). Fix: Use OpenZeppelin audited contracts and ReentrancyGuard."
            ],
            "bestPractices": [
              "Use OpenZeppelin audited contracts and ReentrancyGuard."
            ],
            "recap": "Solidity requires strict access control, event logging, and Checks-Effects-Interactions ordering.",
            "practice": "Add a modifier onlyOwner() to reuse the msg.sender == owner check.",
            "solution": "modifier onlyOwner() { require(msg.sender == owner, \"Not owner\"); _; }"
          }
        ],
        "practicalTask": {
          "title": "Events, Indexing & Access Modifiers Mini-Task",
          "goal": "Practice Events, Indexing & Access Modifiers in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Contracts, Mappings, Events & Modifiers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract CertificateRegistry {\n    address public owner;\n    mapping(address => bool) public certified;\n    event Issued(address indexed student);\n\n    constructor() { owner = msg.sender; }\n\n    function issue(address student) external {\n        require(msg.sender == owner, \"Only owner\");\n        certified[student] = true;\n        emit Issued(student);\n    }\n}",
          "expected": "Only the deployer can mark a student address as certified and emit an Issued event."
        },
        "quiz": [
          {
            "q": "In Solidity (Events, Indexing & Access Modifiers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use OpenZeppelin audited contracts and ReentrancyGuard.",
              "Updating balance AFTER sending Ether (reentrancy vulnerability).",
              "Skip testing edge cases and assume defaults handle Events, Indexing & Access Modifiers",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use OpenZeppelin audited contracts and ReentrancyGuard."
          }
        ]
      },
      {
        "title": "8. Error Handling: require, revert & Custom Errors",
        "summary": "Validate conditions cheaply using custom errors (error Unauthorized();).",
        "lessons": [
          {
            "title": "Error Handling: require, revert & Custom Errors",
            "overview": "Validate conditions cheaply using custom errors (error Unauthorized();).",
            "why": "Error Handling: require, revert & Custom Errors is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Custom errors give typed parameters to frontend wallets.",
            "steps": [
              "Start with the core goal: Validate conditions cheaply using custom errors (error Unauthorized();).",
              "Study the standard syntax pattern (`error Insufficient(uint256 bal, uint256 need);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Reverts transaction cleanly while costing far less gas than long error strings.`).",
              "Avoid common pitfalls (Using long string messages in 20 require() calls (bloats bytecode!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "error Insufficient(uint256 bal, uint256 need);",
            "examples": [
              {
                "title": "Error Handling: require, revert & Custom Errors — Simple Example",
                "lang": "Solidity",
                "code": "error Insufficient(uint256 bal, uint256 need);\n// if (bal < need) revert Insufficient(bal, need);",
                "output": "Reverts transaction cleanly while costing far less gas than long error strings.",
                "lineByLine": [
                  "Line 1 (`error Insufficient(uint256 bal, uint256 need);`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): if (bal < need) revert Insufficient(bal, need);",
                  "Key takeaway: Custom errors give typed parameters to frontend wallets."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling: require, revert & Custom Errors in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using long string messages in 20 require() calls (bloats bytecode!). Fix: Prefer custom errors over string require() messages in 0.8.4+."
            ],
            "bestPractices": [
              "Prefer custom errors over string require() messages in 0.8.4+."
            ],
            "recap": "Error Handling: require, revert & Custom Errors lets you validate conditions cheaply using custom errors (error unauthorized();) in Solidity. Key rule to remember: Prefer custom errors over string require() messages in 0.8.4+.",
            "practice": "Gas-cheaper replacement for require(cond, \"Long message\")?",
            "solution": "if (!cond) revert CustomError();"
          }
        ],
        "practicalTask": {
          "title": "Error Handling: require, revert & Custom Errors Practice",
          "goal": "Experiment with Error Handling: require, revert & Custom Errors in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Error Handling: require, revert & Custom Errors behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "error Insufficient(uint256 bal, uint256 need);\n// if (bal < need) revert Insufficient(bal, need);",
          "expected": "Reverts transaction cleanly while costing far less gas than long error strings."
        },
        "quiz": [
          {
            "q": "In Solidity (Error Handling: require, revert & Custom Errors), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer custom errors over string require() messages in 0.8.4+.",
              "Using long string messages in 20 require() calls (bloats bytecode!).",
              "Skip testing edge cases and assume defaults handle Error Handling: require, revert & Custom Errors",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer custom errors over string require() messages in 0.8.4+."
          }
        ]
      },
      {
        "title": "9. Sending & Receiving ETH Safely",
        "summary": "Use receive(), fallback(), and call{value: ...}(\"\") safely.",
        "lessons": [
          {
            "title": "Sending & Receiving ETH Safely",
            "overview": "Use receive(), fallback(), and call{value: ...}(\"\") safely.",
            "why": "Sending & Receiving ETH Safely is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Deprecated .transfer()/.send() fail with smart-contract wallets that need >2300 gas.",
            "steps": [
              "Start with the core goal: Use receive(), fallback(), and call{value: ...}(\"\") safely.",
              "Study the standard syntax pattern (`(bool ok, ) = payable(recipient).call{value: amt}(\"\");`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Forwards sufficient gas unlike deprecated 2300-gas transfer().`).",
              "Avoid common pitfalls (Using .transfer() for modern smart wallets or ignoring .call return bool!), then try the Practice Exercise below before moving on."
            ],
            "syntax": "(bool ok, ) = payable(recipient).call{value: amt}(\"\");",
            "examples": [
              {
                "title": "Sending & Receiving ETH Safely — Simple Example",
                "lang": "Solidity",
                "code": "(bool ok, ) = payable(recipient).call{value: amt}(\"\");\nrequire(ok, \"Transfer failed\");",
                "output": "Forwards sufficient gas unlike deprecated 2300-gas transfer().",
                "lineByLine": [
                  "Line 1 (`(bool ok, ) = payable(recipient).call{value: amt}(\"\");`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`require(ok, \"Transfer failed\");`): Loads the required module, header, or library namespace needed for this example.",
                  "Key takeaway: Deprecated .transfer()/.send() fail with smart-contract wallets that need >2300 gas."
                ]
              }
            ],
            "useCases": [
              "Applying Sending & Receiving ETH Safely in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using .transfer() for modern smart wallets or ignoring .call return bool!. Fix: Always check the boolean returned by .call{value: ...} and guard reentrancy."
            ],
            "bestPractices": [
              "Always check the boolean returned by .call{value: ...} and guard reentrancy."
            ],
            "recap": "Sending & Receiving ETH Safely lets you use receive(), fallback(), and call{value: ...}(\"\") safely in Solidity. Key rule to remember: Always check the boolean returned by .call{value: ...} and guard reentrancy.",
            "practice": "Why avoid .transfer() today?",
            "solution": "Fixed 2300-gas stipend breaks contract/multisig receivers."
          }
        ],
        "practicalTask": {
          "title": "Sending & Receiving ETH Safely Practice",
          "goal": "Experiment with Sending & Receiving ETH Safely in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Sending & Receiving ETH Safely behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "(bool ok, ) = payable(recipient).call{value: amt}(\"\");\nrequire(ok, \"Transfer failed\");",
          "expected": "Forwards sufficient gas unlike deprecated 2300-gas transfer()."
        },
        "quiz": [
          {
            "q": "In Solidity (Sending & Receiving ETH Safely), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always check the boolean returned by .call{value: ...} and guard reentrancy.",
              "Using .transfer() for modern smart wallets or ignoring .call return bool!.",
              "Skip testing edge cases and assume defaults handle Sending & Receiving ETH Safely",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always check the boolean returned by .call{value: ...} and guard reentrancy."
          }
        ]
      },
      {
        "title": "10. Reentrancy & Checks-Effects-Interactions",
        "summary": "Prevent recursive drain exploits by updating balances BEFORE external calls.",
        "lessons": [
          {
            "title": "Reentrancy & Checks-Effects-Interactions",
            "overview": "Prevent recursive drain exploits by updating balances BEFORE external calls.",
            "why": "Reentrancy & Checks-Effects-Interactions is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Classic DAO hack exploited updating balance AFTER sending ETH.",
            "steps": [
              "Start with the core goal: Prevent recursive drain exploits by updating balances BEFORE external calls.",
              "Study the standard syntax pattern (`uint256 bal = balances[msg.sender];`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Blocks reentrant double-withdrawals completely.`).",
              "Avoid common pitfalls (Calling external untrusted contracts before updating state), then try the Practice Exercise below before moving on."
            ],
            "syntax": "uint256 bal = balances[msg.sender];",
            "examples": [
              {
                "title": "Reentrancy & Checks-Effects-Interactions — Simple Example",
                "lang": "Solidity",
                "code": "uint256 bal = balances[msg.sender];\nbalances[msg.sender] = 0; // Effect BEFORE interaction!\n(bool ok,) = msg.sender.call{value: bal}(\"\");\nrequire(ok);",
                "output": "Blocks reentrant double-withdrawals completely.",
                "lineByLine": [
                  "Line 1 (`uint256 bal = balances[msg.sender];`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`balances[msg.sender] = 0; // Effect BEFORE interaction!`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`(bool ok,) = msg.sender.call{value: bal}(\"\");`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`require(ok);`): Loads the required module, header, or library namespace needed for this example.",
                  "Key takeaway: Classic DAO hack exploited updating balance AFTER sending ETH."
                ]
              }
            ],
            "useCases": [
              "Applying Reentrancy & Checks-Effects-Interactions in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Calling external untrusted contracts before updating state. Fix: Pair Checks-Effects-Interactions with OpenZeppelin ReentrancyGuard."
            ],
            "bestPractices": [
              "Pair Checks-Effects-Interactions with OpenZeppelin ReentrancyGuard."
            ],
            "recap": "Reentrancy & Checks-Effects-Interactions lets you prevent recursive drain exploits by updating balances before external calls in Solidity. Key rule to remember: Pair Checks-Effects-Interactions with OpenZeppelin ReentrancyGuard.",
            "practice": "Order of safe withdrawal steps?",
            "solution": "Checks -> Effects -> Interactions"
          }
        ],
        "practicalTask": {
          "title": "Reentrancy & Checks-Effects-Interactions Practice",
          "goal": "Experiment with Reentrancy & Checks-Effects-Interactions in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Reentrancy & Checks-Effects-Interactions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "uint256 bal = balances[msg.sender];\nbalances[msg.sender] = 0; // Effect BEFORE interaction!\n(bool ok,) = msg.sender.call{value: bal}(\"\");\nrequire(ok);",
          "expected": "Blocks reentrant double-withdrawals completely."
        },
        "quiz": [
          {
            "q": "In Solidity (Reentrancy & Checks-Effects-Interactions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pair Checks-Effects-Interactions with OpenZeppelin ReentrancyGuard.",
              "Calling external untrusted contracts before updating state.",
              "Skip testing edge cases and assume defaults handle Reentrancy & Checks-Effects-Interactions",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pair Checks-Effects-Interactions with OpenZeppelin ReentrancyGuard."
          }
        ]
      },
      {
        "title": "11. Inheritance, Interfaces & Libraries",
        "summary": "Compose audited building blocks via is and interface IERC20.",
        "lessons": [
          {
            "title": "Inheritance, Interfaces & Libraries",
            "overview": "Compose audited building blocks via is and interface IERC20.",
            "why": "Inheritance, Interfaces & Libraries is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Never reinvent ERC-20/721/Ownable—inherit OpenZeppelin Contracts.",
            "steps": [
              "Start with the core goal: Compose audited building blocks via is and interface IERC20.",
              "Study the standard syntax pattern (`interface ICounter { function count() external view returns (uint256); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Interacts with already-deployed external contracts cleanly.`).",
              "Avoid common pitfalls (Rolling custom token math or access control bugs from scratch), then try the Practice Exercise below before moving on."
            ],
            "syntax": "interface ICounter { function count() external view returns (uint256); }",
            "examples": [
              {
                "title": "Inheritance, Interfaces & Libraries — Simple Example",
                "lang": "Solidity",
                "code": "interface ICounter { function count() external view returns (uint256); }",
                "output": "Interacts with already-deployed external contracts cleanly.",
                "lineByLine": [
                  "Line 1 (`interface ICounter { function count() external view returns (uint256); }`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Never reinvent ERC-20/721/Ownable—inherit OpenZeppelin Contracts."
                ]
              }
            ],
            "useCases": [
              "Applying Inheritance, Interfaces & Libraries in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Rolling custom token math or access control bugs from scratch. Fix: Mark virtual/override explicitly when extending base functions."
            ],
            "bestPractices": [
              "Mark virtual/override explicitly when extending base functions."
            ],
            "recap": "Inheritance, Interfaces & Libraries lets you compose audited building blocks via is and interface ierc20 in Solidity. Key rule to remember: Mark virtual/override explicitly when extending base functions.",
            "practice": "Trusted library for standard audited ERC-20/AccessControl?",
            "solution": "OpenZeppelin Contracts"
          }
        ],
        "practicalTask": {
          "title": "Inheritance, Interfaces & Libraries Practice",
          "goal": "Experiment with Inheritance, Interfaces & Libraries in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Inheritance, Interfaces & Libraries behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "interface ICounter { function count() external view returns (uint256); }",
          "expected": "Interacts with already-deployed external contracts cleanly."
        },
        "quiz": [
          {
            "q": "In Solidity (Inheritance, Interfaces & Libraries), which practice should you follow to avoid common mistakes?",
            "options": [
              "Mark virtual/override explicitly when extending base functions.",
              "Rolling custom token math or access control bugs from scratch.",
              "Skip testing edge cases and assume defaults handle Inheritance, Interfaces & Libraries",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Mark virtual/override explicitly when extending base functions."
          }
        ]
      },
      {
        "title": "12. ERC-20 & ERC-721 Standards Overview",
        "summary": "Understand fungible tokens vs unique NFTs.",
        "lessons": [
          {
            "title": "ERC-20 & ERC-721 Standards Overview",
            "overview": "Understand fungible tokens vs unique NFTs.",
            "why": "ERC-20 & ERC-721 Standards Overview is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: approve + transferFrom enables smart contracts to spend tokens safely.",
            "steps": [
              "Start with the core goal: Understand fungible tokens vs unique NFTs.",
              "Study the standard syntax pattern (`// ERC-20: balanceOf, transfer, approve, transferFrom`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Interoperates automatically with every wallet and DEX.`).",
              "Avoid common pitfalls (Granting infinite approvals to untrusted contracts), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// ERC-20: balanceOf, transfer, approve, transferFrom",
            "examples": [
              {
                "title": "ERC-20 & ERC-721 Standards Overview — Simple Example",
                "lang": "Solidity",
                "code": "// ERC-20: balanceOf, transfer, approve, transferFrom\n// ERC-721: ownerOf(tokenId), tokenURI(tokenId)",
                "output": "Interoperates automatically with every wallet and DEX.",
                "lineByLine": [
                  "Line 1 (Comment): ERC-20: balanceOf, transfer, approve, transferFrom",
                  "Line 2 (Comment): ERC-721: ownerOf(tokenId), tokenURI(tokenId)",
                  "Key takeaway: approve + transferFrom enables smart contracts to spend tokens safely."
                ]
              }
            ],
            "useCases": [
              "Applying ERC-20 & ERC-721 Standards Overview in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Granting infinite approvals to untrusted contracts. Fix: Follow official EIP interfaces strictly."
            ],
            "bestPractices": [
              "Follow official EIP interfaces strictly."
            ],
            "recap": "ERC-20 & ERC-721 Standards Overview lets you understand fungible tokens vs unique nfts in Solidity. Key rule to remember: Follow official EIP interfaces strictly.",
            "practice": "Standard interface for unique NFTs?",
            "solution": "ERC-721"
          }
        ],
        "practicalTask": {
          "title": "ERC-20 & ERC-721 Standards Overview Practice",
          "goal": "Experiment with ERC-20 & ERC-721 Standards Overview in Solidity.",
          "steps": [
            "Read the lesson overview and trace how ERC-20 & ERC-721 Standards Overview behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// ERC-20: balanceOf, transfer, approve, transferFrom\n// ERC-721: ownerOf(tokenId), tokenURI(tokenId)",
          "expected": "Interoperates automatically with every wallet and DEX."
        },
        "quiz": [
          {
            "q": "In Solidity (ERC-20 & ERC-721 Standards Overview), which practice should you follow to avoid common mistakes?",
            "options": [
              "Follow official EIP interfaces strictly.",
              "Granting infinite approvals to untrusted contracts.",
              "Skip testing edge cases and assume defaults handle ERC-20 & ERC-721 Standards Overview",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Follow official EIP interfaces strictly."
          }
        ]
      },
      {
        "title": "13. Gas Optimization Patterns",
        "summary": "Pack small structs, cache storage reads in memory, and emit events.",
        "lessons": [
          {
            "title": "Gas Optimization Patterns",
            "overview": "Pack small structs, cache storage reads in memory, and emit events.",
            "why": "Gas Optimization Patterns is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Cold SLOAD costs ~2100 gas vs MLOAD ~3 gas!",
            "steps": [
              "Start with the core goal: Pack small structs, cache storage reads in memory, and emit events.",
              "Study the standard syntax pattern (`uint256 len = items.length; // cache storage length in memory!`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Avoids paying expensive SLOAD on every loop iteration.`).",
              "Avoid common pitfalls (Reading storage arrays' .length repeatedly inside a loop condition), then try the Practice Exercise below before moving on."
            ],
            "syntax": "uint256 len = items.length; // cache storage length in memory!",
            "examples": [
              {
                "title": "Gas Optimization Patterns — Simple Example",
                "lang": "Solidity",
                "code": "uint256 len = items.length; // cache storage length in memory!",
                "output": "Avoids paying expensive SLOAD on every loop iteration.",
                "lineByLine": [
                  "Line 1 (`uint256 len = items.length; // cache storage length in memory!`): Executes a core Solidity step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Cold SLOAD costs ~2100 gas vs MLOAD ~3 gas!"
                ]
              }
            ],
            "useCases": [
              "Applying Gas Optimization Patterns in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Reading storage arrays' .length repeatedly inside a loop condition. Fix: Pack smaller variables (uint128 + uint128) in adjacent struct slots."
            ],
            "bestPractices": [
              "Pack smaller variables (uint128 + uint128) in adjacent struct slots."
            ],
            "recap": "Gas Optimization Patterns lets you pack small structs, cache storage reads in memory, and emit events in Solidity. Key rule to remember: Pack smaller variables (uint128 + uint128) in adjacent struct slots.",
            "practice": "Why store historical logs in events instead of storage arrays?",
            "solution": "Event logs cost ~10x less gas than SSTORE storage."
          }
        ],
        "practicalTask": {
          "title": "Gas Optimization Patterns Practice",
          "goal": "Experiment with Gas Optimization Patterns in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Gas Optimization Patterns behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "uint256 len = items.length; // cache storage length in memory!",
          "expected": "Avoids paying expensive SLOAD on every loop iteration."
        },
        "quiz": [
          {
            "q": "In Solidity (Gas Optimization Patterns), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pack smaller variables (uint128 + uint128) in adjacent struct slots.",
              "Reading storage arrays' .length repeatedly inside a loop condition.",
              "Skip testing edge cases and assume defaults handle Gas Optimization Patterns",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pack smaller variables (uint128 + uint128) in adjacent struct slots."
          }
        ]
      },
      {
        "title": "14. Testing with Foundry / Hardhat",
        "summary": "Write fast unit and fuzz tests before touching any testnet.",
        "lessons": [
          {
            "title": "Testing with Foundry / Hardhat",
            "overview": "Write fast unit and fuzz tests before touching any testnet.",
            "why": "Testing with Foundry / Hardhat is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Fuzz testing finds edge inputs humans miss.",
            "steps": [
              "Start with the core goal: Write fast unit and fuzz tests before touching any testnet.",
              "Study the standard syntax pattern (`// forge test -> fuzz tests try thousands of random inputs!`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Catches overflow, auth, and edge-case bugs automatically.`).",
              "Avoid common pitfalls (Deploying straight to mainnet after only clicking 2 buttons in Remix), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// forge test -> fuzz tests try thousands of random inputs!",
            "examples": [
              {
                "title": "Testing with Foundry / Hardhat — Simple Example",
                "lang": "Solidity",
                "code": "// forge test -> fuzz tests try thousands of random inputs!\n// expectRevert checks invalid calls fail as expected",
                "output": "Catches overflow, auth, and edge-case bugs automatically.",
                "lineByLine": [
                  "Line 1 (Comment): forge test -> fuzz tests try thousands of random inputs!",
                  "Line 2 (Comment): expectRevert checks invalid calls fail as expected",
                  "Key takeaway: Fuzz testing finds edge inputs humans miss."
                ]
              }
            ],
            "useCases": [
              "Applying Testing with Foundry / Hardhat in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Deploying straight to mainnet after only clicking 2 buttons in Remix. Fix: Verify 100% of revert paths and invariant properties in Foundry/Hardhat."
            ],
            "bestPractices": [
              "Verify 100% of revert paths and invariant properties in Foundry/Hardhat."
            ],
            "recap": "Testing with Foundry / Hardhat lets you write fast unit and fuzz tests before touching any testnet in Solidity. Key rule to remember: Verify 100% of revert paths and invariant properties in Foundry/Hardhat.",
            "practice": "What do fuzz tests check automatically?",
            "solution": "Random edge inputs across thousands of runs."
          }
        ],
        "practicalTask": {
          "title": "Testing with Foundry / Hardhat Practice",
          "goal": "Experiment with Testing with Foundry / Hardhat in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Testing with Foundry / Hardhat behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// forge test -> fuzz tests try thousands of random inputs!\n// expectRevert checks invalid calls fail as expected",
          "expected": "Catches overflow, auth, and edge-case bugs automatically."
        },
        "quiz": [
          {
            "q": "In Solidity (Testing with Foundry / Hardhat), which practice should you follow to avoid common mistakes?",
            "options": [
              "Verify 100% of revert paths and invariant properties in Foundry/Hardhat.",
              "Deploying straight to mainnet after only clicking 2 buttons in Remix.",
              "Skip testing edge cases and assume defaults handle Testing with Foundry / Hardhat",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Verify 100% of revert paths and invariant properties in Foundry/Hardhat."
          }
        ]
      },
      {
        "title": "15. Security Checklist & Auditing Basics",
        "summary": "Defend against tx.origin phishing, oracle manipulation, and front-running.",
        "lessons": [
          {
            "title": "Security Checklist & Auditing Basics",
            "overview": "Defend against tx.origin phishing, oracle manipulation, and front-running.",
            "why": "Security Checklist & Auditing Basics is an essential building block in Solidity. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Never rely on spot DEX reserves as price oracles (vulnerable to flash loans!).",
            "steps": [
              "Start with the core goal: Defend against tx.origin phishing, oracle manipulation, and front-running.",
              "Study the standard syntax pattern (`// Always check msg.sender, NEVER tx.origin for authorization!`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Prevents phishing contracts from impersonating a user via tx.origin.`).",
              "Avoid common pitfalls (Using tx.origin == owner for auth checks), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Always check msg.sender, NEVER tx.origin for authorization!",
            "examples": [
              {
                "title": "Security Checklist & Auditing Basics — Simple Example",
                "lang": "Solidity",
                "code": "// Always check msg.sender, NEVER tx.origin for authorization!",
                "output": "Prevents phishing contracts from impersonating a user via tx.origin.",
                "lineByLine": [
                  "Line 1 (Comment): Always check msg.sender, NEVER tx.origin for authorization!",
                  "Key takeaway: Never rely on spot DEX reserves as price oracles (vulnerable to flash loans!)."
                ]
              }
            ],
            "useCases": [
              "Applying Security Checklist & Auditing Basics in day-to-day Solidity development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using tx.origin == owner for auth checks. Fix: Use Chainlink/TWAP oracles, multisig ownership, and formal audits for real funds."
            ],
            "bestPractices": [
              "Use Chainlink/TWAP oracles, multisig ownership, and formal audits for real funds."
            ],
            "recap": "Security Checklist & Auditing Basics lets you defend against tx.origin phishing, oracle manipulation, and front-running in Solidity. Key rule to remember: Use Chainlink/TWAP oracles, multisig ownership, and formal audits for real funds.",
            "practice": "Why never use tx.origin for auth?",
            "solution": "An intermediary malicious contract can inherit the victim's tx.origin."
          }
        ],
        "practicalTask": {
          "title": "Security Checklist & Auditing Basics Practice",
          "goal": "Experiment with Security Checklist & Auditing Basics in Solidity.",
          "steps": [
            "Read the lesson overview and trace how Security Checklist & Auditing Basics behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Always check msg.sender, NEVER tx.origin for authorization!",
          "expected": "Prevents phishing contracts from impersonating a user via tx.origin."
        },
        "quiz": [
          {
            "q": "In Solidity (Security Checklist & Auditing Basics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Chainlink/TWAP oracles, multisig ownership, and formal audits for real funds.",
              "Using tx.origin == owner for auth checks.",
              "Skip testing edge cases and assume defaults handle Security Checklist & Auditing Basics",
              "Copy code blindly without checking Solidity output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Chainlink/TWAP oracles, multisig ownership, and formal audits for real funds."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Voting Smart Contract with Hardhat/Foundry",
        "difficulty": "Intermediate",
        "description": "Write and unit-test a one-vote-per-address proposal contract.",
        "skills": [
          "Solidity 0.8+",
          "Mappings",
          "Events",
          "Testing"
        ],
        "requirements": [
          "Prevent double voting using mapping(address => bool).",
          "Emit VoteCast event."
        ],
        "setup": "Test in Remix IDE (browser) or Hardhat.",
        "plan": [
          "Write Proposal struct.",
          "Guard vote() with require(!hasVoted[msg.sender]).",
          "Write revert tests."
        ],
        "starterCode": "mapping(address => bool) public hasVoted;",
        "explanation": "Remix IDE lets you deploy and test Solidity right in your browser.",
        "expectedResult": "Verified tamper-resistant voting contract.",
        "extensions": [
          "Add voting deadline using block.timestamp."
        ]
      }
    ]
  },
  "fortran": {
    "id": "fortran",
    "title": "Fortran",
    "category": "Programming Languages",
    "difficulty": "Intermediate",
    "intro": "Modern Fortran (90/2008/2018) remains a powerhouse for high-performance scientific computing, climate modeling, and array-native numerical simulation.",
    "prerequisites": [
      "Basic algebra and loops"
    ],
    "outcomes": [
      "Always enforce implicit none for type safety",
      "Perform vectorized array arithmetic natively",
      "Write modular functions and subroutines"
    ],
    "modules": [
      {
        "title": "1. Fortran Setup & gfortran",
        "summary": "Compile high-speed numerical Fortran programs.",
        "lessons": [
          {
            "title": "Fortran Setup & gfortran",
            "overview": "Compile high-speed numerical Fortran programs.",
            "why": "Fortran Setup & gfortran is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Modern Fortran (90/2008/2018) powers weather, CFD, and HPC science.",
            "steps": [
              "Start with the core goal: Compile high-speed numerical Fortran programs.",
              "Study the standard syntax pattern (`program hello`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hello, Fortran!`).",
              "Avoid common pitfalls (Writing legacy fixed-form punch-card column rules (use free-form .f90!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program hello",
            "examples": [
              {
                "title": "Fortran Setup & gfortran — Simple Example",
                "lang": "Fortran",
                "code": "program hello\n  implicit none\n  print *, 'Hello, Fortran!'\nend program hello",
                "output": "Hello, Fortran!",
                "lineByLine": [
                  "Line 1 (`program hello`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print *, 'Hello, Fortran!'`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`end program hello`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Modern Fortran (90/2008/2018) powers weather, CFD, and HPC science."
                ]
              }
            ],
            "useCases": [
              "Applying Fortran Setup & gfortran in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing legacy fixed-form punch-card column rules (use free-form .f90!)."
            ],
            "bestPractices": [
              "Always compile with gfortran -Wall -Wextra -fcheck=all during dev."
            ],
            "recap": "Fortran Setup & gfortran lets you compile high-speed numerical fortran programs in Fortran. Key rule to remember: Always compile with gfortran -Wall -Wextra -fcheck=all during dev.",
            "practice": "File extension for modern free-form Fortran?",
            "solution": ".f90"
          }
        ],
        "practicalTask": {
          "title": "Fortran Setup & gfortran Practice",
          "goal": "Experiment with Fortran Setup & gfortran in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Fortran Setup & gfortran behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program hello\n  implicit none\n  print *, 'Hello, Fortran!'\nend program hello",
          "expected": "Hello, Fortran!"
        },
        "quiz": [
          {
            "q": "In Fortran (Fortran Setup & gfortran), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always compile with gfortran -Wall -Wextra -fcheck=all during dev.",
              "Writing legacy fixed-form punch-card column rules (use free-form .f90!).",
              "Skip testing edge cases and assume defaults handle Fortran Setup & gfortran",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always compile with gfortran -Wall -Wextra -fcheck=all during dev."
          }
        ]
      },
      {
        "title": "2. Variables, Types & Kind Precision",
        "summary": "Use implicit none and explicit real64 precision.",
        "lessons": [
          {
            "title": "Variables, Types & Kind Precision",
            "overview": "Use implicit none and explicit real64 precision.",
            "why": "Variables, Types & Kind Precision is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Default real is 32-bit (~7 digits); scientific simulations need real64 (~15 digits)!",
            "steps": [
              "Start with the core goal: Use implicit none and explicit real64 precision.",
              "Study the standard syntax pattern (`program prec`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`3.141592653589793`).",
              "Avoid common pitfalls (Writing double literals without _real64 suffix (truncates to 32-bit first!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program prec",
            "examples": [
              {
                "title": "Variables, Types & Kind Precision — Simple Example",
                "lang": "Fortran",
                "code": "program prec\n  use iso_fortran_env, only: real64\n  implicit none\n  real(real64) :: pi = 3.141592653589793_real64\n  print *, pi\nend program prec",
                "output": "3.141592653589793",
                "lineByLine": [
                  "Line 1 (`program prec`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`use iso_fortran_env, only: real64`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`real(real64) :: pi = 3.141592653589793_real64`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`print *, pi`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`end program prec`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Default real is 32-bit (~7 digits); scientific simulations need real64 (~15 digits)!"
                ]
              }
            ],
            "useCases": [
              "Applying Variables, Types & Kind Precision in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing double literals without _real64 suffix (truncates to 32-bit first!). Fix: Import int32/real64 from iso_fortran_env."
            ],
            "bestPractices": [
              "Import int32/real64 from iso_fortran_env."
            ],
            "recap": "Variables, Types & Kind Precision lets you use implicit none and explicit real64 precision in Fortran. Key rule to remember: Import int32/real64 from iso_fortran_env.",
            "practice": "Why append _real64 to floating literals?",
            "solution": "Keeps full 64-bit precision instead of rounding to 32-bit default real."
          }
        ],
        "practicalTask": {
          "title": "Variables, Types & Kind Precision Practice",
          "goal": "Experiment with Variables, Types & Kind Precision in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Variables, Types & Kind Precision behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program prec\n  use iso_fortran_env, only: real64\n  implicit none\n  real(real64) :: pi = 3.141592653589793_real64\n  print *, pi\nend program prec",
          "expected": "3.141592653589793"
        },
        "quiz": [
          {
            "q": "In Fortran (Variables, Types & Kind Precision), which practice should you follow to avoid common mistakes?",
            "options": [
              "Import int32/real64 from iso_fortran_env.",
              "Writing double literals without _real64 suffix (truncates to 32-bit first!).",
              "Skip testing edge cases and assume defaults handle Variables, Types & Kind Precision",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Import int32/real64 from iso_fortran_env."
          }
        ]
      },
      {
        "title": "3. Control Flow: IF, SELECT CASE",
        "summary": "Branch cleanly with named blocks and SELECT CASE.",
        "lessons": [
          {
            "title": "Control Flow: IF, SELECT CASE",
            "overview": "Branch cleanly with named blocks and SELECT CASE.",
            "why": "Control Flow: IF, SELECT CASE is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Always pair end if / end do cleanly.",
            "steps": [
              "Start with the core goal: Branch cleanly with named blocks and SELECT CASE.",
              "Study the standard syntax pattern (`program branch`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Honors`).",
              "Avoid common pitfalls (Using single = instead of == for equality), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program branch",
            "examples": [
              {
                "title": "Control Flow: IF, SELECT CASE — Simple Example",
                "lang": "Fortran",
                "code": "program branch\n  implicit none\n  integer :: score = 85\n  if (score >= 80) then\n    print *, 'Honors'\n  else\n    print *, 'Pass'\n  end if\nend program branch",
                "output": "Honors",
                "lineByLine": [
                  "Line 1 (`program branch`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`integer :: score = 85`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`if (score >= 80) then`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 5 (`print *, 'Honors'`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`else`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Key takeaway: Always pair end if / end do cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Control Flow: IF, SELECT CASE in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Using single = instead of == for equality."
            ],
            "bestPractices": [
              "Use /= for not-equal."
            ],
            "recap": "Control Flow: IF, SELECT CASE lets you branch cleanly with named blocks and select case in Fortran. Key rule to remember: Use /= for not-equal.",
            "practice": "Not-equal operator in Fortran?",
            "solution": "/="
          }
        ],
        "practicalTask": {
          "title": "Control Flow: IF, SELECT CASE Practice",
          "goal": "Experiment with Control Flow: IF, SELECT CASE in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Control Flow: IF, SELECT CASE behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program branch\n  implicit none\n  integer :: score = 85\n  if (score >= 80) then\n    print *, 'Honors'\n  else\n    print *, 'Pass'\n  end if\nend program branch",
          "expected": "Honors"
        },
        "quiz": [
          {
            "q": "In Fortran (Control Flow: IF, SELECT CASE), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use /= for not-equal.",
              "Using single = instead of == for equality.",
              "Skip testing edge cases and assume defaults handle Control Flow: IF, SELECT CASE",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use /= for not-equal."
          }
        ]
      },
      {
        "title": "4. DO Loops & Array Slicing",
        "summary": "Write fast counted loops and concise slice expressions.",
        "lessons": [
          {
            "title": "DO Loops & Array Slicing",
            "overview": "Write fast counted loops and concise slice expressions.",
            "why": "DO Loops & Array Slicing is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: 1-based indexing matches mathematical matrix notation.",
            "steps": [
              "Start with the core goal: Write fast counted loops and concise slice expressions.",
              "Study the standard syntax pattern (`program loops`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1`).",
              "Avoid common pitfalls (Assuming arrays start at index 0 like C (default starts at 1!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program loops",
            "examples": [
              {
                "title": "DO Loops & Array Slicing — Simple Example",
                "lang": "Fortran",
                "code": "program loops\n  implicit none\n  integer :: i\n  do i = 1, 5\n    print *, i * i\n  end do\nend program loops",
                "output": "1\n4\n9\n16\n25",
                "lineByLine": [
                  "Line 1 (`program loops`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`integer :: i`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`do i = 1, 5`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`print *, i * i`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`end do`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 1-based indexing matches mathematical matrix notation."
                ]
              }
            ],
            "useCases": [
              "Applying DO Loops & Array Slicing in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Assuming arrays start at index 0 like C (default starts at 1!). Fix: Use do concurrent for independent parallelizable iterations."
            ],
            "bestPractices": [
              "Use do concurrent for independent parallelizable iterations."
            ],
            "recap": "DO Loops & Array Slicing lets you write fast counted loops and concise slice expressions in Fortran. Key rule to remember: Use do concurrent for independent parallelizable iterations.",
            "practice": "Loop backwards 5 to 1 in steps of -1.",
            "solution": "do i = 5, 1, -1"
          }
        ],
        "practicalTask": {
          "title": "DO Loops & Array Slicing Practice",
          "goal": "Experiment with DO Loops & Array Slicing in Fortran.",
          "steps": [
            "Read the lesson overview and trace how DO Loops & Array Slicing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program loops\n  implicit none\n  integer :: i\n  do i = 1, 5\n    print *, i * i\n  end do\nend program loops",
          "expected": "1\n4\n9\n16\n25"
        },
        "quiz": [
          {
            "q": "In Fortran (DO Loops & Array Slicing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use do concurrent for independent parallelizable iterations.",
              "Assuming arrays start at index 0 like C (default starts at 1!).",
              "Skip testing edge cases and assume defaults handle DO Loops & Array Slicing",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use do concurrent for independent parallelizable iterations."
          }
        ]
      },
      {
        "title": "5. Whole-Array Math & Intrinsics",
        "summary": "Use vectorized operations, sum(), dot_product(), and matmul().",
        "lessons": [
          {
            "title": "implicit none, Array Operations & Modules",
            "overview": "Fortran handles whole-array math natively (c = a + b) and supports fast vectorization.",
            "why": "Physics, aerospace, and weather models achieve peak supercomputer throughput in Fortran.",
            "steps": [
              "Start every program/module with implicit none.",
              "Declare types cleanly: real :: x, integer :: n.",
              "Compile with gfortran -O2 main.f90."
            ],
            "syntax": "program demo\n  implicit none\n  real :: a(3) = [1.0, 2.0, 3.0]\n  print *, sum(a)\nend program demo",
            "examples": [
              {
                "title": "Vector Dot Product & Mean",
                "lang": "Fortran 90+",
                "code": "program stats\n  implicit none\n  real :: temps(4) = [22.5, 24.0, 21.5, 26.0]\n  real :: avg\n  avg = sum(temps) / size(temps)\n  print '(A, F5.2)', 'Average temp: ', avg\nend program stats",
                "output": "Average temp: 23.50",
                "lineByLine": [
                  "sum() and size() are built-in array intrinsics.",
                  "implicit none catches misspelled variable names."
                ]
              }
            ],
            "useCases": [
              "Applying implicit none, Array Operations & Modules in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Omitting implicit none, causing variables starting with I–N to default silently to integers. Fix: Place reusable procedures inside module ... contains blocks."
            ],
            "bestPractices": [
              "Place reusable procedures inside module ... contains blocks."
            ],
            "recap": "Modern Fortran offers clean whole-array intrinsics and high numerical speed.",
            "practice": "Write a Fortran snippet squaring all elements of integer :: v(3) = [2, 3, 4].",
            "solution": "v = v ** 2 ! produces [4, 9, 16]"
          }
        ],
        "practicalTask": {
          "title": "Whole-Array Math & Intrinsics Mini-Task",
          "goal": "Practice Whole-Array Math & Intrinsics in Fortran.",
          "steps": [
            "Read the lesson overview and trace how implicit none, Array Operations & Modules behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program stats\n  implicit none\n  real :: temps(4) = [22.5, 24.0, 21.5, 26.0]\n  real :: avg\n  avg = sum(temps) / size(temps)\n  print '(A, F5.2)', 'Average temp: ', avg\nend program stats",
          "expected": "Average temp: 23.50"
        },
        "quiz": [
          {
            "q": "In Fortran (Whole-Array Math & Intrinsics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Place reusable procedures inside module ... contains blocks.",
              "Omitting implicit none, causing variables starting with I–N to default silently to integers.",
              "Skip testing edge cases and assume defaults handle Whole-Array Math & Intrinsics",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Place reusable procedures inside module ... contains blocks."
          }
        ]
      },
      {
        "title": "6. Allocatable Dynamic Arrays",
        "summary": "Allocate runtime-sized arrays cleanly and avoid stack overflows.",
        "lessons": [
          {
            "title": "Allocatable Dynamic Arrays",
            "overview": "Allocate runtime-sized arrays cleanly and avoid stack overflows.",
            "why": "Allocatable Dynamic Arrays is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Allocatable local arrays auto-deallocate cleanly when leaving scope in Fortran 95+!",
            "steps": [
              "Start with the core goal: Allocate runtime-sized arrays cleanly and avoid stack overflows.",
              "Study the standard syntax pattern (`program dyn`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`6.0`).",
              "Avoid common pitfalls (Putting huge 100MB fixed arrays on the stack), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program dyn",
            "examples": [
              {
                "title": "Allocatable Dynamic Arrays — Simple Example",
                "lang": "Fortran",
                "code": "program dyn\n  implicit none\n  real, allocatable :: v(:)\n  allocate(v(3))\n  v = [1.0, 2.0, 3.0]\n  print *, sum(v)\nend program dyn",
                "output": "6.0",
                "lineByLine": [
                  "Line 1 (`program dyn`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`real, allocatable :: v(:)`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`allocate(v(3))`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`v = [1.0, 2.0, 3.0]`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`print *, sum(v)`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Allocatable local arrays auto-deallocate cleanly when leaving scope in Fortran 95+!"
                ]
              }
            ],
            "useCases": [
              "Applying Allocatable Dynamic Arrays in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Putting huge 100MB fixed arrays on the stack. Fix: Check allocated(v) before reallocating."
            ],
            "bestPractices": [
              "Check allocated(v) before reallocating."
            ],
            "recap": "Allocatable Dynamic Arrays lets you allocate runtime-sized arrays cleanly and avoid stack overflows in Fortran. Key rule to remember: Check allocated(v) before reallocating.",
            "practice": "Declare a dynamic 2D real matrix.",
            "solution": "real, allocatable :: mat(:,:)"
          }
        ],
        "practicalTask": {
          "title": "Allocatable Dynamic Arrays Practice",
          "goal": "Experiment with Allocatable Dynamic Arrays in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Allocatable Dynamic Arrays behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program dyn\n  implicit none\n  real, allocatable :: v(:)\n  allocate(v(3))\n  v = [1.0, 2.0, 3.0]\n  print *, sum(v)\nend program dyn",
          "expected": "6.0"
        },
        "quiz": [
          {
            "q": "In Fortran (Allocatable Dynamic Arrays), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check allocated(v) before reallocating.",
              "Putting huge 100MB fixed arrays on the stack.",
              "Skip testing edge cases and assume defaults handle Allocatable Dynamic Arrays",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check allocated(v) before reallocating."
          }
        ]
      },
      {
        "title": "7. WHERE, FORALL & Masking",
        "summary": "Apply conditional updates across entire arrays in one statement.",
        "lessons": [
          {
            "title": "WHERE, FORALL & Masking",
            "overview": "Apply conditional updates across entire arrays in one statement.",
            "why": "WHERE, FORALL & Masking is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Clamps negative values cleanly without writing explicit if/do loops.",
            "steps": [
              "Start with the core goal: Apply conditional updates across entire arrays in one statement.",
              "Study the standard syntax pattern (`program mask`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`0 5 0 8`).",
              "Avoid common pitfalls (Mutating indices awkwardly inside manual loops when WHERE expresses it directly), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program mask",
            "examples": [
              {
                "title": "WHERE, FORALL & Masking — Simple Example",
                "lang": "Fortran",
                "code": "program mask\n  implicit none\n  integer :: a(4) = [-2, 5, -1, 8]\n  where (a < 0) a = 0\n  print *, a\nend program mask",
                "output": "0 5 0 8",
                "lineByLine": [
                  "Line 1 (`program mask`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`integer :: a(4) = [-2, 5, -1, 8]`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`where (a < 0) a = 0`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`print *, a`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`end program mask`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Clamps negative values cleanly without writing explicit if/do loops."
                ]
              }
            ],
            "useCases": [
              "Applying WHERE, FORALL & Masking in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Mutating indices awkwardly inside manual loops when WHERE expresses it directly. Fix: Combine WHERE with ELSEWHERE cleanly."
            ],
            "bestPractices": [
              "Combine WHERE with ELSEWHERE cleanly."
            ],
            "recap": "WHERE, FORALL & Masking lets you apply conditional updates across entire arrays in one statement in Fortran. Key rule to remember: Combine WHERE with ELSEWHERE cleanly.",
            "practice": "Replace values > 100 with 100 using where.",
            "solution": "where (a > 100) a = 100"
          }
        ],
        "practicalTask": {
          "title": "WHERE, FORALL & Masking Practice",
          "goal": "Experiment with WHERE, FORALL & Masking in Fortran.",
          "steps": [
            "Read the lesson overview and trace how WHERE, FORALL & Masking behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program mask\n  implicit none\n  integer :: a(4) = [-2, 5, -1, 8]\n  where (a < 0) a = 0\n  print *, a\nend program mask",
          "expected": "0 5 0 8"
        },
        "quiz": [
          {
            "q": "In Fortran (WHERE, FORALL & Masking), which practice should you follow to avoid common mistakes?",
            "options": [
              "Combine WHERE with ELSEWHERE cleanly.",
              "Mutating indices awkwardly inside manual loops when WHERE expresses it directly.",
              "Skip testing edge cases and assume defaults handle WHERE, FORALL & Masking",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Combine WHERE with ELSEWHERE cleanly."
          }
        ]
      },
      {
        "title": "8. Functions & Subroutines",
        "summary": "Separate pure value-returning functions from multi-output subroutines.",
        "lessons": [
          {
            "title": "Functions & Subroutines",
            "overview": "Separate pure value-returning functions from multi-output subroutines.",
            "why": "Functions & Subroutines is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: intent(in), intent(out), intent(inout) catch accidental argument mutations at compile time!",
            "steps": [
              "Start with the core goal: Separate pure value-returning functions from multi-output subroutines.",
              "Study the standard syntax pattern (`program procs`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`36`).",
              "Avoid common pitfalls (Omitting intent(...) on parameters), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program procs",
            "examples": [
              {
                "title": "Functions & Subroutines — Simple Example",
                "lang": "Fortran",
                "code": "program procs\n  implicit none\n  print *, sq(6)\ncontains\n  integer function sq(x)\n    integer, intent(in) :: x\n    sq = x * x\n  end function sq\nend program procs",
                "output": "36",
                "lineByLine": [
                  "Line 1 (`program procs`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print *, sq(6)`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`contains`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`integer function sq(x)`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`integer, intent(in) :: x`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: intent(in), intent(out), intent(inout) catch accidental argument mutations at compile time!"
                ]
              }
            ],
            "useCases": [
              "Applying Functions & Subroutines in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Omitting intent(...) on parameters. Fix: Always specify intent(in/out/inout) on every dummy argument."
            ],
            "bestPractices": [
              "Always specify intent(in/out/inout) on every dummy argument."
            ],
            "recap": "Functions & Subroutines lets you separate pure value-returning functions from multi-output subroutines in Fortran. Key rule to remember: Always specify intent(in/out/inout) on every dummy argument.",
            "practice": "Keyword preventing a function from modifying an input argument?",
            "solution": "intent(in)"
          }
        ],
        "practicalTask": {
          "title": "Functions & Subroutines Practice",
          "goal": "Experiment with Functions & Subroutines in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Functions & Subroutines behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program procs\n  implicit none\n  print *, sq(6)\ncontains\n  integer function sq(x)\n    integer, intent(in) :: x\n    sq = x * x\n  end function sq\nend program procs",
          "expected": "36"
        },
        "quiz": [
          {
            "q": "In Fortran (Functions & Subroutines), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always specify intent(in/out/inout) on every dummy argument.",
              "Omitting intent(...) on parameters.",
              "Skip testing edge cases and assume defaults handle Functions & Subroutines",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always specify intent(in/out/inout) on every dummy argument."
          }
        ]
      },
      {
        "title": "9. Modules & Encapsulation",
        "summary": "Group types, constants, and procedures inside reusable modules.",
        "lessons": [
          {
            "title": "Modules & Encapsulation",
            "overview": "Group types, constants, and procedures inside reusable modules.",
            "why": "Modules & Encapsulation is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Compilers verify module procedure argument types automatically!",
            "steps": [
              "Start with the core goal: Group types, constants, and procedures inside reusable modules.",
              "Study the standard syntax pattern (`module math_mod`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Exports cube() cleanly while keeping helpers private.`).",
              "Avoid common pitfalls (Writing standalone external subroutines with zero interface checking), then try the Practice Exercise below before moving on."
            ],
            "syntax": "module math_mod",
            "examples": [
              {
                "title": "Modules & Encapsulation — Simple Example",
                "lang": "Fortran",
                "code": "module math_mod\n  implicit none\n  private\n  public :: cube\ncontains\n  pure integer function cube(n)\n    integer, intent(in) :: n\n    cube = n**3\n  end function cube\nend module math_mod",
                "output": "Exports cube() cleanly while keeping helpers private.",
                "lineByLine": [
                  "Line 1 (`module math_mod`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`private`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`public :: cube`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`contains`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`pure integer function cube(n)`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Compilers verify module procedure argument types automatically!"
                ]
              }
            ],
            "useCases": [
              "Applying Modules & Encapsulation in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Writing standalone external subroutines with zero interface checking. Fix: Use 'private' default in modules and explicitly mark public exports."
            ],
            "bestPractices": [
              "Use 'private' default in modules and explicitly mark public exports."
            ],
            "recap": "Modules & Encapsulation lets you group types, constants, and procedures inside reusable modules in Fortran. Key rule to remember: Use 'private' default in modules and explicitly mark public exports.",
            "practice": "Keyword marking side-effect-free Fortran functions?",
            "solution": "pure"
          }
        ],
        "practicalTask": {
          "title": "Modules & Encapsulation Practice",
          "goal": "Experiment with Modules & Encapsulation in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Modules & Encapsulation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "module math_mod\n  implicit none\n  private\n  public :: cube\ncontains\n  pure integer function cube(n)\n    integer, intent(in) :: n\n    cube = n**3\n  end function cube\nend module math_mod",
          "expected": "Exports cube() cleanly while keeping helpers private."
        },
        "quiz": [
          {
            "q": "In Fortran (Modules & Encapsulation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'private' default in modules and explicitly mark public exports.",
              "Writing standalone external subroutines with zero interface checking.",
              "Skip testing edge cases and assume defaults handle Modules & Encapsulation",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'private' default in modules and explicitly mark public exports."
          }
        ]
      },
      {
        "title": "10. Derived Types (Structs) & Methods",
        "summary": "Model particles, grids, and objects with type definitions.",
        "lessons": [
          {
            "title": "Derived Types (Structs) & Methods",
            "overview": "Model particles, grids, and objects with type definitions.",
            "why": "Derived Types (Structs) & Methods is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Fortran uses % (percent) to access struct members: p%x.",
            "steps": [
              "Start with the core goal: Model particles, grids, and objects with type definitions.",
              "Study the standard syntax pattern (`program struct_demo`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1.5 2.5`).",
              "Avoid common pitfalls (Trying to use p.x instead of p%x), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program struct_demo",
            "examples": [
              {
                "title": "Derived Types (Structs) & Methods — Simple Example",
                "lang": "Fortran",
                "code": "program struct_demo\n  implicit none\n  type :: Point\n    real :: x, y\n  end type Point\n  type(Point) :: p = Point(1.5, 2.5)\n  print *, p%x, p%y\nend program struct_demo",
                "output": "1.5 2.5",
                "lineByLine": [
                  "Line 1 (`program struct_demo`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`type :: Point`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`real :: x, y`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`end type Point`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`type(Point) :: p = Point(1.5, 2.5)`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Fortran uses % (percent) to access struct members: p%x."
                ]
              }
            ],
            "useCases": [
              "Applying Derived Types (Structs) & Methods in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Trying to use p.x instead of p%x."
            ],
            "bestPractices": [
              "Keep related simulation state bundled in derived types."
            ],
            "recap": "Derived Types (Structs) & Methods lets you model particles, grids, and objects with type definitions in Fortran. Key rule to remember: Keep related simulation state bundled in derived types.",
            "practice": "Access field 'y' on derived type p.",
            "solution": "p%y"
          }
        ],
        "practicalTask": {
          "title": "Derived Types (Structs) & Methods Practice",
          "goal": "Experiment with Derived Types (Structs) & Methods in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Derived Types (Structs) & Methods behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program struct_demo\n  implicit none\n  type :: Point\n    real :: x, y\n  end type Point\n  type(Point) :: p = Point(1.5, 2.5)\n  print *, p%x, p%y\nend program struct_demo",
          "expected": "1.5 2.5"
        },
        "quiz": [
          {
            "q": "In Fortran (Derived Types (Structs) & Methods), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep related simulation state bundled in derived types.",
              "Trying to use p.x instead of p%x.",
              "Skip testing edge cases and assume defaults handle Derived Types (Structs) & Methods",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep related simulation state bundled in derived types."
          }
        ]
      },
      {
        "title": "11. File I/O & Formatted Output",
        "summary": "Read CSV/data files and format clean scientific tables.",
        "lessons": [
          {
            "title": "File I/O & Formatted Output",
            "overview": "Read CSV/data files and format clean scientific tables.",
            "why": "File I/O & Formatted Output is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Use newunit=u in open() so Fortran picks an unused unit number automatically!",
            "steps": [
              "Start with the core goal: Read CSV/data files and format clean scientific tables.",
              "Study the standard syntax pattern (`program fmt`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Energy =  12.35`).",
              "Avoid common pitfalls (Hardcoding unit numbers like open(unit=10) that collide across modules), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program fmt",
            "examples": [
              {
                "title": "File I/O & Formatted Output — Simple Example",
                "lang": "Fortran",
                "code": "program fmt\n  implicit none\n  print '(A, F6.2)', 'Energy = ', 12.3456\nend program fmt",
                "output": "Energy =  12.35",
                "lineByLine": [
                  "Line 1 (`program fmt`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print '(A, F6.2)', 'Energy = ', 12.3456`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`end program fmt`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Use newunit=u in open() so Fortran picks an unused unit number automatically!"
                ]
              }
            ],
            "useCases": [
              "Applying File I/O & Formatted Output in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Hardcoding unit numbers like open(unit=10) that collide across modules. Fix: Always check iostat=ios when opening or reading files."
            ],
            "bestPractices": [
              "Always check iostat=ios when opening or reading files."
            ],
            "recap": "File I/O & Formatted Output lets you read csv/data files and format clean scientific tables in Fortran. Key rule to remember: Always check iostat=ios when opening or reading files.",
            "practice": "Open file safely with automatic unit number.",
            "solution": "open(newunit=u, file='out.txt', status='replace')"
          }
        ],
        "practicalTask": {
          "title": "File I/O & Formatted Output Practice",
          "goal": "Experiment with File I/O & Formatted Output in Fortran.",
          "steps": [
            "Read the lesson overview and trace how File I/O & Formatted Output behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program fmt\n  implicit none\n  print '(A, F6.2)', 'Energy = ', 12.3456\nend program fmt",
          "expected": "Energy =  12.35"
        },
        "quiz": [
          {
            "q": "In Fortran (File I/O & Formatted Output), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always check iostat=ios when opening or reading files.",
              "Hardcoding unit numbers like open(unit=10) that collide across modules.",
              "Skip testing edge cases and assume defaults handle File I/O & Formatted Output",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always check iostat=ios when opening or reading files."
          }
        ]
      },
      {
        "title": "12. Memory Layout (Column-Major Speed)",
        "summary": "Order 2D loops inner-row, outer-column for 10x CPU cache speed!",
        "lessons": [
          {
            "title": "Memory Layout (Column-Major Speed)",
            "overview": "Order 2D loops inner-row, outer-column for 10x CPU cache speed!",
            "why": "Memory Layout (Column-Major Speed) is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Fortran stores columns contiguously in memory (opposite of C/Python row-major!).",
            "steps": [
              "Start with the core goal: Order 2D loops inner-row, outer-column for 10x CPU cache speed!.",
              "Study the standard syntax pattern (`program col_major`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`2`).",
              "Avoid common pitfalls (Looping row-first (outer i, inner j) on huge matrices, causing CPU cache misses), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program col_major",
            "examples": [
              {
                "title": "Memory Layout (Column-Major Speed) — Simple Example",
                "lang": "Fortran",
                "code": "program col_major\n  implicit none\n  integer :: a(3, 3), i, j\n  do j = 1, 3; do i = 1, 3; a(i, j) = i + j; end do; end do\n  print *, a(1, 1)\nend program col_major",
                "output": "2",
                "lineByLine": [
                  "Line 1 (`program col_major`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`integer :: a(3, 3), i, j`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`do j = 1, 3; do i = 1, 3; a(i, j) = i + j; end do; end do`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`print *, a(1, 1)`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`end program col_major`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Fortran stores columns contiguously in memory (opposite of C/Python row-major!)."
                ]
              }
            ],
            "useCases": [
              "Applying Memory Layout (Column-Major Speed) in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Looping row-first (outer i, inner j) on huge matrices, causing CPU cache misses. Fix: Keep the leftmost index (i) as the innermost loop!"
            ],
            "bestPractices": [
              "Keep the leftmost index (i) as the innermost loop!"
            ],
            "recap": "Memory Layout (Column-Major Speed) lets you order 2d loops inner-row, outer-column for 10x cpu cache speed! in Fortran. Key rule to remember: Keep the leftmost index (i) as the innermost loop!",
            "practice": "Which index varies fastest in Fortran memory?",
            "solution": "The leftmost (first) index"
          }
        ],
        "practicalTask": {
          "title": "Memory Layout (Column-Major Speed) Practice",
          "goal": "Experiment with Memory Layout (Column-Major Speed) in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Memory Layout (Column-Major Speed) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program col_major\n  implicit none\n  integer :: a(3, 3), i, j\n  do j = 1, 3; do i = 1, 3; a(i, j) = i + j; end do; end do\n  print *, a(1, 1)\nend program col_major",
          "expected": "2"
        },
        "quiz": [
          {
            "q": "In Fortran (Memory Layout (Column-Major Speed)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep the leftmost index (i) as the innermost loop!",
              "Looping row-first (outer i, inner j) on huge matrices, causing CPU cache misses.",
              "Skip testing edge cases and assume defaults handle Memory Layout (Column-Major Speed)",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep the leftmost index (i) as the innermost loop!"
          }
        ]
      },
      {
        "title": "13. Numerical Methods (ODE / Integration)",
        "summary": "Implement trapezoid integration and Euler/RK4 steps cleanly.",
        "lessons": [
          {
            "title": "Numerical Methods (ODE / Integration)",
            "overview": "Implement trapezoid integration and Euler/RK4 steps cleanly.",
            "why": "Numerical Methods (ODE / Integration) is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: Whole-array formulas + real64 make scientific quadrature simple and fast.",
            "steps": [
              "Start with the core goal: Implement trapezoid integration and Euler/RK4 steps cleanly.",
              "Study the standard syntax pattern (`program trap`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`~0.3334 (integral of x^2 from 0 to 1)`).",
              "Avoid common pitfalls (Summing tiny increments onto a huge 32-bit float (catastrophic cancellation)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "program trap",
            "examples": [
              {
                "title": "Numerical Methods (ODE / Integration) — Simple Example",
                "lang": "Fortran",
                "code": "program trap\n  use iso_fortran_env, only: real64\n  implicit none\n  integer :: i, n = 100\n  real(real64) :: dx, s, x\n  dx = 1.0_real64 / n; s = 0.0_real64\n  do i = 1, n-1; x = i*dx; s = s + x*x; end do\n  print '(F6.4)', dx * (0.5_real64 + s)\nend program trap",
                "output": "~0.3334 (integral of x^2 from 0 to 1)",
                "lineByLine": [
                  "Line 1 (`program trap`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`use iso_fortran_env, only: real64`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`implicit none`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`integer :: i, n = 100`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`real(real64) :: dx, s, x`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`dx = 1.0_real64 / n; s = 0.0_real64`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Whole-array formulas + real64 make scientific quadrature simple and fast."
                ]
              }
            ],
            "useCases": [
              "Applying Numerical Methods (ODE / Integration) in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Summing tiny increments onto a huge 32-bit float (catastrophic cancellation). Fix: Use real64 for cumulative sums."
            ],
            "bestPractices": [
              "Use real64 for cumulative sums."
            ],
            "recap": "Numerical Methods (ODE / Integration) lets you implement trapezoid integration and euler/rk4 steps cleanly in Fortran. Key rule to remember: Use real64 for cumulative sums.",
            "practice": "Exact integral of x^2 from 0 to 1?",
            "solution": "1/3 (~0.3333)"
          }
        ],
        "practicalTask": {
          "title": "Numerical Methods (ODE / Integration) Practice",
          "goal": "Experiment with Numerical Methods (ODE / Integration) in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Numerical Methods (ODE / Integration) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "program trap\n  use iso_fortran_env, only: real64\n  implicit none\n  integer :: i, n = 100\n  real(real64) :: dx, s, x\n  dx = 1.0_real64 / n; s = 0.0_real64\n  do i = 1, n-1; x = i*dx; s = s + x*x; end do\n  print '(F6.4)', dx * (0.5_real64 + s)\nend program trap",
          "expected": "~0.3334 (integral of x^2 from 0 to 1)"
        },
        "quiz": [
          {
            "q": "In Fortran (Numerical Methods (ODE / Integration)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use real64 for cumulative sums.",
              "Summing tiny increments onto a huge 32-bit float (catastrophic cancellation).",
              "Skip testing edge cases and assume defaults handle Numerical Methods (ODE / Integration)",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use real64 for cumulative sums."
          }
        ]
      },
      {
        "title": "14. Parallel Computing (OpenMP & Coarrays)",
        "summary": "Scale loops across CPU cores with !$omp parallel do or Coarrays.",
        "lessons": [
          {
            "title": "Parallel Computing (OpenMP & Coarrays)",
            "overview": "Scale loops across CPU cores with !$omp parallel do or Coarrays.",
            "why": "Parallel Computing (OpenMP & Coarrays) is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: A single OpenMP directive parallelizes scientific loops across all CPU cores.",
            "steps": [
              "Start with the core goal: Scale loops across CPU cores with !$omp parallel do or Coarrays.",
              "Study the standard syntax pattern (`!$omp parallel do reduction(+:total)`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Compile with gfortran -fopenmp`).",
              "Avoid common pitfalls (Data race when two threads write to the same shared variable without reduction(+:total)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "!$omp parallel do reduction(+:total)",
            "examples": [
              {
                "title": "Parallel Computing (OpenMP & Coarrays) — Simple Example",
                "lang": "Fortran",
                "code": "!$omp parallel do reduction(+:total)\n! do i = 1, n; total = total + a(i); end do\nprint *, 'Compile with gfortran -fopenmp'",
                "output": "Compile with gfortran -fopenmp",
                "lineByLine": [
                  "Line 1 (`!$omp parallel do reduction(+:total)`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`! do i = 1, n; total = total + a(i); end do`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`print *, 'Compile with gfortran -fopenmp'`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: A single OpenMP directive parallelizes scientific loops across all CPU cores."
                ]
              }
            ],
            "useCases": [
              "Applying Parallel Computing (OpenMP & Coarrays) in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Data race when two threads write to the same shared variable without reduction(+:total). Fix: Use reduction(+:sum) for parallel accumulations."
            ],
            "bestPractices": [
              "Use reduction(+:sum) for parallel accumulations."
            ],
            "recap": "Parallel Computing (OpenMP & Coarrays) lets you scale loops across cpu cores with !$omp parallel do or coarrays in Fortran. Key rule to remember: Use reduction(+:sum) for parallel accumulations.",
            "practice": "OpenMP clause safely combining sums across threads?",
            "solution": "reduction(+:var)"
          }
        ],
        "practicalTask": {
          "title": "Parallel Computing (OpenMP & Coarrays) Practice",
          "goal": "Experiment with Parallel Computing (OpenMP & Coarrays) in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Parallel Computing (OpenMP & Coarrays) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "!$omp parallel do reduction(+:total)\n! do i = 1, n; total = total + a(i); end do\nprint *, 'Compile with gfortran -fopenmp'",
          "expected": "Compile with gfortran -fopenmp"
        },
        "quiz": [
          {
            "q": "In Fortran (Parallel Computing (OpenMP & Coarrays)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use reduction(+:sum) for parallel accumulations.",
              "Data race when two threads write to the same shared variable without reduction(+:total).",
              "Skip testing edge cases and assume defaults handle Parallel Computing (OpenMP & Coarrays)",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use reduction(+:sum) for parallel accumulations."
          }
        ]
      },
      {
        "title": "15. Interfacing Fortran with Python/C (f2py / iso_c_binding)",
        "summary": "Call ultra-fast Fortran kernels from Python NumPy or C.",
        "lessons": [
          {
            "title": "Interfacing Fortran with Python/C (f2py / iso_c_binding)",
            "overview": "Call ultra-fast Fortran kernels from Python NumPy or C.",
            "why": "Interfacing Fortran with Python/C (f2py / iso_c_binding) is an essential building block in Fortran. Mastering it helps you avoid common bugs, write clearer code, and prepare for intermediate projects. Specifically: SciPy and NumPy wrap battle-tested Fortran LAPACK/BLAS routines.",
            "steps": [
              "Start with the core goal: Call ultra-fast Fortran kernels from Python NumPy or C.",
              "Study the standard syntax pattern (`! use iso_c_binding, only: c_double, c_int`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`f2py -c -m fastmod fast.f90 exposes Fortran to Python`).",
              "Avoid common pitfalls (Rewriting working Fortran scientific solvers manually in slow Python loops), then try the Practice Exercise below before moving on."
            ],
            "syntax": "! use iso_c_binding, only: c_double, c_int",
            "examples": [
              {
                "title": "Interfacing Fortran with Python/C (f2py / iso_c_binding) — Simple Example",
                "lang": "Fortran",
                "code": "! use iso_c_binding, only: c_double, c_int\nprint *, 'f2py -c -m fastmod fast.f90 exposes Fortran to Python'",
                "output": "f2py -c -m fastmod fast.f90 exposes Fortran to Python",
                "lineByLine": [
                  "Line 1 (`! use iso_c_binding, only: c_double, c_int`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`print *, 'f2py -c -m fastmod fast.f90 exposes Fortran to Python'`): Executes a core Fortran step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: SciPy and NumPy wrap battle-tested Fortran LAPACK/BLAS routines."
                ]
              }
            ],
            "useCases": [
              "Applying Interfacing Fortran with Python/C (f2py / iso_c_binding) in day-to-day Fortran development",
              "Writing clear modular programs cleanly structured into reusable functions and data types",
              "Catching edge-case input errors early with disciplined types, bounds checks, and clean control flow"
            ],
            "commonErrors": [
              "Rewriting working Fortran scientific solvers manually in slow Python loops. Fix: Use bind(C) + iso_c_binding for portable C/Python interop."
            ],
            "bestPractices": [
              "Use bind(C) + iso_c_binding for portable C/Python interop."
            ],
            "recap": "Interfacing Fortran with Python/C (f2py / iso_c_binding) lets you call ultra-fast fortran kernels from python numpy or c in Fortran. Key rule to remember: Use bind(C) + iso_c_binding for portable C/Python interop.",
            "practice": "Standard Fortran module for C interoperability?",
            "solution": "iso_c_binding"
          }
        ],
        "practicalTask": {
          "title": "Interfacing Fortran with Python/C (f2py / iso_c_binding) Practice",
          "goal": "Experiment with Interfacing Fortran with Python/C (f2py / iso_c_binding) in Fortran.",
          "steps": [
            "Read the lesson overview and trace how Interfacing Fortran with Python/C (f2py / iso_c_binding) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "! use iso_c_binding, only: c_double, c_int\nprint *, 'f2py -c -m fastmod fast.f90 exposes Fortran to Python'",
          "expected": "f2py -c -m fastmod fast.f90 exposes Fortran to Python"
        },
        "quiz": [
          {
            "q": "In Fortran (Interfacing Fortran with Python/C (f2py / iso_c_binding)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use bind(C) + iso_c_binding for portable C/Python interop.",
              "Rewriting working Fortran scientific solvers manually in slow Python loops.",
              "Skip testing edge cases and assume defaults handle Interfacing Fortran with Python/C (f2py / iso_c_binding)",
              "Copy code blindly without checking Fortran output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use bind(C) + iso_c_binding for portable C/Python interop."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Projectile Trajectory Simulator in Fortran",
        "difficulty": "Intermediate",
        "description": "Simulate projectile motion over time steps and output (t, x, y) coordinates.",
        "skills": [
          "Fortran Modules",
          "Real Precision",
          "Do Loops"
        ],
        "requirements": [
          "Use implicit none and double precision (real(8)).",
          "Stop loop when height y < 0."
        ],
        "setup": "gfortran -Wall traj.f90 -o traj && ./traj",
        "plan": [
          "Read angle and velocity.",
          "Step dt = 0.1s in a do while loop.",
          "Print trajectory table."
        ],
        "starterCode": "do while (y >= 0.0d0)\n  t = t + dt\nend do",
        "explanation": "Fortran's trigonometric intrinsics use radians, so convert degrees via pi/180.",
        "expectedResult": "Accurate numerical simulation table.",
        "extensions": [
          "Add air drag force proportional to v^2."
        ]
      }
    ]
  }
});
