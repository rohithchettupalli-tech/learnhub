window.TECHSPACE_COURSES = window.TECHSPACE_COURSES || {};
Object.assign(window.TECHSPACE_COURSES, {
  "html": {
    "id": "html",
    "title": "HTML",
    "category": "Frontend Development",
    "difficulty": "Beginner",
    "intro": "HTML (HyperText Markup Language) is the structural backbone of every webpage. Learn semantic elements, links, media, accessible forms, and modern HTML5 document architecture.",
    "prerequisites": [
      "Any modern web browser",
      "A text editor or the Techspace Coding Playground"
    ],
    "outcomes": [
      "Structure clean, valid HTML5 documents with proper landmarks",
      "Build accessible navigation, tables, images, and validated forms",
      "Improve SEO and screen-reader usability with semantic tags"
    ],
    "modules": [
      {
        "title": "1. HTML Foundations & Document Structure",
        "summary": "Learn DOCTYPE, html/head/body landmarks, and metadata.",
        "lessons": [
          {
            "title": "What is HTML & Anatomy of a Page",
            "overview": "HTML is a markup language that uses tags to give meaning and structure to text, images, links, and interactive controls on the web.",
            "why": "Browsers read HTML to build the Document Object Model (DOM) and accessibility tree; without clean HTML, CSS styling and screen readers break down.",
            "steps": [
              "Start every file with <!DOCTYPE html> so the browser renders in standards mode.",
              "Wrap the document in <html lang=\"en\"> for language detection.",
              "Place page title, charset, and viewport inside <head>.",
              "Place visible content inside <body>."
            ],
            "syntax": "<!DOCTYPE html>\n<html lang=\"en\">\n  <head><meta charset=\"UTF-8\"><title>Page</title></head>\n  <body><h1>Hello</h1></body>\n</html>",
            "examples": [
              {
                "title": "Complete Minimal HTML5 Page",
                "lang": "HTML",
                "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Techspace Profile</title>\n</head>\n<body>\n  <h1>Asha Rao</h1>\n  <p>Aspiring Full-Stack Engineer building accessible web apps.</p>\n</body>\n</html>",
                "output": "Renders a bold top-level heading 'Asha Rao' above a paragraph, properly scaled on mobile screens.",
                "lineByLine": [
                  "<!DOCTYPE html> tells the browser to use modern HTML5 parsing.",
                  "<meta name=\"viewport\"...> prevents mobile browsers from zooming out desktop-width layouts.",
                  "<h1> defines the main page heading; <p> defines a paragraph."
                ]
              }
            ],
            "useCases": [
              "Landing pages and portfolios",
              "Email templates and documentation sites",
              "Web application shells for React/Next.js"
            ],
            "commonErrors": [
              "Forgetting closing tags like </p> or </h1> causing nested layout bugs.",
              "Missing viewport meta tag, making pages tiny on smartphones."
            ],
            "bestPractices": [
              "Use exactly one <h1> per page for clear document hierarchy.",
              "Always include lang=\"en\" on the <html> element."
            ],
            "recap": "HTML describes what content means using nested opening/closing tags inside <head> and <body>.",
            "practice": "Create an HTML5 document with your name as <h1>, a short bio in <p>, and an <h2> titled 'Skills'.",
            "solution": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>Bio</title></head>\n<body>\n  <h1>Ravi</h1>\n  <p>Computer Science student learning web development.</p>\n  <h2>Skills</h2>\n</body>\n</html>"
          },
          {
            "title": "Headings, Paragraphs, Lists & Links",
            "overview": "Organize readable content using heading levels h1–h6, ordered/unordered lists, and anchor hyperlinks.",
            "why": "Users scan pages by headings and lists, and hyperlinks connect pages across the web.",
            "steps": [
              "Use <h1> through <h6> in order without skipping levels.",
              "Use <ul> for bullet lists and <ol> for numbered steps.",
              "Use <a href=\"...\"> for navigation links."
            ],
            "syntax": "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">Visit</a>",
            "examples": [
              {
                "title": "Navigation List & External Link",
                "lang": "HTML",
                "code": "<h2>Learning Checklist</h2>\n<ol>\n  <li>Learn semantic tags</li>\n  <li>Style with CSS</li>\n</ol>\n<p>Read docs on <a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">MDN Web Docs</a>.</p>",
                "output": "Displays a numbered 1-2 list followed by a paragraph with a safe clickable link opening in a new tab.",
                "lineByLine": [
                  "<ol> creates an automatically numbered list with <li> items.",
                  "rel=\"noopener noreferrer\" prevents tab-nabbing security risks when using target=\"_blank\"."
                ]
              }
            ],
            "useCases": [
              "Navigation menus",
              "Documentation tables of contents",
              "Step-by-step tutorials"
            ],
            "commonErrors": [
              "Using <h1>–<h3> solely for font size instead of semantic hierarchy.",
              "Using generic 'Click here' link text instead of descriptive labels."
            ],
            "bestPractices": [
              "Write descriptive link text so screen readers know where the link goes."
            ],
            "recap": "Combine headings, lists, and descriptive <a> links to structure readable pages.",
            "practice": "Create an unordered list of 3 websites you use to learn coding with working <a> links.",
            "solution": "<ul>\n  <li><a href=\"https://developer.mozilla.org\">MDN</a></li>\n  <li><a href=\"https://github.com\">GitHub</a></li>\n  <li><a href=\"https://roadmap.sh\">roadmap.sh</a></li>\n</ul>"
          }
        ],
        "practicalTask": {
          "title": "HTML Foundations & Document Structure Mini-Task",
          "goal": "Practice HTML Foundations & Document Structure in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how What is HTML & Anatomy of a Page behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Techspace Profile</title>\n</head>\n<body>\n  <h1>Asha Rao</h1>\n  <p>Aspiring Full-Stack Engineer building accessible web apps.</p>\n</body>\n</html>",
          "expected": "Renders a bold top-level heading 'Asha Rao' above a paragraph, properly scaled on mobile screens."
        },
        "quiz": [
          {
            "q": "In HTML (HTML Foundations & Document Structure), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use exactly one <h1> per page for clear document hierarchy.",
              "Forgetting closing tags like </p> or </h1> causing nested layout bugs.",
              "Skip testing edge cases and assume defaults handle HTML Foundations & Document Structure",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use exactly one <h1> per page for clear document hierarchy."
          }
        ]
      },
      {
        "title": "2. Text Formatting & Inline Semantics",
        "summary": "Use <strong>, <em>, <code>, <pre>, and <blockquote> accurately.",
        "lessons": [
          {
            "title": "Emphasis, Code & Quotes",
            "overview": "HTML offers semantic inline tags like <strong> for importance, <em> for stress, and <code> for inline code.",
            "why": "Visual tags like <b> carry no screen-reader emphasis; semantic tags convey real meaning.",
            "steps": [
              "Start with the core goal: HTML offers semantic inline tags like <strong> for importance, <em> for stress, and <code> for inline code.",
              "Study the standard syntax pattern (`<p><strong>Note:</strong> Run <code>npm start</code>.</p>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays bold Tip and monospace Ctrl+S.`).",
              "Avoid common pitfalls (Using <br><br> repeatedly instead of separate <p> tags), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<p><strong>Note:</strong> Run <code>npm start</code>.</p>",
            "examples": [
              {
                "title": "Emphasis, Code & Quotes — Simple Example",
                "lang": "HTML",
                "code": "<p><strong>Tip:</strong> Save with <code>Ctrl+S</code>.</p>",
                "output": "Displays bold Tip and monospace Ctrl+S.",
                "lineByLine": [
                  "Line 1 (`<p><strong>Tip:</strong> Save with <code>Ctrl+S</code>.</p>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: <strong> marks importance semantically."
                ]
              }
            ],
            "useCases": [
              "Applying Emphasis, Code & Quotes in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using <br><br> repeatedly instead of separate <p> tags."
            ],
            "bestPractices": [
              "Let CSS handle visual spacing, not empty <br> tags."
            ],
            "recap": "Emphasis, Code & Quotes lets you html offers semantic inline tags like <strong> for importance, <em> for stress, and <code> for inline code in HTML. Key rule to remember: Let CSS handle visual spacing, not empty <br> tags.",
            "practice": "Write a paragraph marking 'Required' as strong.",
            "solution": "<p><strong>Required:</strong> Enter your email.</p>"
          }
        ],
        "practicalTask": {
          "title": "Text Formatting & Inline Semantics Mini-Task",
          "goal": "Practice Text Formatting & Inline Semantics in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Emphasis, Code & Quotes behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<p><strong>Tip:</strong> Save with <code>Ctrl+S</code>.</p>",
          "expected": "Displays bold Tip and monospace Ctrl+S."
        },
        "quiz": [
          {
            "q": "In HTML (Text Formatting & Inline Semantics), which practice should you follow to avoid common mistakes?",
            "options": [
              "Let CSS handle visual spacing, not empty <br> tags.",
              "Using <br><br> repeatedly instead of separate <p> tags.",
              "Skip testing edge cases and assume defaults handle Text Formatting & Inline Semantics",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Let CSS handle visual spacing, not empty <br> tags."
          }
        ]
      },
      {
        "title": "3. Links, Anchors & Relative Paths",
        "summary": "Link internal pages, page sections (#id), email, and external URLs safely.",
        "lessons": [
          {
            "title": "Absolute, Relative & Hash Links",
            "overview": "Relative paths (about.html) link pages in your site; #ids jump to headings on the same page.",
            "why": "Relative links keep your site working both locally and when deployed to GitHub Pages.",
            "steps": [
              "Start with the core goal: Relative paths (about.html) link pages in your site; #ids jump to headings on the same page.",
              "Study the standard syntax pattern (`<a href=\"#contact\">Jump to Contact</a>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Clickable Home page link and smooth in-page #skills anchor.`).",
              "Avoid common pitfalls (Starting internal links with '/' when hosted under a GitHub Pages subfolder), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<a href=\"#contact\">Jump to Contact</a>",
            "examples": [
              {
                "title": "Absolute, Relative & Hash Links — Simple Example",
                "lang": "HTML",
                "code": "<nav>\n  <a href=\"index.html\">Home</a> |\n  <a href=\"#skills\">Skills</a>\n</nav>",
                "output": "Clickable Home page link and smooth in-page #skills anchor.",
                "lineByLine": [
                  "Line 1 (`<nav>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<a href=\"index.html\">Home</a> |`): Executes a core HTML step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`<a href=\"#skills\">Skills</a>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`</nav>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: #skills scrolls directly to <section id=\"skills\">."
                ]
              }
            ],
            "useCases": [
              "Applying Absolute, Relative & Hash Links in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Starting internal links with '/' when hosted under a GitHub Pages subfolder. Fix: Use relative paths without leading slash for static multi-page sites."
            ],
            "bestPractices": [
              "Use relative paths without leading slash for static multi-page sites."
            ],
            "recap": "Absolute, Relative & Hash Links lets you relative paths (about.html) link pages in your site; #ids jump to headings on the same page in HTML. Key rule to remember: Use relative paths without leading slash for static multi-page sites.",
            "practice": "Link to projects.html cleanly.",
            "solution": "<a href=\"projects.html\">View Projects</a>"
          }
        ],
        "practicalTask": {
          "title": "Links, Anchors & Relative Paths Mini-Task",
          "goal": "Practice Links, Anchors & Relative Paths in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Absolute, Relative & Hash Links behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<nav>\n  <a href=\"index.html\">Home</a> |\n  <a href=\"#skills\">Skills</a>\n</nav>",
          "expected": "Clickable Home page link and smooth in-page #skills anchor."
        },
        "quiz": [
          {
            "q": "In HTML (Links, Anchors & Relative Paths), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use relative paths without leading slash for static multi-page sites.",
              "Starting internal links with '/' when hosted under a GitHub Pages subfolder.",
              "Skip testing edge cases and assume defaults handle Links, Anchors & Relative Paths",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use relative paths without leading slash for static multi-page sites."
          }
        ]
      },
      {
        "title": "4. Images, Alt Text & Responsive Media",
        "summary": "Embed crisp images with width/height attributes and meaningful alt descriptions.",
        "lessons": [
          {
            "title": "<img>, alt Text & <figure>",
            "overview": "The alt attribute describes an image for screen readers and displays if the image fails to load.",
            "why": "Good alt text makes visual content accessible and prevents layout jumps when width/height are set.",
            "steps": [
              "Start with the core goal: The alt attribute describes an image for screen readers and displays if the image fails to load.",
              "Study the standard syntax pattern (`<img src=\"logo.png\" alt=\"Techspace logo\" width=\"120\" height=\"40\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders image with caption and zero layout shift.`).",
              "Avoid common pitfalls (Omitting alt attributes completely), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<img src=\"logo.png\" alt=\"Techspace logo\" width=\"120\" height=\"40\">",
            "examples": [
              {
                "title": "<img>, alt Text & <figure> — Simple Example",
                "lang": "HTML",
                "code": "<figure>\n  <img src=\"chart.png\" alt=\"Monthly course progress chart\" width=\"400\" height=\"220\" loading=\"lazy\">\n  <figcaption>Weekly Progress</figcaption>\n</figure>",
                "output": "Renders image with caption and zero layout shift.",
                "lineByLine": [
                  "Line 1 (`<figure>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<img src=\"chart.png\" alt=\"Monthly course progress chart\" width=\"400\" height=\"220\" loading=\"lazy\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<figcaption>Weekly Progress</figcaption>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`</figure>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: alt=\"\" (empty) tells screen readers to skip purely decorative icons."
                ]
              }
            ],
            "useCases": [
              "Applying <img>, alt Text & <figure> in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Omitting alt attributes completely. Fix: Use <picture> or srcset for responsive image resolutions."
            ],
            "bestPractices": [
              "Use <picture> or srcset for responsive image resolutions."
            ],
            "recap": "<img>, alt Text & <figure> lets you the alt attribute describes an image for screen readers and displays if the image fails to load in HTML. Key rule to remember: Use <picture> or srcset for responsive image resolutions.",
            "practice": "Write an accessible <img> tag for a student avatar.",
            "solution": "<img src=\"avatar.jpg\" alt=\"Portrait of Asha\" width=\"64\" height=\"64\">"
          }
        ],
        "practicalTask": {
          "title": "Images, Alt Text & Responsive Media Mini-Task",
          "goal": "Practice Images, Alt Text & Responsive Media in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how <img>, alt Text & <figure> behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<figure>\n  <img src=\"chart.png\" alt=\"Monthly course progress chart\" width=\"400\" height=\"220\" loading=\"lazy\">\n  <figcaption>Weekly Progress</figcaption>\n</figure>",
          "expected": "Renders image with caption and zero layout shift."
        },
        "quiz": [
          {
            "q": "In HTML (Images, Alt Text & Responsive Media), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use <picture> or srcset for responsive image resolutions.",
              "Omitting alt attributes completely.",
              "Skip testing edge cases and assume defaults handle Images, Alt Text & Responsive Media",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use <picture> or srcset for responsive image resolutions."
          }
        ]
      },
      {
        "title": "5. Lists & Navigation Menus",
        "summary": "Structure bullet lists, numbered steps, and definition lists.",
        "lessons": [
          {
            "title": "<ul>, <ol> and <dl> Lists",
            "overview": "Use <ul> for unordered items, <ol> for ordered steps, and <dl>/<dt>/<dd> for term definitions.",
            "why": "Screen readers announce list item counts automatically when you use proper list tags.",
            "steps": [
              "Start with the core goal: Use <ul> for unordered items, <ol> for ordered steps, and <dl>/<dt>/<dd> for term definitions.",
              "Study the standard syntax pattern (`<ol><li>Open editor</li><li>Write HTML</li></ol>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`HTML`).",
              "Avoid common pitfalls (Placing <div> directly inside <ul> instead of <li>), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<ol><li>Open editor</li><li>Write HTML</li></ol>",
            "examples": [
              {
                "title": "<ul>, <ol> and <dl> Lists — Simple Example",
                "lang": "HTML",
                "code": "<dl>\n  <dt>HTML</dt><dd>Page structure</dd>\n  <dt>CSS</dt><dd>Visual styling</dd>\n</dl>",
                "output": "HTML\n  Page structure\nCSS\n  Visual styling",
                "lineByLine": [
                  "Line 1 (`<dl>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<dt>HTML</dt><dd>Page structure</dd>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<dt>CSS</dt><dd>Visual styling</dd>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`</dl>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: <dt> is term; <dd> is description."
                ]
              }
            ],
            "useCases": [
              "Applying <ul>, <ol> and <dl> Lists in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Placing <div> directly inside <ul> instead of <li>."
            ],
            "bestPractices": [
              "Direct children of <ul> and <ol> must always be <li>."
            ],
            "recap": "<ul>, <ol> and <dl> Lists lets you use <ul> for unordered items, <ol> for ordered steps, and <dl>/<dt>/<dd> for term definitions in HTML. Key rule to remember: Direct children of <ul> and <ol> must always be <li>.",
            "practice": "Create a 2-step numbered checklist.",
            "solution": "<ol><li>Plan layout</li><li>Test mobile</li></ol>"
          }
        ],
        "practicalTask": {
          "title": "Lists & Navigation Menus Mini-Task",
          "goal": "Practice Lists & Navigation Menus in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how <ul>, <ol> and <dl> Lists behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<dl>\n  <dt>HTML</dt><dd>Page structure</dd>\n  <dt>CSS</dt><dd>Visual styling</dd>\n</dl>",
          "expected": "HTML\n  Page structure\nCSS\n  Visual styling"
        },
        "quiz": [
          {
            "q": "In HTML (Lists & Navigation Menus), which practice should you follow to avoid common mistakes?",
            "options": [
              "Direct children of <ul> and <ol> must always be <li>.",
              "Placing <div> directly inside <ul> instead of <li>.",
              "Skip testing edge cases and assume defaults handle Lists & Navigation Menus",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Direct children of <ul> and <ol> must always be <li>."
          }
        ]
      },
      {
        "title": "6. Accessible HTML Tables",
        "summary": "Present tabular comparisons cleanly with thead, tbody, and scope.",
        "lessons": [
          {
            "title": "<table>, <thead>, <tbody> & scope",
            "overview": "Tables organize 2D data using <th> header cells with scope='col' or scope='row'.",
            "why": "Screen readers read column headers before each cell when scope is declared.",
            "steps": [
              "Start with the core goal: Tables organize 2D data using <th> header cells with scope='col' or scope='row'.",
              "Study the standard syntax pattern (`<table><thead><tr><th scope=\"col\">Name</th></tr></thead><tbody><tr><td>HTML</td></tr></tbody></table>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Clean 2-column headered table.`).",
              "Avoid common pitfalls (Using <table> for page layout instead of CSS Grid/Flexbox), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<table><thead><tr><th scope=\"col\">Name</th></tr></thead><tbody><tr><td>HTML</td></tr></tbody></table>",
            "examples": [
              {
                "title": "<table>, <thead>, <tbody> & scope — Simple Example",
                "lang": "HTML",
                "code": "<table>\n  <thead><tr><th scope=\"col\">Course</th><th scope=\"col\">Level</th></tr></thead>\n  <tbody><tr><td>HTML</td><td>Beginner</td></tr></tbody>\n</table>",
                "output": "Clean 2-column headered table.",
                "lineByLine": [
                  "Line 1 (`<table>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<thead><tr><th scope=\"col\">Course</th><th scope=\"col\">Level</th></tr></thead>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<tbody><tr><td>HTML</td><td>Beginner</td></tr></tbody>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`</table>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: scope='col' ties header cells to the column below."
                ]
              }
            ],
            "useCases": [
              "Applying <table>, <thead>, <tbody> & scope in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using <table> for page layout instead of CSS Grid/Flexbox."
            ],
            "bestPractices": [
              "Reserve <table> strictly for real tabular data."
            ],
            "recap": "<table>, <thead>, <tbody> & scope lets you tables organize 2d data using <th> header cells with scope='col' or scope='row' in HTML. Key rule to remember: Reserve <table> strictly for real tabular data.",
            "practice": "Add a second row for CSS / Beginner.",
            "solution": "<tr><td>CSS</td><td>Beginner</td></tr>"
          }
        ],
        "practicalTask": {
          "title": "Accessible HTML Tables Mini-Task",
          "goal": "Practice Accessible HTML Tables in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how <table>, <thead>, <tbody> & scope behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<table>\n  <thead><tr><th scope=\"col\">Course</th><th scope=\"col\">Level</th></tr></thead>\n  <tbody><tr><td>HTML</td><td>Beginner</td></tr></tbody>\n</table>",
          "expected": "Clean 2-column headered table."
        },
        "quiz": [
          {
            "q": "In HTML (Accessible HTML Tables), which practice should you follow to avoid common mistakes?",
            "options": [
              "Reserve <table> strictly for real tabular data.",
              "Using <table> for page layout instead of CSS Grid/Flexbox.",
              "Skip testing edge cases and assume defaults handle Accessible HTML Tables",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Reserve <table> strictly for real tabular data."
          }
        ]
      },
      {
        "title": "7. Semantic Landmarks & Page Layout",
        "summary": "Organize full web pages using header, nav, main, article, and footer.",
        "lessons": [
          {
            "title": "Semantic HTML5 Landmarks",
            "overview": "Semantic tags like <header>, <nav>, <main>, <article>, <section>, and <footer> describe the role of each region.",
            "why": "Search engines and assistive screen readers rely on landmarks to jump directly to navigation or main content instead of guessing generic <div> blocks.",
            "steps": [
              "Wrap top branding and nav in <header> and <nav>.",
              "Wrap the primary page body in a single <main>.",
              "Group self-contained posts in <article> and bottom metadata in <footer>."
            ],
            "syntax": "<header><nav>...</nav></header>\n<main><section>...</section></main>\n<footer>...</footer>",
            "examples": [
              {
                "title": "Semantic Blog Layout",
                "lang": "HTML",
                "code": "<header>\n  <nav aria-label=\"Main\"><a href=\"#posts\">Posts</a></nav>\n</header>\n<main>\n  <article>\n    <h1>Why Semantics Matter</h1>\n    <p>Screen readers can jump directly to main content.</p>\n  </article>\n</main>\n<footer><p>&copy; 2026 Techspace</p></footer>",
                "output": "Renders an accessible layout where assistive tech identifies banner, navigation, main, and contentinfo landmarks.",
                "lineByLine": [
                  "aria-label=\"Main\" distinguishes multiple <nav> elements.",
                  "<main> marks the unique primary content of the document."
                ]
              }
            ],
            "useCases": [
              "Applying Semantic HTML5 Landmarks in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using <div> with click handlers instead of <button> or <a>.",
              "Placing multiple <main> tags visibly on one page."
            ],
            "bestPractices": [
              "Reserve <div> for purely visual styling wrappers when no semantic tag fits."
            ],
            "recap": "Semantic landmarks improve accessibility, SEO, and code readability at zero runtime cost.",
            "practice": "Refactor a <div>-heavy header/content/footer snippet into <header>, <main>, and <footer>.",
            "solution": "<header><h1>Site</h1></header><main><p>Content</p></main><footer><small>2026</small></footer>"
          }
        ],
        "practicalTask": {
          "title": "Semantic Landmarks & Page Layout Mini-Task",
          "goal": "Practice Semantic Landmarks & Page Layout in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Semantic HTML5 Landmarks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<header>\n  <nav aria-label=\"Main\"><a href=\"#posts\">Posts</a></nav>\n</header>\n<main>\n  <article>\n    <h1>Why Semantics Matter</h1>\n    <p>Screen readers can jump directly to main content.</p>\n  </article>\n</main>\n<footer><p>&copy; 2026 Techspace</p></footer>",
          "expected": "Renders an accessible layout where assistive tech identifies banner, navigation, main, and contentinfo landmarks."
        },
        "quiz": [
          {
            "q": "In HTML (Semantic Landmarks & Page Layout), which practice should you follow to avoid common mistakes?",
            "options": [
              "Reserve <div> for purely visual styling wrappers when no semantic tag fits.",
              "Using <div> with click handlers instead of <button> or <a>.",
              "Skip testing edge cases and assume defaults handle Semantic Landmarks & Page Layout",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Reserve <div> for purely visual styling wrappers when no semantic tag fits."
          }
        ]
      },
      {
        "title": "8. HTML5 Forms & Input Types",
        "summary": "Collect text, email, numbers, dates, and selections cleanly.",
        "lessons": [
          {
            "title": "Accessible Forms & Native Validation",
            "overview": "HTML forms collect user input using <form>, <label>, <input>, <select>, and built-in validation attributes.",
            "why": "Proper <label for=\"...\"> associations let users click labels to focus inputs and allow screen readers to announce field purposes.",
            "steps": [
              "Give every input a matching <label for=\"id\">.",
              "Choose semantic input types: email, number, password, date.",
              "Add required, minlength, and pattern attributes for instant browser validation."
            ],
            "syntax": "<label for=\"email\">Email</label>\n<input id=\"email\" type=\"email\" required>",
            "examples": [
              {
                "title": "Registration Form with Built-In Validation",
                "lang": "HTML",
                "code": "<form action=\"/signup\" method=\"post\">\n  <label for=\"uname\">Username</label>\n  <input id=\"uname\" name=\"username\" type=\"text\" required minlength=\"3\">\n\n  <label for=\"uemail\">Email</label>\n  <input id=\"uemail\" name=\"email\" type=\"email\" required>\n\n  <button type=\"submit\">Create Account</button>\n</form>",
                "output": "Displays labeled inputs that automatically block submission if email format or minlength fails.",
                "lineByLine": [
                  "for=\"uname\" binds the label to id=\"uname\".",
                  "type=\"email\" triggers mobile @ keyboards and format checks."
                ]
              }
            ],
            "useCases": [
              "Applying Accessible Forms & Native Validation in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using placeholder text instead of a real <label>.",
              "Forgetting name attributes, causing fields to be omitted on submit."
            ],
            "bestPractices": [
              "Always pair client-side HTML validation with server-side validation."
            ],
            "recap": "Labels, semantic input types, and validation attributes make forms accessible and reliable.",
            "practice": "Build a contact form with Name (required), Email (type=email), and a Submit button.",
            "solution": "<form><label for=\"n\">Name</label><input id=\"n\" required><label for=\"e\">Email</label><input id=\"e\" type=\"email\" required><button type=\"submit\">Send</button></form>"
          }
        ],
        "practicalTask": {
          "title": "HTML5 Forms & Input Types Mini-Task",
          "goal": "Practice HTML5 Forms & Input Types in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Accessible Forms & Native Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<form action=\"/signup\" method=\"post\">\n  <label for=\"uname\">Username</label>\n  <input id=\"uname\" name=\"username\" type=\"text\" required minlength=\"3\">\n\n  <label for=\"uemail\">Email</label>\n  <input id=\"uemail\" name=\"email\" type=\"email\" required>\n\n  <button type=\"submit\">Create Account</button>\n</form>",
          "expected": "Displays labeled inputs that automatically block submission if email format or minlength fails."
        },
        "quiz": [
          {
            "q": "In HTML (HTML5 Forms & Input Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always pair client-side HTML validation with server-side validation.",
              "Using placeholder text instead of a real <label>.",
              "Skip testing edge cases and assume defaults handle HTML5 Forms & Input Types",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always pair client-side HTML validation with server-side validation."
          }
        ]
      },
      {
        "title": "9. Select, Radio, Checkboxes & Datalist",
        "summary": "Build rich multi-choice form controls with <fieldset> and <legend>.",
        "lessons": [
          {
            "title": "Grouping Radio & Checkbox Controls",
            "overview": "Wrap related radio buttons or checkboxes in <fieldset> with a <legend> prompt.",
            "why": "Giving radio buttons the same name attribute lets users select only one option cleanly.",
            "steps": [
              "Start with the core goal: Wrap related radio buttons or checkboxes in <fieldset> with a <legend> prompt.",
              "Study the standard syntax pattern (`<fieldset><legend>Level</legend><input type=\"radio\" id=\"b\" name=\"lvl\"><label for=\"b\">Beginner</label></fieldset>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Accessible dropdown labeled 'Track'.`).",
              "Avoid common pitfalls (Using different name attributes on radio buttons of the same group), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<fieldset><legend>Level</legend><input type=\"radio\" id=\"b\" name=\"lvl\"><label for=\"b\">Beginner</label></fieldset>",
            "examples": [
              {
                "title": "Grouping Radio & Checkbox Controls — Simple Example",
                "lang": "HTML",
                "code": "<label for=\"track\">Track</label>\n<select id=\"track\" name=\"track\">\n  <option value=\"fe\">Frontend</option>\n  <option value=\"be\">Backend</option>\n</select>",
                "output": "Accessible dropdown labeled 'Track'.",
                "lineByLine": [
                  "Line 1 (`<label for=\"track\">Track</label>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<select id=\"track\" name=\"track\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<option value=\"fe\">Frontend</option>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`<option value=\"be\">Backend</option>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 5 (`</select>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: value='fe' is sent on form submit."
                ]
              }
            ],
            "useCases": [
              "Applying Grouping Radio & Checkbox Controls in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using different name attributes on radio buttons of the same group. Fix: Give every control a clear name and label."
            ],
            "bestPractices": [
              "Give every control a clear name and label."
            ],
            "recap": "Grouping Radio & Checkbox Controls lets you wrap related radio buttons or checkboxes in <fieldset> with a <legend> prompt in HTML. Key rule to remember: Give every control a clear name and label.",
            "practice": "Add a checkbox labeled 'Accept Terms'.",
            "solution": "<input type=\"checkbox\" id=\"terms\" required><label for=\"terms\">Accept Terms</label>"
          }
        ],
        "practicalTask": {
          "title": "Select, Radio, Checkboxes & Datalist Mini-Task",
          "goal": "Practice Select, Radio, Checkboxes & Datalist in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Grouping Radio & Checkbox Controls behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<label for=\"track\">Track</label>\n<select id=\"track\" name=\"track\">\n  <option value=\"fe\">Frontend</option>\n  <option value=\"be\">Backend</option>\n</select>",
          "expected": "Accessible dropdown labeled 'Track'."
        },
        "quiz": [
          {
            "q": "In HTML (Select, Radio, Checkboxes & Datalist), which practice should you follow to avoid common mistakes?",
            "options": [
              "Give every control a clear name and label.",
              "Using different name attributes on radio buttons of the same group.",
              "Skip testing edge cases and assume defaults handle Select, Radio, Checkboxes & Datalist",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Give every control a clear name and label."
          }
        ]
      },
      {
        "title": "10. Audio, Video & Embedded Iframes",
        "summary": "Embed media and sandboxed external content safely.",
        "lessons": [
          {
            "title": "<video>, <audio> & Sandboxed <iframe>",
            "overview": "HTML5 plays native MP4/WebM video without plugins and isolates embedded pages via <iframe sandbox>.",
            "why": "The sandbox attribute blocks embedded frames from running unsafe scripts or hijacking the parent page.",
            "steps": [
              "Start with the core goal: HTML5 plays native MP4/WebM video without plugins and isolates embedded pages via <iframe sandbox>.",
              "Study the standard syntax pattern (`<iframe title=\"Preview\" sandbox=\"allow-scripts\" src=\"demo.html\"></iframe>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays playable video player with fallback text.`).",
              "Avoid common pitfalls (Autoplaying loud audio/video unmuted (browsers block it!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<iframe title=\"Preview\" sandbox=\"allow-scripts\" src=\"demo.html\"></iframe>",
            "examples": [
              {
                "title": "<video>, <audio> & Sandboxed <iframe> — Simple Example",
                "lang": "HTML",
                "code": "<video controls width=\"360\">\n  <source src=\"intro.mp4\" type=\"video/mp4\">\n  Your browser does not support HTML video.\n</video>",
                "output": "Displays playable video player with fallback text.",
                "lineByLine": [
                  "Line 1 (`<video controls width=\"360\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<source src=\"intro.mp4\" type=\"video/mp4\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`Your browser does not support HTML video.`): Executes a core HTML step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`</video>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Fallback text shows only if video cannot play."
                ]
              }
            ],
            "useCases": [
              "Applying <video>, <audio> & Sandboxed <iframe> in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Autoplaying loud audio/video unmuted (browsers block it!). Fix: Keep sandbox minimal (only grant allow-scripts when needed)."
            ],
            "bestPractices": [
              "Keep sandbox minimal (only grant allow-scripts when needed)."
            ],
            "recap": "<video>, <audio> & Sandboxed <iframe> lets you html5 plays native mp4/webm video without plugins and isolates embedded pages via <iframe sandbox> in HTML. Key rule to remember: Keep sandbox minimal (only grant allow-scripts when needed).",
            "practice": "Write a titled sandboxed iframe.",
            "solution": "<iframe title=\"Demo\" sandbox=\"allow-scripts\" src=\"app.html\"></iframe>"
          }
        ],
        "practicalTask": {
          "title": "Audio, Video & Embedded Iframes Mini-Task",
          "goal": "Practice Audio, Video & Embedded Iframes in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how <video>, <audio> & Sandboxed <iframe> behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<video controls width=\"360\">\n  <source src=\"intro.mp4\" type=\"video/mp4\">\n  Your browser does not support HTML video.\n</video>",
          "expected": "Displays playable video player with fallback text."
        },
        "quiz": [
          {
            "q": "In HTML (Audio, Video & Embedded Iframes), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep sandbox minimal (only grant allow-scripts when needed).",
              "Autoplaying loud audio/video unmuted (browsers block it!).",
              "Skip testing edge cases and assume defaults handle Audio, Video & Embedded Iframes",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep sandbox minimal (only grant allow-scripts when needed)."
          }
        ]
      },
      {
        "title": "11. Interactive <details> & <dialog> Elements",
        "summary": "Build zero-JS accordions and accessible native modals.",
        "lessons": [
          {
            "title": "Native Accordions with <details> & <summary>",
            "overview": "<details> and <summary> create an accessible expand/collapse widget natively in HTML.",
            "why": "Zero JavaScript required and built-in keyboard Enter/Space support.",
            "steps": [
              "Start with the core goal: <details> and <summary> create an accessible expand/collapse widget natively in HTML.",
              "Study the standard syntax pattern (`<details><summary>Show Answer</summary><p>42</p></details>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Collapsed FAQ toggle expanding smoothly on click.`).",
              "Avoid common pitfalls (Putting a clickable button inside <summary> (nested interactive elements break accessibility)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<details><summary>Show Answer</summary><p>42</p></details>",
            "examples": [
              {
                "title": "Native Accordions with <details> & <summary> — Simple Example",
                "lang": "HTML",
                "code": "<details>\n  <summary>What does HTML stand for?</summary>\n  <p>HyperText Markup Language.</p>\n</details>",
                "output": "Collapsed FAQ toggle expanding smoothly on click.",
                "lineByLine": [
                  "Line 1 (`<details>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<summary>What does HTML stand for?</summary>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<p>HyperText Markup Language.</p>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`</details>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Add the 'open' attribute if you want it expanded initially."
                ]
              }
            ],
            "useCases": [
              "Applying Native Accordions with <details> & <summary> in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Putting a clickable button inside <summary> (nested interactive elements break accessibility). Fix: Use native <details>/<dialog> before importing heavy JS modal libraries."
            ],
            "bestPractices": [
              "Use native <details>/<dialog> before importing heavy JS modal libraries."
            ],
            "recap": "Native Accordions with <details> & <summary> lets you <details> and <summary> create an accessible expand/collapse widget natively in html in HTML. Key rule to remember: Use native <details>/<dialog> before importing heavy JS modal libraries.",
            "practice": "Create a collapsed hint box.",
            "solution": "<details><summary>Hint</summary><p>Check closing tags.</p></details>"
          }
        ],
        "practicalTask": {
          "title": "Interactive <details> & <dialog> Elements Mini-Task",
          "goal": "Practice Interactive <details> & <dialog> Elements in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Native Accordions with <details> & <summary> behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<details>\n  <summary>What does HTML stand for?</summary>\n  <p>HyperText Markup Language.</p>\n</details>",
          "expected": "Collapsed FAQ toggle expanding smoothly on click."
        },
        "quiz": [
          {
            "q": "In HTML (Interactive <details> & <dialog> Elements), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use native <details>/<dialog> before importing heavy JS modal libraries.",
              "Putting a clickable button inside <summary> (nested interactive elements break accessibility).",
              "Skip testing edge cases and assume defaults handle Interactive <details> & <dialog> Elements",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use native <details>/<dialog> before importing heavy JS modal libraries."
          }
        ]
      },
      {
        "title": "12. SVG Graphics & Inline Icons",
        "summary": "Render crisp vector icons and shapes at any screen DPI.",
        "lessons": [
          {
            "title": "Inline <svg> Basics",
            "overview": "SVG describes scalable shapes in XML tags so icons stay razor-sharp on retina displays.",
            "why": "Unlike PNGs, SVGs never pixelate and can be styled with CSS color.",
            "steps": [
              "Start with the core goal: SVG describes scalable shapes in XML tags so icons stay razor-sharp on retina displays.",
              "Study the standard syntax pattern (`<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"/></svg>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Draws a crisp rounded blue square icon.`).",
              "Avoid common pitfalls (Leaving decorative SVGs unhidden so screen readers announce raw paths), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"/></svg>",
            "examples": [
              {
                "title": "Inline <svg> Basics — Simple Example",
                "lang": "HTML",
                "code": "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" aria-hidden=\"true\">\n  <rect x=\"2\" y=\"2\" width=\"28\" height=\"28\" rx=\"6\" fill=\"#0284c7\"/>\n</svg>",
                "output": "Draws a crisp rounded blue square icon.",
                "lineByLine": [
                  "Line 1 (`<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" aria-hidden=\"true\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<rect x=\"2\" y=\"2\" width=\"28\" height=\"28\" rx=\"6\" fill=\"#0284c7\"/>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`</svg>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: viewBox defines the internal coordinate grid."
                ]
              }
            ],
            "useCases": [
              "Applying Inline <svg> Basics in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Leaving decorative SVGs unhidden so screen readers announce raw paths. Fix: Optimize SVGs with SVGO and mark decorative icons aria-hidden='true'."
            ],
            "bestPractices": [
              "Optimize SVGs with SVGO and mark decorative icons aria-hidden='true'."
            ],
            "recap": "Inline <svg> Basics lets you svg describes scalable shapes in xml tags so icons stay razor-sharp on retina displays in HTML. Key rule to remember: Optimize SVGs with SVGO and mark decorative icons aria-hidden='true'.",
            "practice": "Draw a green circle SVG.",
            "solution": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"green\"/></svg>"
          }
        ],
        "practicalTask": {
          "title": "SVG Graphics & Inline Icons Mini-Task",
          "goal": "Practice SVG Graphics & Inline Icons in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Inline <svg> Basics behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" aria-hidden=\"true\">\n  <rect x=\"2\" y=\"2\" width=\"28\" height=\"28\" rx=\"6\" fill=\"#0284c7\"/>\n</svg>",
          "expected": "Draws a crisp rounded blue square icon."
        },
        "quiz": [
          {
            "q": "In HTML (SVG Graphics & Inline Icons), which practice should you follow to avoid common mistakes?",
            "options": [
              "Optimize SVGs with SVGO and mark decorative icons aria-hidden='true'.",
              "Leaving decorative SVGs unhidden so screen readers announce raw paths.",
              "Skip testing edge cases and assume defaults handle SVG Graphics & Inline Icons",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Optimize SVGs with SVGO and mark decorative icons aria-hidden='true'."
          }
        ]
      },
      {
        "title": "13. SEO Meta Tags, OpenGraph & Favicons",
        "summary": "Help search engines and social shares display rich previews.",
        "lessons": [
          {
            "title": "Meta Description, OpenGraph & Icons",
            "overview": "Meta tags inside <head> provide page summaries, share cards (og:title), and tab favicons.",
            "why": "Pages shared on LinkedIn/WhatsApp look polished when og:title and description exist.",
            "steps": [
              "Start with the core goal: Meta tags inside <head> provide page summaries, share cards (og:title), and tab favicons.",
              "Study the standard syntax pattern (`<meta name=\"description\" content=\"Learn HTML step by step.\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Improves search snippets and link preview cards.`).",
              "Avoid common pitfalls (Leaving identical generic <title> across every page), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<meta name=\"description\" content=\"Learn HTML step by step.\">",
            "examples": [
              {
                "title": "Meta Description, OpenGraph & Icons — Simple Example",
                "lang": "HTML",
                "code": "<meta name=\"description\" content=\"Techspace interactive coding courses.\">\n<meta property=\"og:title\" content=\"Techspace\">",
                "output": "Improves search snippets and link preview cards.",
                "lineByLine": [
                  "Line 1 (`<meta name=\"description\" content=\"Techspace interactive coding courses.\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<meta property=\"og:title\" content=\"Techspace\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Keep description around 120–155 characters."
                ]
              }
            ],
            "useCases": [
              "Applying Meta Description, OpenGraph & Icons in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Leaving identical generic <title> across every page. Fix: Give every page a unique descriptive <title>."
            ],
            "bestPractices": [
              "Give every page a unique descriptive <title>."
            ],
            "recap": "Meta Description, OpenGraph & Icons lets you meta tags inside <head> provide page summaries, share cards (og:title), and tab favicons in HTML. Key rule to remember: Give every page a unique descriptive <title>.",
            "practice": "Add a page title and meta description.",
            "solution": "<title>Courses — Techspace</title><meta name=\"description\" content=\"Browse 90 tech courses.\">"
          }
        ],
        "practicalTask": {
          "title": "SEO Meta Tags, OpenGraph & Favicons Mini-Task",
          "goal": "Practice SEO Meta Tags, OpenGraph & Favicons in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Meta Description, OpenGraph & Icons behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<meta name=\"description\" content=\"Techspace interactive coding courses.\">\n<meta property=\"og:title\" content=\"Techspace\">",
          "expected": "Improves search snippets and link preview cards."
        },
        "quiz": [
          {
            "q": "In HTML (SEO Meta Tags, OpenGraph & Favicons), which practice should you follow to avoid common mistakes?",
            "options": [
              "Give every page a unique descriptive <title>.",
              "Leaving identical generic <title> across every page.",
              "Skip testing edge cases and assume defaults handle SEO Meta Tags, OpenGraph & Favicons",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Give every page a unique descriptive <title>."
          }
        ]
      },
      {
        "title": "14. Web Accessibility (ARIA, Focus & Skip Links)",
        "summary": "Make websites usable by keyboard-only and screen-reader users.",
        "lessons": [
          {
            "title": "Keyboard Focus, Skip Links & ARIA",
            "overview": "Native <button> and <a> work automatically with Tab/Enter; ARIA attributes fill gaps when building custom widgets.",
            "why": "Accessibility improves usability for everyone and is required in professional web products.",
            "steps": [
              "Start with the core goal: Native <button> and <a> work automatically with Tab/Enter; ARIA attributes fill gaps when building custom widgets.",
              "Study the standard syntax pattern (`<a href=\"#main\" class=\"skip-link\">Skip to main content</a>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Screen reader announces 'Menu, button, collapsed'.`).",
              "Avoid common pitfalls (Setting outline: none on :focus without providing a clear custom focus style), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<a href=\"#main\" class=\"skip-link\">Skip to main content</a>",
            "examples": [
              {
                "title": "Keyboard Focus, Skip Links & ARIA — Simple Example",
                "lang": "HTML",
                "code": "<button type=\"button\" aria-expanded=\"false\" aria-controls=\"menu\">Menu</button>",
                "output": "Screen reader announces 'Menu, button, collapsed'.",
                "lineByLine": [
                  "Line 1 (`<button type=\"button\" aria-expanded=\"false\" aria-controls=\"menu\">Menu</button>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: aria-expanded informs assistive tech when dropdowns open/close."
                ]
              }
            ],
            "useCases": [
              "Applying Keyboard Focus, Skip Links & ARIA in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Setting outline: none on :focus without providing a clear custom focus style. Fix: Test your entire page using only the Tab and Enter keys."
            ],
            "bestPractices": [
              "Test your entire page using only the Tab and Enter keys."
            ],
            "recap": "Keyboard Focus, Skip Links & ARIA lets you native <button> and <a> work automatically with tab/enter; aria attributes fill gaps when building custom widgets in HTML. Key rule to remember: Test your entire page using only the Tab and Enter keys.",
            "practice": "Write a Skip link targeting #content.",
            "solution": "<a href=\"#content\" class=\"skip-link\">Skip to content</a>"
          }
        ],
        "practicalTask": {
          "title": "Web Accessibility (ARIA, Focus & Skip Links) Mini-Task",
          "goal": "Practice Web Accessibility (ARIA, Focus & Skip Links) in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Keyboard Focus, Skip Links & ARIA behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<button type=\"button\" aria-expanded=\"false\" aria-controls=\"menu\">Menu</button>",
          "expected": "Screen reader announces 'Menu, button, collapsed'."
        },
        "quiz": [
          {
            "q": "In HTML (Web Accessibility (ARIA, Focus & Skip Links)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test your entire page using only the Tab and Enter keys.",
              "Setting outline: none on :focus without providing a clear custom focus style.",
              "Skip testing edge cases and assume defaults handle Web Accessibility (ARIA, Focus & Skip Links)",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test your entire page using only the Tab and Enter keys."
          }
        ]
      },
      {
        "title": "15. HTML Performance, Validation & Deployment",
        "summary": "Validate markup, optimize script loading (defer), and deploy cleanly.",
        "lessons": [
          {
            "title": "defer Scripts & W3C Validation",
            "overview": "Adding defer to <script> tags lets HTML parse without blocking page rendering.",
            "why": "Faster First Contentful Paint and guaranteed DOM readiness when scripts execute.",
            "steps": [
              "Start with the core goal: Adding defer to <script> tags lets HTML parse without blocking page rendering.",
              "Study the standard syntax pattern (`<script src=\"app.js\" defer></script>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Page renders heading immediately while app.js downloads in parallel.`).",
              "Avoid common pitfalls (Putting heavy blocking <script> tags inside <head> without defer), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<script src=\"app.js\" defer></script>",
            "examples": [
              {
                "title": "defer Scripts & W3C Validation — Simple Example",
                "lang": "HTML",
                "code": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>Fast</title><script src=\"app.js\" defer></script></head>\n<body><h1>Loaded Fast</h1></body>\n</html>",
                "output": "Page renders heading immediately while app.js downloads in parallel.",
                "lineByLine": [
                  "Line 1 (`<!DOCTYPE html>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<html lang=\"en\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<head><meta charset=\"UTF-8\"><title>Fast</title><script src=\"app.js\" defer></script></head>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`<body><h1>Loaded Fast</h1></body>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 5 (`</html>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: defer preserves script order and runs right before DOMContentLoaded."
                ]
              }
            ],
            "useCases": [
              "Applying defer Scripts & W3C Validation in day-to-day HTML development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Putting heavy blocking <script> tags inside <head> without defer. Fix: Keep HTML clean, valid, and tested across mobile and desktop."
            ],
            "bestPractices": [
              "Keep HTML clean, valid, and tested across mobile and desktop."
            ],
            "recap": "defer Scripts & W3C Validation lets you adding defer to <script> tags lets html parse without blocking page rendering in HTML. Key rule to remember: Keep HTML clean, valid, and tested across mobile and desktop.",
            "practice": "Make <script src='quiz.js'> non-blocking.",
            "solution": "<script src=\"quiz.js\" defer></script>"
          }
        ],
        "practicalTask": {
          "title": "HTML Performance, Validation & Deployment Mini-Task",
          "goal": "Practice HTML Performance, Validation & Deployment in HTML using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how defer Scripts & W3C Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>Fast</title><script src=\"app.js\" defer></script></head>\n<body><h1>Loaded Fast</h1></body>\n</html>",
          "expected": "Page renders heading immediately while app.js downloads in parallel."
        },
        "quiz": [
          {
            "q": "In HTML (HTML Performance, Validation & Deployment), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep HTML clean, valid, and tested across mobile and desktop.",
              "Putting heavy blocking <script> tags inside <head> without defer.",
              "Skip testing edge cases and assume defaults handle HTML Performance, Validation & Deployment",
              "Copy code blindly without checking HTML output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep HTML clean, valid, and tested across mobile and desktop."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Accessible Multi-Section Portfolio Page",
        "difficulty": "Beginner",
        "description": "Build a clean semantic HTML5 developer portfolio with navigation landmarks, skills table, project showcase, and contact form.",
        "skills": [
          "Semantic HTML5",
          "Landmarks",
          "Tables",
          "Forms",
          "Accessibility"
        ],
        "requirements": [
          "Use <header>, <nav>, <main>, <section>, and <footer>.",
          "Include an accessible <table> of technical skills.",
          "Include a validated contact form with <label> elements."
        ],
        "setup": "Open Techspace Coding Playground (Web mode) or save as index.html.",
        "plan": [
          "Outline document head with title and viewport.",
          "Build header navigation with anchor links (#about, #projects, #contact).",
          "Add project <article> cards and a validated <form>."
        ],
        "starterCode": "<!DOCTYPE html>\n<html lang=\"en\">\n<head><meta charset=\"UTF-8\"><title>My Portfolio</title></head>\n<body>\n  <header><nav><a href=\"#projects\">Projects</a></nav></header>\n  <main><section id=\"projects\"><h1>Projects</h1></section></main>\n</body>\n</html>",
        "explanation": "Anchor links (#projects) match section IDs for instant intra-page navigation, while semantic tags keep the document outline clear.",
        "expectedResult": "A valid, zero-CSS-dependency portfolio skeleton scoring 100% on HTML accessibility structure.",
        "extensions": [
          "Add <figure> and <figcaption> for project screenshots.",
          "Add <details>/<summary> FAQ items."
        ]
      },
      {
        "title": "Interactive Course Syllabus & Feedback Portal",
        "difficulty": "Intermediate",
        "description": "Create a structured multi-table syllabus and feedback survey using fieldsets, legends, datalists, and semantic articles.",
        "skills": [
          "Fieldsets",
          "Datalist",
          "Semantic Tables",
          "ARIA"
        ],
        "requirements": [
          "Group form sections with <fieldset> and <legend>.",
          "Use <thead>, <tbody>, and scope=\"col\" in schedule tables."
        ],
        "setup": "Single HTML file tested in browser + W3C validator.",
        "plan": [
          "Build weekly schedule table with proper <th scope=\"col\"> headers.",
          "Add grouped feedback form using radio buttons and <datalist>."
        ],
        "starterCode": "<table>\n  <thead><tr><th scope=\"col\">Week</th><th scope=\"col\">Topic</th></tr></thead>\n  <tbody><tr><td>1</td><td>Semantic HTML</td></tr></tbody>\n</table>",
        "explanation": "Explicit scope attributes help screen readers announce column headers for every data cell.",
        "expectedResult": "An accessible academic syllabus and survey ready to style with CSS.",
        "extensions": [
          "Add skip-to-content link at the top of <body>."
        ]
      }
    ]
  },
  "css": {
    "id": "css",
    "title": "CSS",
    "category": "Frontend Development",
    "difficulty": "Beginner",
    "intro": "CSS (Cascading Style Sheets) controls layout, typography, colors, responsive breakpoints, and smooth UI transitions across all screen sizes.",
    "prerequisites": [
      "Basic HTML structure"
    ],
    "outcomes": [
      "Master selectors, specificity, and the CSS Box Model",
      "Build responsive layouts with Flexbox, CSS Grid, and media queries",
      "Implement light/dark themes using CSS custom properties"
    ],
    "modules": [
      {
        "title": "1. CSS Syntax, Cascade & Selectors",
        "summary": "Target HTML elements cleanly with class, ID, attribute, and pseudo-class selectors.",
        "lessons": [
          {
            "title": "Selectors, Specificity & Cascade",
            "overview": "CSS applies rules based on selector specificity (inline > ID > class > element) and source order.",
            "why": "Knowing specificity stops you from fighting styles with !important.",
            "steps": [
              "Start with the core goal: CSS applies rules based on selector specificity (inline > ID > class > element) and source order.",
              "Study the standard syntax pattern (`.btn { background: #0284c7; color: #fff; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Applies bold card titles and smooth hover feedback.`).",
              "Avoid common pitfalls (Using !important everywhere instead of simplifying selectors), then try the Practice Exercise below before moving on."
            ],
            "syntax": ".btn { background: #0284c7; color: #fff; }",
            "examples": [
              {
                "title": "Selectors, Specificity & Cascade — Simple Example",
                "lang": "CSS",
                "code": ".card .title { font-weight: 700; }\n.btn:hover { opacity: 0.9; }",
                "output": "Applies bold card titles and smooth hover feedback.",
                "lineByLine": [
                  "Line 1 (`.card .title { font-weight: 700; }`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`.btn:hover { opacity: 0.9; }`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Pseudo-classes like :hover style interactive states."
                ]
              }
            ],
            "useCases": [
              "Applying Selectors, Specificity & Cascade in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using !important everywhere instead of simplifying selectors."
            ],
            "bestPractices": [
              "Keep selector nesting shallow (1–2 levels)."
            ],
            "recap": "Selectors, Specificity & Cascade lets you css applies rules based on selector specificity (inline > id > class > element) and source order in CSS. Key rule to remember: Keep selector nesting shallow (1–2 levels).",
            "practice": "Style every <button class='primary'> blue.",
            "solution": ".primary { background: #0284c7; color: white; }"
          }
        ],
        "practicalTask": {
          "title": "CSS Syntax, Cascade & Selectors Mini-Task",
          "goal": "Practice CSS Syntax, Cascade & Selectors in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Selectors, Specificity & Cascade behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".card .title { font-weight: 700; }\n.btn:hover { opacity: 0.9; }",
          "expected": "Applies bold card titles and smooth hover feedback."
        },
        "quiz": [
          {
            "q": "In CSS (CSS Syntax, Cascade & Selectors), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep selector nesting shallow (1–2 levels).",
              "Using !important everywhere instead of simplifying selectors.",
              "Skip testing edge cases and assume defaults handle CSS Syntax, Cascade & Selectors",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep selector nesting shallow (1–2 levels)."
          }
        ]
      },
      {
        "title": "2. Colors, Backgrounds & Gradients",
        "summary": "Use hex, rgb, hsl, and smooth linear/radial gradients cleanly.",
        "lessons": [
          {
            "title": "HSL Colors & Linear Gradients",
            "overview": "hsl(hue, saturation%, lightness%) makes creating lighter/darker shades intuitive, while linear-gradient creates smooth backdrops.",
            "why": "Subtle gradients add modern polish without heavy image files.",
            "steps": [
              "Start with the core goal: hsl(hue, saturation%, lightness%) makes creating lighter/darker shades intuitive, while linear-gradient creates smooth backdrops.",
              "Study the standard syntax pattern (`background: linear-gradient(135deg, #0284c7, #6366f1);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders a crisp diagonal blue-to-indigo banner with readable white text.`).",
              "Avoid common pitfalls (Putting light gray text over light backgrounds (fails WCAG contrast)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "background: linear-gradient(135deg, #0284c7, #6366f1);",
            "examples": [
              {
                "title": "HSL Colors & Linear Gradients — Simple Example",
                "lang": "CSS",
                "code": ".hero {\n  background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%);\n  color: #ffffff;\n  padding: 32px;\n}",
                "output": "Renders a crisp diagonal blue-to-indigo banner with readable white text.",
                "lineByLine": [
                  "Line 1 (`.hero {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%);`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`color: #ffffff;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`padding: 32px;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 135deg angles the gradient top-left to bottom-right."
                ]
              }
            ],
            "useCases": [
              "Applying HSL Colors & Linear Gradients in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Putting light gray text over light backgrounds (fails WCAG contrast). Fix: Test contrast in both light and dark modes."
            ],
            "bestPractices": [
              "Test contrast in both light and dark modes."
            ],
            "recap": "HSL Colors & Linear Gradients lets you hsl(hue, saturation%, lightness%) makes creating lighter/darker shades intuitive, while linear-gradient creates smooth backdrops in CSS. Key rule to remember: Test contrast in both light and dark modes.",
            "practice": "Create a 90deg teal-to-blue gradient.",
            "solution": "background: linear-gradient(90deg, #0d9488, #0284c7);"
          }
        ],
        "practicalTask": {
          "title": "Colors, Backgrounds & Gradients Mini-Task",
          "goal": "Practice Colors, Backgrounds & Gradients in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how HSL Colors & Linear Gradients behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".hero {\n  background: linear-gradient(135deg, #0284c7 0%, #6366f1 100%);\n  color: #ffffff;\n  padding: 32px;\n}",
          "expected": "Renders a crisp diagonal blue-to-indigo banner with readable white text."
        },
        "quiz": [
          {
            "q": "In CSS (Colors, Backgrounds & Gradients), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test contrast in both light and dark modes.",
              "Putting light gray text over light backgrounds (fails WCAG contrast).",
              "Skip testing edge cases and assume defaults handle Colors, Backgrounds & Gradients",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test contrast in both light and dark modes."
          }
        ]
      },
      {
        "title": "3. Typography, Web Fonts & Readability",
        "summary": "Format readable headings, body line-height, and max-width measure.",
        "lessons": [
          {
            "title": "rem Units, Line Height & Measure",
            "overview": "Use rem for scalable font sizes, unitless line-height (1.6), and max-width: 65ch for comfortable reading lines.",
            "why": "Lines wider than ~75 characters strain readers' eyes.",
            "steps": [
              "Start with the core goal: Use rem for scalable font sizes, unitless line-height (1.6), and max-width: 65ch for comfortable reading lines.",
              "Study the standard syntax pattern (`h1 { font-size: clamp(1.8rem, 4vw, 3rem); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders well-spaced readable paragraphs scaling smoothly across screens.`).",
              "Avoid common pitfalls (Setting fixed px font sizes on everything, ignoring browser zoom preferences), then try the Practice Exercise below before moving on."
            ],
            "syntax": "h1 { font-size: clamp(1.8rem, 4vw, 3rem); }\np { max-width: 65ch; }",
            "examples": [
              {
                "title": "rem Units, Line Height & Measure — Simple Example",
                "lang": "CSS",
                "code": "article p {\n  font-size: 1rem;\n  line-height: 1.65;\n  max-width: 65ch;\n}",
                "output": "Renders well-spaced readable paragraphs scaling smoothly across screens.",
                "lineByLine": [
                  "Line 1 (`article p {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`font-size: 1rem;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`line-height: 1.65;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`max-width: 65ch;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: ch equals the width of the '0' character."
                ]
              }
            ],
            "useCases": [
              "Applying rem Units, Line Height & Measure in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Setting fixed px font sizes on everything, ignoring browser zoom preferences. Fix: Use rem for typography and clamp() for hero titles."
            ],
            "bestPractices": [
              "Use rem for typography and clamp() for hero titles."
            ],
            "recap": "rem Units, Line Height & Measure lets you use rem for scalable font sizes, unitless line-height (1.6), and max-width: 65ch for comfortable reading lines in CSS. Key rule to remember: Use rem for typography and clamp() for hero titles.",
            "practice": "Make an h1 scale between 1.5rem and 2.5rem.",
            "solution": "h1 { font-size: clamp(1.5rem, 3vw, 2.5rem); }"
          }
        ],
        "practicalTask": {
          "title": "Typography, Web Fonts & Readability Mini-Task",
          "goal": "Practice Typography, Web Fonts & Readability in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how rem Units, Line Height & Measure behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "article p {\n  font-size: 1rem;\n  line-height: 1.65;\n  max-width: 65ch;\n}",
          "expected": "Renders well-spaced readable paragraphs scaling smoothly across screens."
        },
        "quiz": [
          {
            "q": "In CSS (Typography, Web Fonts & Readability), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use rem for typography and clamp() for hero titles.",
              "Setting fixed px font sizes on everything, ignoring browser zoom preferences.",
              "Skip testing edge cases and assume defaults handle Typography, Web Fonts & Readability",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use rem for typography and clamp() for hero titles."
          }
        ]
      },
      {
        "title": "4. The CSS Box Model & Sizing",
        "summary": "Control content, padding, border, margin, and box-sizing.",
        "lessons": [
          {
            "title": "The Box Model & box-sizing: border-box",
            "overview": "Every HTML element is a rectangular box made of content, padding, border, and margin.",
            "why": "Without box-sizing: border-box, adding padding or border unexpectedly increases an element's total width and breaks grid alignments.",
            "steps": [
              "Start with the core goal: Every HTML element is a rectangular box made of content, padding, border, and margin.",
              "Study the standard syntax pattern (`*, *::before, *::after { box-sizing: border-box; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Card stays exactly 280px wide total instead of expanding to 332px.`).",
              "Avoid common pitfalls (Forgetting border-box so two 50%-width columns wrap onto two lines when given padding), then try the Practice Exercise below before moving on."
            ],
            "syntax": "*, *::before, *::after { box-sizing: border-box; }\n.card { width: 300px; padding: 20px; border: 1px solid #cbd5e1; }",
            "examples": [
              {
                "title": "Predictable Card Sizing",
                "lang": "CSS",
                "code": "* { box-sizing: border-box; }\n.card {\n  width: 280px;\n  padding: 24px;\n  border: 2px solid #0284c7;\n  margin: 16px auto;\n  border-radius: 12px;\n}",
                "output": "Card stays exactly 280px wide total instead of expanding to 332px.",
                "lineByLine": [
                  "box-sizing: border-box includes padding and border inside width: 280px.",
                  "margin: 16px auto centers the block horizontally."
                ]
              }
            ],
            "useCases": [
              "Applying The Box Model & box-sizing: border-box in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting border-box so two 50%-width columns wrap onto two lines when given padding. Fix: Always include * { box-sizing: border-box; } at the top of your stylesheet."
            ],
            "bestPractices": [
              "Always include * { box-sizing: border-box; } at the top of your stylesheet."
            ],
            "recap": "Content + padding + border + margin form the box model; border-box keeps widths predictable.",
            "practice": "Style a .badge class with 6px 12px padding, 1px solid border, and pill border-radius: 999px.",
            "solution": ".badge { display: inline-block; padding: 6px 12px; border: 1px solid #0284c7; border-radius: 999px; }"
          }
        ],
        "practicalTask": {
          "title": "The CSS Box Model & Sizing Mini-Task",
          "goal": "Practice The CSS Box Model & Sizing in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how The Box Model & box-sizing: border-box behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "* { box-sizing: border-box; }\n.card {\n  width: 280px;\n  padding: 24px;\n  border: 2px solid #0284c7;\n  margin: 16px auto;\n  border-radius: 12px;\n}",
          "expected": "Card stays exactly 280px wide total instead of expanding to 332px."
        },
        "quiz": [
          {
            "q": "In CSS (The CSS Box Model & Sizing), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always include * { box-sizing: border-box; } at the top of your stylesheet.",
              "Forgetting border-box so two 50%-width columns wrap onto two lines when given padding.",
              "Skip testing edge cases and assume defaults handle The CSS Box Model & Sizing",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always include * { box-sizing: border-box; } at the top of your stylesheet."
          }
        ]
      },
      {
        "title": "5. Display, Block, Inline & Overflow",
        "summary": "Understand block vs inline-block flow and handle overflowing content.",
        "lessons": [
          {
            "title": "block, inline, inline-block & overflow",
            "overview": "Block elements fill available width; inline elements flow with text; inline-block allows padding/width inline.",
            "why": "Explains why padding-top doesn't push lines on plain <span> links unless inline-block or flex is used.",
            "steps": [
              "Start with the core goal: Block elements fill available width; inline elements flow with text; inline-block allows padding/width inline.",
              "Study the standard syntax pattern (`.tag { display: inline-block; padding: 4px 10px; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Long code lines scroll inside <pre> instead of breaking mobile page width.`).",
              "Avoid common pitfalls (Giving a plain inline <span> a width and wondering why it ignores it), then try the Practice Exercise below before moving on."
            ],
            "syntax": ".tag { display: inline-block; padding: 4px 10px; }",
            "examples": [
              {
                "title": "block, inline, inline-block & overflow — Simple Example",
                "lang": "CSS",
                "code": "pre {\n  overflow-x: auto;\n  padding: 16px;\n}",
                "output": "Long code lines scroll inside <pre> instead of breaking mobile page width.",
                "lineByLine": [
                  "Line 1 (`pre {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`overflow-x: auto;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`padding: 16px;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: overflow-x: auto prevents horizontal page scrollbars."
                ]
              }
            ],
            "useCases": [
              "Applying block, inline, inline-block & overflow in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Giving a plain inline <span> a width and wondering why it ignores it. Fix: Use inline-block or flex for pill badges."
            ],
            "bestPractices": [
              "Use inline-block or flex for pill badges."
            ],
            "recap": "block, inline, inline-block & overflow lets you block elements fill available width; inline elements flow with text; inline-block allows padding/width inline in CSS. Key rule to remember: Use inline-block or flex for pill badges.",
            "practice": "Make a <span> accept padding properly.",
            "solution": "span.pill { display: inline-block; padding: 6px 12px; }"
          }
        ],
        "practicalTask": {
          "title": "Display, Block, Inline & Overflow Mini-Task",
          "goal": "Practice Display, Block, Inline & Overflow in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how block, inline, inline-block & overflow behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "pre {\n  overflow-x: auto;\n  padding: 16px;\n}",
          "expected": "Long code lines scroll inside <pre> instead of breaking mobile page width."
        },
        "quiz": [
          {
            "q": "In CSS (Display, Block, Inline & Overflow), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use inline-block or flex for pill badges.",
              "Giving a plain inline <span> a width and wondering why it ignores it.",
              "Skip testing edge cases and assume defaults handle Display, Block, Inline & Overflow",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use inline-block or flex for pill badges."
          }
        ]
      },
      {
        "title": "6. Positioning & Z-Index Layering",
        "summary": "Position sticky headers, badges, and modal overlays cleanly.",
        "lessons": [
          {
            "title": "relative, absolute, fixed & sticky",
            "overview": "position: sticky keeps navbars pinned on scroll; position: relative on a parent anchors position: absolute children.",
            "why": "Prevents badges or dropdowns from flying to the top of the screen.",
            "steps": [
              "Start with the core goal: position: sticky keeps navbars pinned on scroll; position: relative on a parent anchors position: absolute children.",
              "Study the standard syntax pattern (`.navbar { position: sticky; top: 0; z-index: 100; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Pins badge neatly inside top-right corner of .card.`).",
              "Avoid common pitfalls (Using z-index: 999999 everywhere until modals overlap unpredictably), then try the Practice Exercise below before moving on."
            ],
            "syntax": ".navbar { position: sticky; top: 0; z-index: 100; }",
            "examples": [
              {
                "title": "relative, absolute, fixed & sticky — Simple Example",
                "lang": "CSS",
                "code": ".card { position: relative; }\n.corner-badge { position: absolute; top: 12px; right: 12px; }",
                "output": "Pins badge neatly inside top-right corner of .card.",
                "lineByLine": [
                  "Line 1 (`.card { position: relative; }`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`.corner-badge { position: absolute; top: 12px; right: 12px; }`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Without relative on .card, absolute positions relative to the viewport."
                ]
              }
            ],
            "useCases": [
              "Applying relative, absolute, fixed & sticky in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using z-index: 999999 everywhere until modals overlap unpredictably. Fix: Use sticky instead of fixed when header shouldn't overlap initial content."
            ],
            "bestPractices": [
              "Use sticky instead of fixed when header shouldn't overlap initial content."
            ],
            "recap": "relative, absolute, fixed & sticky lets you position: sticky keeps navbars pinned on scroll; position: relative on a parent anchors position: absolute children in CSS. Key rule to remember: Use sticky instead of fixed when header shouldn't overlap initial content.",
            "practice": "Pin a header to the top on scroll.",
            "solution": "header { position: sticky; top: 0; }"
          }
        ],
        "practicalTask": {
          "title": "Positioning & Z-Index Layering Mini-Task",
          "goal": "Practice Positioning & Z-Index Layering in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how relative, absolute, fixed & sticky behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".card { position: relative; }\n.corner-badge { position: absolute; top: 12px; right: 12px; }",
          "expected": "Pins badge neatly inside top-right corner of .card."
        },
        "quiz": [
          {
            "q": "In CSS (Positioning & Z-Index Layering), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use sticky instead of fixed when header shouldn't overlap initial content.",
              "Using z-index: 999999 everywhere until modals overlap unpredictably.",
              "Skip testing edge cases and assume defaults handle Positioning & Z-Index Layering",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use sticky instead of fixed when header shouldn't overlap initial content."
          }
        ]
      },
      {
        "title": "7. Flexbox 1D Layouts",
        "summary": "Align rows, columns, navbars, and centered items effortlessly.",
        "lessons": [
          {
            "title": "Flexbox & CSS Grid Layouts",
            "overview": "Flexbox excels at 1D rows or columns (navbars, button groups); CSS Grid excels at 2D card grids and page layouts.",
            "why": "Modern Flexbox and Grid replace fragile float hacks and make responsive design effortless.",
            "steps": [
              "Start with the core goal: Flexbox excels at 1D rows or columns (navbars, button groups); CSS Grid excels at 2D card grids and page layouts.",
              "Study the standard syntax pattern (`.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Navbar items sit cleanly on opposite ends; cards automatically wrap from 4 columns on desktop to 1 column on phones.`).",
              "Avoid common pitfalls (Applying justify-content to child items instead of the flex container), then try the Practice Exercise below before moving on."
            ],
            "syntax": ".grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }",
            "examples": [
              {
                "title": "Auto-Responsive Card Grid & Navbar",
                "lang": "CSS",
                "code": ".navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 20px;\n}",
                "output": "Navbar items sit cleanly on opposite ends; cards automatically wrap from 4 columns on desktop to 1 column on phones.",
                "lineByLine": [
                  "Line 1 (`.navbar {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`display: flex;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`justify-content: space-between;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`align-items: center;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`gap: 16px;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: minmax(220px, 1fr) ensures cards never shrink below 220px and expand equally."
                ]
              }
            ],
            "useCases": [
              "Navigation bars",
              "Dashboard metric cards",
              "Photo galleries"
            ],
            "commonErrors": [
              "Applying justify-content to child items instead of the flex container."
            ],
            "bestPractices": [
              "Use gap instead of margins on individual flex/grid children."
            ],
            "recap": "Use Flexbox for 1D alignment and CSS Grid for 2D responsive grids.",
            "practice": "Write CSS for a 3-column desktop grid that collapses to 1 column below 600px.",
            "solution": ".grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }"
          }
        ],
        "practicalTask": {
          "title": "Flexbox 1D Layouts Mini-Task",
          "goal": "Practice Flexbox 1D Layouts in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Flexbox & CSS Grid Layouts behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 20px;\n}",
          "expected": "Navbar items sit cleanly on opposite ends; cards automatically wrap from 4 columns on desktop to 1 column on phones."
        },
        "quiz": [
          {
            "q": "In CSS (Flexbox 1D Layouts), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use gap instead of margins on individual flex/grid children.",
              "Applying justify-content to child items instead of the flex container.",
              "Skip testing edge cases and assume defaults handle Flexbox 1D Layouts",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use gap instead of margins on individual flex/grid children."
          }
        ]
      },
      {
        "title": "8. CSS Grid 2D Layouts",
        "summary": "Create responsive multi-column dashboards and card grids.",
        "lessons": [
          {
            "title": "grid-template-columns, auto-fit & gap",
            "overview": "CSS Grid arranges items in both rows and columns; repeat(auto-fit, minmax(240px, 1fr)) adapts column count without media queries.",
            "why": "Replaces fragile percentage-width float math.",
            "steps": [
              "Start with the core goal: CSS Grid arranges items in both rows and columns; repeat(auto-fit, minmax(240px, 1fr)) adapts column count without media queries.",
              "Study the standard syntax pattern (`.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`240px fixed sidebar beside fluid main area.`).",
              "Avoid common pitfalls (Overriding widths on grid children unnecessarily), then try the Practice Exercise below before moving on."
            ],
            "syntax": ".grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }",
            "examples": [
              {
                "title": "grid-template-columns, auto-fit & gap — Simple Example",
                "lang": "CSS",
                "code": ".dashboard {\n  display: grid;\n  grid-template-columns: 240px 1fr;\n  gap: 24px;\n}",
                "output": "240px fixed sidebar beside fluid main area.",
                "lineByLine": [
                  "Line 1 (`.dashboard {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`display: grid;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`grid-template-columns: 240px 1fr;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`gap: 24px;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 1fr claims remaining available space."
                ]
              }
            ],
            "useCases": [
              "Applying grid-template-columns, auto-fit & gap in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Overriding widths on grid children unnecessarily. Fix: Let grid tracks control widths cleanly."
            ],
            "bestPractices": [
              "Let grid tracks control widths cleanly."
            ],
            "recap": "grid-template-columns, auto-fit & gap lets you css grid arranges items in both rows and columns; repeat(auto-fit, minmax(240px, 1fr)) adapts column count without media queries in CSS. Key rule to remember: Let grid tracks control widths cleanly.",
            "practice": "Make a 3-equal-column grid with 16px gap.",
            "solution": ".row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }"
          }
        ],
        "practicalTask": {
          "title": "CSS Grid 2D Layouts Mini-Task",
          "goal": "Practice CSS Grid 2D Layouts in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how grid-template-columns, auto-fit & gap behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".dashboard {\n  display: grid;\n  grid-template-columns: 240px 1fr;\n  gap: 24px;\n}",
          "expected": "240px fixed sidebar beside fluid main area."
        },
        "quiz": [
          {
            "q": "In CSS (CSS Grid 2D Layouts), which practice should you follow to avoid common mistakes?",
            "options": [
              "Let grid tracks control widths cleanly.",
              "Overriding widths on grid children unnecessarily.",
              "Skip testing edge cases and assume defaults handle CSS Grid 2D Layouts",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Let grid tracks control widths cleanly."
          }
        ]
      },
      {
        "title": "9. Responsive Design & Media Queries",
        "summary": "Adapt layouts cleanly for phones, tablets, and desktops.",
        "lessons": [
          {
            "title": "Media Queries & Fluid Units",
            "overview": "@media rules apply layout adjustments at screen width breakpoints like max-width: 768px.",
            "why": "Ensures sidebars stack cleanly on smartphones without horizontal scrolling.",
            "steps": [
              "Start with the core goal: @media rules apply layout adjustments at screen width breakpoints like max-width: 768px.",
              "Study the standard syntax pattern (`@media (max-width: 768px) { .sidebar { display: none; } }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Two columns on desktop collapsing smoothly to 1 stacked column on phones.`).",
              "Avoid common pitfalls (Writing 10 conflicting device-specific pixel breakpoints), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@media (max-width: 768px) { .sidebar { display: none; } }",
            "examples": [
              {
                "title": "Media Queries & Fluid Units — Simple Example",
                "lang": "CSS",
                "code": ".split { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }\n@media (max-width: 700px) {\n  .split { grid-template-columns: 1fr; }\n}",
                "output": "Two columns on desktop collapsing smoothly to 1 stacked column on phones.",
                "lineByLine": [
                  "Line 1 (`.split { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`@media (max-width: 700px) {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`.split { grid-template-columns: 1fr; }`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Test with Chrome/Edge DevTools device toolbar."
                ]
              }
            ],
            "useCases": [
              "Applying Media Queries & Fluid Units in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Writing 10 conflicting device-specific pixel breakpoints. Fix: Use relative %, vw, rem, and max-width: 100% on images."
            ],
            "bestPractices": [
              "Use relative %, vw, rem, and max-width: 100% on images."
            ],
            "recap": "Media Queries & Fluid Units lets you @media rules apply layout adjustments at screen width breakpoints like max-width: 768px in CSS. Key rule to remember: Use relative %, vw, rem, and max-width: 100% on images.",
            "practice": "Collapse .nav-links below 900px.",
            "solution": "@media (max-width: 900px) { .nav-links { display: none; } }"
          }
        ],
        "practicalTask": {
          "title": "Responsive Design & Media Queries Mini-Task",
          "goal": "Practice Responsive Design & Media Queries in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Media Queries & Fluid Units behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".split { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }\n@media (max-width: 700px) {\n  .split { grid-template-columns: 1fr; }\n}",
          "expected": "Two columns on desktop collapsing smoothly to 1 stacked column on phones."
        },
        "quiz": [
          {
            "q": "In CSS (Responsive Design & Media Queries), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use relative %, vw, rem, and max-width: 100% on images.",
              "Writing 10 conflicting device-specific pixel breakpoints.",
              "Skip testing edge cases and assume defaults handle Responsive Design & Media Queries",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use relative %, vw, rem, and max-width: 100% on images."
          }
        ]
      },
      {
        "title": "10. CSS Custom Properties & Dark Mode",
        "summary": "Centralize design tokens and theme switches cleanly.",
        "lessons": [
          {
            "title": "CSS Custom Properties & Dark Mode",
            "overview": "CSS variables (--name) store reusable colors and spacing in :root and can be overridden under [data-theme='dark'].",
            "why": "Instead of hunting for 50 hardcoded hex colors, changing one variable updates the entire app theme instantly.",
            "steps": [
              "Declare tokens in :root { --bg: #ffffff; --ink: #0f172a; }.",
              "Override them in [data-theme='dark'] { --bg: #090d16; --ink: #f8fafc; }.",
              "Reference tokens with var(--bg) and var(--ink)."
            ],
            "syntax": ":root { --bg: #fff; }\n[data-theme='dark'] { --bg: #0b0f19; }\nbody { background: var(--bg); }",
            "examples": [
              {
                "title": "Instant Theme Tokens",
                "lang": "CSS",
                "code": ":root {\n  --surface: #ffffff;\n  --text: #0f172a;\n  --accent: #0284c7;\n}\n[data-theme=\"dark\"] {\n  --surface: #111827;\n  --text: #f1f5f9;\n  --accent: #38bdf8;\n}\n.panel {\n  background: var(--surface);\n  color: var(--text);\n  border-top: 3px solid var(--accent);\n}",
                "output": "Toggling data-theme='dark' on <html> switches panel colors seamlessly.",
                "lineByLine": [
                  "Line 1 (`:root {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (Comment): surface: #ffffff;",
                  "Line 3 (Comment): text: #0f172a;",
                  "Line 4 (Comment): accent: #0284c7;",
                  "Line 5 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`[data-theme=\"dark\"] {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: var(--surface) resolves dynamically to whichever theme scope is active."
                ]
              }
            ],
            "useCases": [
              "Applying CSS Custom Properties & Dark Mode in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting the -- prefix on custom properties. Fix: Name variables semantically (--surface, --text-muted) rather than by color (--blue)."
            ],
            "bestPractices": [
              "Name variables semantically (--surface, --text-muted) rather than by color (--blue)."
            ],
            "recap": "CSS custom properties power clean, instant light and dark modes.",
            "practice": "Define --card-bg and --card-text for both light and dark themes.",
            "solution": ":root{--card-bg:#fff;--card-text:#111}[data-theme='dark']{--card-bg:#111827;--card-text:#f8fafc}"
          }
        ],
        "practicalTask": {
          "title": "CSS Custom Properties & Dark Mode Mini-Task",
          "goal": "Practice CSS Custom Properties & Dark Mode in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how CSS Custom Properties & Dark Mode behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ":root {\n  --surface: #ffffff;\n  --text: #0f172a;\n  --accent: #0284c7;\n}\n[data-theme=\"dark\"] {\n  --surface: #111827;\n  --text: #f1f5f9;\n  --accent: #38bdf8;\n}\n.panel {\n  background: var(--surface);\n  color: var(--text);\n  border-top: 3px solid var(--accent);\n}",
          "expected": "Toggling data-theme='dark' on <html> switches panel colors seamlessly."
        },
        "quiz": [
          {
            "q": "In CSS (CSS Custom Properties & Dark Mode), which practice should you follow to avoid common mistakes?",
            "options": [
              "Name variables semantically (--surface, --text-muted) rather than by color (--blue).",
              "Forgetting the -- prefix on custom properties.",
              "Skip testing edge cases and assume defaults handle CSS Custom Properties & Dark Mode",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Name variables semantically (--surface, --text-muted) rather than by color (--blue)."
          }
        ]
      },
      {
        "title": "11. States, Focus Rings & Accessibility",
        "summary": "Style :hover, :active, :disabled, and clear :focus-visible rings.",
        "lessons": [
          {
            "title": ":focus-visible & Interactive States",
            "overview": ":focus-visible shows keyboard focus outlines for Tab users while hiding distracting click boxes for mouse users.",
            "why": "Keeps interfaces accessible without hurting visual polish.",
            "steps": [
              "Start with the core goal: :focus-visible shows keyboard focus outlines for Tab users while hiding distracting click boxes for mouse users.",
              "Study the standard syntax pattern (`:focus-visible { outline: 2px solid #0284c7; outline-offset: 2px; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Crisp blue focus ring appears when navigating via Tab.`).",
              "Avoid common pitfalls (Hiding focus outlines with outline: none without replacement), then try the Practice Exercise below before moving on."
            ],
            "syntax": ":focus-visible { outline: 2px solid #0284c7; outline-offset: 2px; }",
            "examples": [
              {
                "title": ":focus-visible & Interactive States — Simple Example",
                "lang": "CSS",
                "code": "button:focus-visible {\n  outline: 2px solid #38bdf8;\n  outline-offset: 3px;\n}",
                "output": "Crisp blue focus ring appears when navigating via Tab.",
                "lineByLine": [
                  "Line 1 (`button:focus-visible {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`outline: 2px solid #38bdf8;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`outline-offset: 3px;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: outline-offset adds breathing room around the element."
                ]
              }
            ],
            "useCases": [
              "Applying :focus-visible & Interactive States in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Hiding focus outlines with outline: none without replacement. Fix: Respect @media (prefers-reduced-motion: reduce)."
            ],
            "bestPractices": [
              "Respect @media (prefers-reduced-motion: reduce)."
            ],
            "recap": ":focus-visible & Interactive States lets you :focus-visible shows keyboard focus outlines for tab users while hiding distracting click boxes for mouse users in CSS. Key rule to remember: Respect @media (prefers-reduced-motion: reduce).",
            "practice": "Style disabled buttons at 50% opacity.",
            "solution": "button:disabled { opacity: 0.5; cursor: not-allowed; }"
          }
        ],
        "practicalTask": {
          "title": "States, Focus Rings & Accessibility Mini-Task",
          "goal": "Practice States, Focus Rings & Accessibility in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how :focus-visible & Interactive States behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "button:focus-visible {\n  outline: 2px solid #38bdf8;\n  outline-offset: 3px;\n}",
          "expected": "Crisp blue focus ring appears when navigating via Tab."
        },
        "quiz": [
          {
            "q": "In CSS (States, Focus Rings & Accessibility), which practice should you follow to avoid common mistakes?",
            "options": [
              "Respect @media (prefers-reduced-motion: reduce).",
              "Hiding focus outlines with outline: none without replacement.",
              "Skip testing edge cases and assume defaults handle States, Focus Rings & Accessibility",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Respect @media (prefers-reduced-motion: reduce)."
          }
        ]
      },
      {
        "title": "12. Transitions, Transforms & Subtle Animations",
        "summary": "Animate hover lifts and fades smoothly at 60fps.",
        "lessons": [
          {
            "title": "GPU-Friendly transition & transform",
            "overview": "Animating transform and opacity runs smoothly on the GPU without triggering costly layout reflows.",
            "why": "Hover feedback feels snappy and premium when kept subtle (~0.2s).",
            "steps": [
              "Start with the core goal: Animating transform and opacity runs smoothly on the GPU without triggering costly layout reflows.",
              "Study the standard syntax pattern (`.card { transition: transform 0.2s ease, box-shadow 0.2s ease; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Card lifts 4px smoothly on hover.`).",
              "Avoid common pitfalls (Animating height or margin on hover, causing janky layout jitter), then try the Practice Exercise below before moving on."
            ],
            "syntax": ".card { transition: transform 0.2s ease, box-shadow 0.2s ease; }\n.card:hover { transform: translateY(-4px); }",
            "examples": [
              {
                "title": "GPU-Friendly transition & transform — Simple Example",
                "lang": "CSS",
                "code": ".card {\n  transition: transform 0.2s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n}",
                "output": "Card lifts 4px smoothly on hover.",
                "lineByLine": [
                  "Line 1 (`.card {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`transition: transform 0.2s ease;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`.card:hover {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`transform: translateY(-4px);`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: translateY(-4px) avoids pushing neighboring elements."
                ]
              }
            ],
            "useCases": [
              "Applying GPU-Friendly transition & transform in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Animating height or margin on hover, causing janky layout jitter. Fix: Keep transitions fast (150–250ms) and disable if prefers-reduced-motion."
            ],
            "bestPractices": [
              "Keep transitions fast (150–250ms) and disable if prefers-reduced-motion."
            ],
            "recap": "GPU-Friendly transition & transform lets you animating transform and opacity runs smoothly on the gpu without triggering costly layout reflows in CSS. Key rule to remember: Keep transitions fast (150–250ms) and disable if prefers-reduced-motion.",
            "practice": "Add a 0.2s background transition on .btn.",
            "solution": ".btn { transition: background-color 0.2s ease; }"
          }
        ],
        "practicalTask": {
          "title": "Transitions, Transforms & Subtle Animations Mini-Task",
          "goal": "Practice Transitions, Transforms & Subtle Animations in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how GPU-Friendly transition & transform behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".card {\n  transition: transform 0.2s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n}",
          "expected": "Card lifts 4px smoothly on hover."
        },
        "quiz": [
          {
            "q": "In CSS (Transitions, Transforms & Subtle Animations), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep transitions fast (150–250ms) and disable if prefers-reduced-motion.",
              "Animating height or margin on hover, causing janky layout jitter.",
              "Skip testing edge cases and assume defaults handle Transitions, Transforms & Subtle Animations",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep transitions fast (150–250ms) and disable if prefers-reduced-motion."
          }
        ]
      },
      {
        "title": "13. Shadows, Borders & Glassmorphism",
        "summary": "Add visual depth with layered shadows and backdrop-filter.",
        "lessons": [
          {
            "title": "Soft Shadows & Frosted Navbar",
            "overview": "Subtle multi-layered box-shadows and backdrop-filter: blur() separate sticky headers and cards cleanly.",
            "why": "Modern UI depth comes from subtle 1px borders + soft alpha shadows.",
            "steps": [
              "Start with the core goal: Subtle multi-layered box-shadows and backdrop-filter: blur() separate sticky headers and cards cleanly.",
              "Study the standard syntax pattern (`header { background: rgba(255,255,255,0.85); backdrop-filter: blur(12px); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Sticky bar gently blurs scrolling content underneath.`).",
              "Avoid common pitfalls (Heavy harsh black drop-shadows (box-shadow: 0 10px 20px black)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "header { background: rgba(255,255,255,0.85); backdrop-filter: blur(12px); }",
            "examples": [
              {
                "title": "Soft Shadows & Frosted Navbar — Simple Example",
                "lang": "CSS",
                "code": ".glass-bar {\n  background: rgba(15, 23, 42, 0.85);\n  backdrop-filter: blur(12px);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}",
                "output": "Sticky bar gently blurs scrolling content underneath.",
                "lineByLine": [
                  "Line 1 (`.glass-bar {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`background: rgba(15, 23, 42, 0.85);`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`backdrop-filter: blur(12px);`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`border-bottom: 1px solid rgba(255, 255, 255, 0.1);`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Always keep fallback background opacity high enough for text readability."
                ]
              }
            ],
            "useCases": [
              "Applying Soft Shadows & Frosted Navbar in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Heavy harsh black drop-shadows (box-shadow: 0 10px 20px black). Fix: Keep shadow alpha subtle (0.06–0.15 in light mode)."
            ],
            "bestPractices": [
              "Keep shadow alpha subtle (0.06–0.15 in light mode)."
            ],
            "recap": "Soft Shadows & Frosted Navbar lets you subtle multi-layered box-shadows and backdrop-filter: blur() separate sticky headers and cards cleanly in CSS. Key rule to remember: Keep shadow alpha subtle (0.06–0.15 in light mode).",
            "practice": "Give .panel a subtle shadow and 12px radius.",
            "solution": ".panel { border-radius: 12px; box-shadow: 0 8px 24px rgba(15,23,42,0.08); }"
          }
        ],
        "practicalTask": {
          "title": "Shadows, Borders & Glassmorphism Mini-Task",
          "goal": "Practice Shadows, Borders & Glassmorphism in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Soft Shadows & Frosted Navbar behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".glass-bar {\n  background: rgba(15, 23, 42, 0.85);\n  backdrop-filter: blur(12px);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}",
          "expected": "Sticky bar gently blurs scrolling content underneath."
        },
        "quiz": [
          {
            "q": "In CSS (Shadows, Borders & Glassmorphism), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep shadow alpha subtle (0.06–0.15 in light mode).",
              "Heavy harsh black drop-shadows (box-shadow: 0 10px 20px black).",
              "Skip testing edge cases and assume defaults handle Shadows, Borders & Glassmorphism",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep shadow alpha subtle (0.06–0.15 in light mode)."
          }
        ]
      },
      {
        "title": "14. Forms & Custom Input Styling",
        "summary": "Style crisp inputs, textareas, and focus rings consistently.",
        "lessons": [
          {
            "title": "Styling Inputs & Focus States",
            "overview": "Reset default border/font inheritance (font-family: inherit) so inputs match your site typography.",
            "why": "By default browsers give inputs tiny system fonts that clash with your UI.",
            "steps": [
              "Start with the core goal: Reset default border/font inheritance (font-family: inherit) so inputs match your site typography.",
              "Study the standard syntax pattern (`input { font: inherit; padding: 10px 14px; border: 1px solid #cbd5e1; border-radius: 8px; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Input displays a soft accessible blue glow when focused.`).",
              "Avoid common pitfalls (Forgetting font-family: inherit on buttons and inputs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "input { font: inherit; padding: 10px 14px; border: 1px solid #cbd5e1; border-radius: 8px; }",
            "examples": [
              {
                "title": "Styling Inputs & Focus States — Simple Example",
                "lang": "CSS",
                "code": ".input:focus {\n  outline: none;\n  border-color: #0284c7;\n  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);\n}",
                "output": "Input displays a soft accessible blue glow when focused.",
                "lineByLine": [
                  "Line 1 (`.input:focus {`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`outline: none;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`border-color: #0284c7;`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`}`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: 3px translucent box-shadow replaces harsh default outline cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Styling Inputs & Focus States in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting font-family: inherit on buttons and inputs. Fix: Keep tap targets at least 40px tall on mobile."
            ],
            "bestPractices": [
              "Keep tap targets at least 40px tall on mobile."
            ],
            "recap": "Styling Inputs & Focus States lets you reset default border/font inheritance (font-family: inherit) so inputs match your site typography in CSS. Key rule to remember: Keep tap targets at least 40px tall on mobile.",
            "practice": "Make textarea inherit page font.",
            "solution": "textarea { font-family: inherit; }"
          }
        ],
        "practicalTask": {
          "title": "Forms & Custom Input Styling Mini-Task",
          "goal": "Practice Forms & Custom Input Styling in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Styling Inputs & Focus States behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".input:focus {\n  outline: none;\n  border-color: #0284c7;\n  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);\n}",
          "expected": "Input displays a soft accessible blue glow when focused."
        },
        "quiz": [
          {
            "q": "In CSS (Forms & Custom Input Styling), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep tap targets at least 40px tall on mobile.",
              "Forgetting font-family: inherit on buttons and inputs.",
              "Skip testing edge cases and assume defaults handle Forms & Custom Input Styling",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep tap targets at least 40px tall on mobile."
          }
        ]
      },
      {
        "title": "15. CSS Architecture & Maintainability",
        "summary": "Organize stylesheets with tokens, components, and zero unused bloat.",
        "lessons": [
          {
            "title": "Design Tokens & Clean Organization",
            "overview": "Group CSS into Reset -> Tokens (:root) -> Layout -> Components -> Utilities.",
            "why": "Predictable structure keeps multi-page platforms like Techspace easy to scale.",
            "steps": [
              "Start with the core goal: Group CSS into Reset -> Tokens (:root) -> Layout -> Components -> Utilities.",
              "Study the standard syntax pattern (`/* 1. Tokens  2. Base  3. Layout  4. Components */`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Clean composable base + modifier classes.`).",
              "Avoid common pitfalls (Duplicating identical .card rules 3 times in one stylesheet), then try the Practice Exercise below before moving on."
            ],
            "syntax": "/* 1. Tokens  2. Base  3. Layout  4. Components */",
            "examples": [
              {
                "title": "Design Tokens & Clean Organization — Simple Example",
                "lang": "CSS",
                "code": ".btn { padding: 10px 18px; border-radius: 8px; font-weight: 700; }\n.btn-primary { background: #0284c7; color: #fff; }",
                "output": "Clean composable base + modifier classes.",
                "lineByLine": [
                  "Line 1 (`.btn { padding: 10px 18px; border-radius: 8px; font-weight: 700; }`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`.btn-primary { background: #0284c7; color: #fff; }`): Executes a core CSS step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Modifier classes avoid repeating padding and font rules."
                ]
              }
            ],
            "useCases": [
              "Applying Design Tokens & Clean Organization in day-to-day CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Duplicating identical .card rules 3 times in one stylesheet. Fix: Audit styles periodically and test light/dark modes together."
            ],
            "bestPractices": [
              "Audit styles periodically and test light/dark modes together."
            ],
            "recap": "Design Tokens & Clean Organization lets you group css into reset -> tokens (:root) -> layout -> components -> utilities in CSS. Key rule to remember: Audit styles periodically and test light/dark modes together.",
            "practice": "Create a .btn-danger modifier.",
            "solution": ".btn-danger { background: #dc2626; color: #fff; }"
          }
        ],
        "practicalTask": {
          "title": "CSS Architecture & Maintainability Mini-Task",
          "goal": "Practice CSS Architecture & Maintainability in CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Design Tokens & Clean Organization behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": ".btn { padding: 10px 18px; border-radius: 8px; font-weight: 700; }\n.btn-primary { background: #0284c7; color: #fff; }",
          "expected": "Clean composable base + modifier classes."
        },
        "quiz": [
          {
            "q": "In CSS (CSS Architecture & Maintainability), which practice should you follow to avoid common mistakes?",
            "options": [
              "Audit styles periodically and test light/dark modes together.",
              "Duplicating identical .card rules 3 times in one stylesheet.",
              "Skip testing edge cases and assume defaults handle CSS Architecture & Maintainability",
              "Copy code blindly without checking CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Audit styles periodically and test light/dark modes together."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Responsive Dashboard UI Layout",
        "difficulty": "Beginner",
        "description": "Style a modern sidebar + topbar + responsive card grid dashboard using pure CSS Grid, Flexbox, and custom properties.",
        "skills": [
          "CSS Grid",
          "Flexbox",
          "Media Queries",
          "CSS Variables"
        ],
        "requirements": [
          "2-column desktop layout collapsing to 1 column under 768px.",
          "Light/dark mode variable overrides."
        ],
        "setup": "Open Techspace Playground in Web mode.",
        "plan": [
          "Create .app-shell with grid-template-columns: 240px 1fr.",
          "Collapse sidebar at @media (max-width: 768px).",
          "Style stat cards with subtle borders and hover states."
        ],
        "starterCode": ".shell { display: grid; grid-template-columns: 240px 1fr; min-height: 100vh; }\n@media (max-width: 768px) { .shell { grid-template-columns: 1fr; } }",
        "explanation": "CSS Grid area sizing lets major page landmarks adapt cleanly at mobile breakpoints.",
        "expectedResult": "A crisp, zero-framework responsive admin layout.",
        "extensions": [
          "Add sticky sidebar scrolling and prefers-reduced-motion support."
        ]
      }
    ]
  },
  "typescript": {
    "id": "typescript",
    "title": "TypeScript",
    "category": "Frontend Development",
    "difficulty": "Intermediate",
    "intro": "TypeScript adds static types on top of JavaScript, catching typos, null bugs, and API contract mismatches in your editor before code ever runs.",
    "prerequisites": [
      "Basic JavaScript (variables, functions, objects, arrays)"
    ],
    "outcomes": [
      "Annotate primitives, arrays, unions, interfaces, and function signatures",
      "Build reusable type-safe helpers with Generics and Utility Types",
      "Integrate TypeScript cleanly with React and Node.js projects"
    ],
    "modules": [
      {
        "title": "1. TypeScript Setup & Why Static Types",
        "summary": "Understand TypeScript compilation (tsc) and how types prevent runtime surprises.",
        "lessons": [
          {
            "title": "Compiler & Strict Mode",
            "overview": "TypeScript adds compile-time type checking on top of JavaScript and compiles to clean JS.",
            "why": "Catches misspelled properties and wrong argument types in your editor before deployment.",
            "steps": [
              "Start with the core goal: TypeScript adds compile-time type checking on top of JavaScript and compiles to clean JS.",
              "Study the standard syntax pattern (`const msg: string = 'Hello TS';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Welcome, Asha`).",
              "Avoid common pitfalls (Leaving strict: false, which hides null/undefined bugs), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const msg: string = 'Hello TS';",
            "examples": [
              {
                "title": "Compiler & Strict Mode — Simple Example",
                "lang": "TypeScript",
                "code": "function greet(name: string): string {\n  return `Welcome, ${name}`;\n}\nconsole.log(greet('Asha'));",
                "output": "Welcome, Asha",
                "lineByLine": [
                  "Line 1 (`function greet(name: string): string {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`return `Welcome, ${name}`;`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`}`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`console.log(greet('Asha'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: ': string' checks both input and return type."
                ]
              }
            ],
            "useCases": [
              "Applying Compiler & Strict Mode in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Leaving strict: false, which hides null/undefined bugs. Fix: Turn on strict: true on all new TS projects."
            ],
            "bestPractices": [
              "Turn on strict: true on all new TS projects."
            ],
            "recap": "Compiler & Strict Mode lets you typescript adds compile-time type checking on top of javascript and compiles to clean js in TypeScript. Key rule to remember: Turn on strict: true on all new TS projects.",
            "practice": "Type a numeric variable age = 21.",
            "solution": "const age: number = 21;"
          }
        ],
        "practicalTask": {
          "title": "TypeScript Setup & Why Static Types Mini-Task",
          "goal": "Practice TypeScript Setup & Why Static Types in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Compiler & Strict Mode behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function greet(name: string): string {\n  return `Welcome, ${name}`;\n}\nconsole.log(greet('Asha'));",
          "expected": "Welcome, Asha"
        },
        "quiz": [
          {
            "q": "In TypeScript (TypeScript Setup & Why Static Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Turn on strict: true on all new TS projects.",
              "Leaving strict: false, which hides null/undefined bugs.",
              "Skip testing edge cases and assume defaults handle TypeScript Setup & Why Static Types",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Turn on strict: true on all new TS projects."
          }
        ]
      },
      {
        "title": "2. Basic Types, Inference & Union Types",
        "summary": "Annotate primitives and combine allowed types with |.",
        "lessons": [
          {
            "title": "Basic Types, Inference & Union Types",
            "overview": "TypeScript infers types automatically from values and lets you explicitly constrain parameters with annotations and union types (|).",
            "why": "Passing a string where a number is expected or accessing properties on null causes runtime crashes in plain JS; TS flags them immediately.",
            "steps": [
              "Annotate parameters and return types: function add(a: number, b: number): number.",
              "Combine allowed types with | (e.g., string | number).",
              "Narrow unions with typeof or === checks."
            ],
            "syntax": "let score: number = 95;\ntype ID = string | number;\nfunction formatId(id: ID): string {\n  return typeof id === 'number' ? `#${id}` : id.toUpperCase();\n}",
            "examples": [
              {
                "title": "Union Narrowing Function",
                "lang": "TypeScript",
                "code": "type Status = \"loading\" | \"success\" | \"error\";\n\nfunction renderBadge(status: Status, count?: number): string {\n  if (status === \"success\") {\n    return `Loaded ${count ?? 0} items`;\n  }\n  return `State: ${status}`;\n}\n\nconsole.log(renderBadge(\"success\", 12));",
                "output": "Loaded 12 items",
                "lineByLine": [
                  "type Status = ... restricts allowed string literals at compile time.",
                  "count?: number marks count as optional (number | undefined).",
                  "count ?? 0 safely falls back to 0 when undefined."
                ]
              }
            ],
            "useCases": [
              "Typing API response states",
              "Component props validation",
              "Preventing typo bugs"
            ],
            "commonErrors": [
              "Using 'any' everywhere, which disables type checking completely. Fix: Enable strict: true in tsconfig.json."
            ],
            "bestPractices": [
              "Enable strict: true in tsconfig.json.",
              "Prefer 'unknown' over 'any' when handling untrusted data."
            ],
            "recap": "TypeScript checks types at compile time and compiles down to clean standard JavaScript.",
            "practice": "Write a union type Role = 'student' | 'mentor' and a function returning permissions for each.",
            "solution": "type Role = 'student' | 'mentor';\nfunction perms(r: Role): string { return r === 'mentor' ? 'edit' : 'read'; }"
          }
        ],
        "practicalTask": {
          "title": "Basic Types, Inference & Union Types Mini-Task",
          "goal": "Practice Basic Types, Inference & Union Types in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Basic Types, Inference & Union Types behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "type Status = \"loading\" | \"success\" | \"error\";\n\nfunction renderBadge(status: Status, count?: number): string {\n  if (status === \"success\") {\n    return `Loaded ${count ?? 0} items`;\n  }\n  return `State: ${status}`;\n}\n\nconsole.log(renderBadge(\"success\", 12));",
          "expected": "Loaded 12 items"
        },
        "quiz": [
          {
            "q": "In TypeScript (Basic Types, Inference & Union Types), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable strict: true in tsconfig.json.",
              "Using 'any' everywhere, which disables type checking completely.",
              "Skip testing edge cases and assume defaults handle Basic Types, Inference & Union Types",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable strict: true in tsconfig.json."
          }
        ]
      },
      {
        "title": "3. Arrays, Tuples & Readonly Collections",
        "summary": "Type homogeneous arrays (string[]) and fixed-length tuples ([string, number]).",
        "lessons": [
          {
            "title": "Typed Arrays & Tuples",
            "overview": "Annotate lists with T[] and fixed positional pairs with [TypeA, TypeB].",
            "why": "Prevents pushing numbers into a list of user names accidentally.",
            "steps": [
              "Start with the core goal: Annotate lists with T[] and fixed positional pairs with [TypeA, TypeB].",
              "Study the standard syntax pattern (`const tags: string[] = ['TS', 'React'];`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Python: 88%`).",
              "Avoid common pitfalls (Mutating an input array passed to a helper when readonly T[] would prevent it), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const tags: string[] = ['TS', 'React'];",
            "examples": [
              {
                "title": "Typed Arrays & Tuples — Simple Example",
                "lang": "TypeScript",
                "code": "const entry: [string, number] = ['Python', 88];\nconsole.log(`${entry[0]}: ${entry[1]}%`);",
                "output": "Python: 88%",
                "lineByLine": [
                  "Line 1 (`const entry: [string, number] = ['Python', 88];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(`${entry[0]}: ${entry[1]}%`);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Tuple enforces string at index 0 and number at index 1."
                ]
              }
            ],
            "useCases": [
              "Applying Typed Arrays & Tuples in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Mutating an input array passed to a helper when readonly T[] would prevent it. Fix: Prefer readonly arrays on pure helper signatures."
            ],
            "bestPractices": [
              "Prefer readonly arrays on pure helper signatures."
            ],
            "recap": "Typed Arrays & Tuples lets you annotate lists with t[] and fixed positional pairs with [typea, typeb] in TypeScript. Key rule to remember: Prefer readonly arrays on pure helper signatures.",
            "practice": "Type a tuple holding [latitude, longitude] numbers.",
            "solution": "const coords: [number, number] = [16.3, 80.4];"
          }
        ],
        "practicalTask": {
          "title": "Arrays, Tuples & Readonly Collections Mini-Task",
          "goal": "Practice Arrays, Tuples & Readonly Collections in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Typed Arrays & Tuples behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const entry: [string, number] = ['Python', 88];\nconsole.log(`${entry[0]}: ${entry[1]}%`);",
          "expected": "Python: 88%"
        },
        "quiz": [
          {
            "q": "In TypeScript (Arrays, Tuples & Readonly Collections), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer readonly arrays on pure helper signatures.",
              "Mutating an input array passed to a helper when readonly T[] would prevent it.",
              "Skip testing edge cases and assume defaults handle Arrays, Tuples & Readonly Collections",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer readonly arrays on pure helper signatures."
          }
        ]
      },
      {
        "title": "4. Functions, Optional & Default Params",
        "summary": "Type parameters, optional flags (?), and void/Promise return types.",
        "lessons": [
          {
            "title": "Function Signatures",
            "overview": "TypeScript verifies argument count, optional parameters, and return shapes.",
            "why": "Documents function contracts automatically for your whole team.",
            "steps": [
              "Start with the core goal: TypeScript verifies argument count, optional parameters, and return shapes.",
              "Study the standard syntax pattern (`function calc(price: number, tax = 0.1): number { return price * (1 + tax); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Build: Passed`).",
              "Avoid common pitfalls (Putting a required parameter after an optional parameter), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function calc(price: number, tax = 0.1): number { return price * (1 + tax); }",
            "examples": [
              {
                "title": "Function Signatures — Simple Example",
                "lang": "TypeScript",
                "code": "function logStep(step: string, detail?: string): void {\n  console.log(detail ? `${step}: ${detail}` : step);\n}\nlogStep('Build', 'Passed');",
                "output": "Build: Passed",
                "lineByLine": [
                  "Line 1 (`function logStep(step: string, detail?: string): void {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(detail ? `${step}: ${detail}` : step);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`}`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`logStep('Build', 'Passed');`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: void indicates the function does not return a value."
                ]
              }
            ],
            "useCases": [
              "Applying Function Signatures in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Putting a required parameter after an optional parameter. Fix: Use default values (= 0) to avoid undefined checks inside the body."
            ],
            "bestPractices": [
              "Use default values (= 0) to avoid undefined checks inside the body."
            ],
            "recap": "Function Signatures lets you typescript verifies argument count, optional parameters, and return shapes in TypeScript. Key rule to remember: Use default values (= 0) to avoid undefined checks inside the body.",
            "practice": "Write a typed multiply(a, b) returning number.",
            "solution": "const multiply = (a: number, b: number): number => a * b;"
          }
        ],
        "practicalTask": {
          "title": "Functions, Optional & Default Params Mini-Task",
          "goal": "Practice Functions, Optional & Default Params in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Function Signatures behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function logStep(step: string, detail?: string): void {\n  console.log(detail ? `${step}: ${detail}` : step);\n}\nlogStep('Build', 'Passed');",
          "expected": "Build: Passed"
        },
        "quiz": [
          {
            "q": "In TypeScript (Functions, Optional & Default Params), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use default values (= 0) to avoid undefined checks inside the body.",
              "Putting a required parameter after an optional parameter.",
              "Skip testing edge cases and assume defaults handle Functions, Optional & Default Params",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use default values (= 0) to avoid undefined checks inside the body."
          }
        ]
      },
      {
        "title": "5. Interfaces & Type Aliases",
        "summary": "Describe object contracts cleanly with interface and type.",
        "lessons": [
          {
            "title": "Interfaces & Generics",
            "overview": "Interfaces describe object shapes; Generics (<T>) let functions and components work safely with any type without losing type info.",
            "why": "Without generics, reusable helpers like fetchJson() would return 'any', throwing away autocomplete.",
            "steps": [
              "Start with the core goal: Interfaces describe object shapes; Generics (<T>) let functions and components work safely with any type without losing type info.",
              "Study the standard syntax pattern (`interface ApiResult<T> { ok: boolean; data: T; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Types`).",
              "Avoid common pitfalls (Forgetting that interfaces disappear at runtime—you cannot use instanceof on an interface), then try the Practice Exercise below before moving on."
            ],
            "syntax": "interface ApiResult<T> { ok: boolean; data: T; }",
            "examples": [
              {
                "title": "Generic First-Item Helper & Interface",
                "lang": "TypeScript",
                "code": "interface Lesson {\n  id: number;\n  title: string;\n  completed: boolean;\n}\n\nfunction firstItem<T>(items: T[]): T | undefined {\n  return items[0];\n}\n\nconst lessons: Lesson[] = [{ id: 1, title: \"Types\", completed: true }];\nconst top = firstItem(lessons);\nconsole.log(top?.title);",
                "output": "Types",
                "lineByLine": [
                  "firstItem<T> preserves the exact element type Lesson | undefined.",
                  "Optional chaining (?.) prevents crashing on an empty array."
                ]
              }
            ],
            "useCases": [
              "Applying Interfaces & Generics in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting that interfaces disappear at runtime—you cannot use instanceof on an interface."
            ],
            "bestPractices": [
              "Use readonly for properties that should not be mutated."
            ],
            "recap": "Interfaces enforce object shapes; generics preserve type safety across reusable code.",
            "practice": "Create a generic wrap<T>(value: T): { value: T } function.",
            "solution": "function wrap<T>(value: T): { value: T } { return { value }; }"
          }
        ],
        "practicalTask": {
          "title": "Interfaces & Type Aliases Mini-Task",
          "goal": "Practice Interfaces & Type Aliases in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Interfaces & Generics behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "interface Lesson {\n  id: number;\n  title: string;\n  completed: boolean;\n}\n\nfunction firstItem<T>(items: T[]): T | undefined {\n  return items[0];\n}\n\nconst lessons: Lesson[] = [{ id: 1, title: \"Types\", completed: true }];\nconst top = firstItem(lessons);\nconsole.log(top?.title);",
          "expected": "Types"
        },
        "quiz": [
          {
            "q": "In TypeScript (Interfaces & Type Aliases), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use readonly for properties that should not be mutated.",
              "Forgetting that interfaces disappear at runtime—you cannot use instanceof on an interface.",
              "Skip testing edge cases and assume defaults handle Interfaces & Type Aliases",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use readonly for properties that should not be mutated."
          }
        ]
      },
      {
        "title": "6. Literal Types & Discriminated Unions",
        "summary": "Model finite UI states cleanly with tagged union objects.",
        "lessons": [
          {
            "title": "Discriminated Unions",
            "overview": "A discriminated union pairs a shared literal tag field (kind or status) with variant-specific fields.",
            "why": "TypeScript narrows exact properties inside switch/if automatically.",
            "steps": [
              "Start with the core goal: A discriminated union pairs a shared literal tag field (kind or status) with variant-specific fields.",
              "Study the standard syntax pattern (`type Res = { ok: true; data: string } | { ok: false; error: string };`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Value: 42`).",
              "Avoid common pitfalls (Using one interface with 5 optional fields instead of a clean union), then try the Practice Exercise below before moving on."
            ],
            "syntax": "type Res = { ok: true; data: string } | { ok: false; error: string };",
            "examples": [
              {
                "title": "Discriminated Unions — Simple Example",
                "lang": "TypeScript",
                "code": "type Result = { ok: true; value: number } | { ok: false; error: string };\nfunction show(r: Result): string {\n  return r.ok ? `Value: ${r.value}` : `Error: ${r.error}`;\n}\nconsole.log(show({ ok: true, value: 42 }));",
                "output": "Value: 42",
                "lineByLine": [
                  "Line 1 (`type Result = { ok: true; value: number } | { ok: false; error: string };`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`function show(r: Result): string {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return r.ok ? `Value: ${r.value}` : `Error: ${r.error}`;`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log(show({ ok: true, value: 42 }));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: When r.ok is true, r.value is guaranteed to exist."
                ]
              }
            ],
            "useCases": [
              "Applying Discriminated Unions in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using one interface with 5 optional fields instead of a clean union."
            ],
            "bestPractices": [
              "Model loading/success/error states as discriminated unions."
            ],
            "recap": "Discriminated Unions lets you a discriminated union pairs a shared literal tag field (kind or status) with variant-specific fields in TypeScript. Key rule to remember: Model loading/success/error states as discriminated unions.",
            "practice": "Add a 'loading' state to Status.",
            "solution": "type Status = { state: 'loading' } | { state: 'ready'; count: number };"
          }
        ],
        "practicalTask": {
          "title": "Literal Types & Discriminated Unions Mini-Task",
          "goal": "Practice Literal Types & Discriminated Unions in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Discriminated Unions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "type Result = { ok: true; value: number } | { ok: false; error: string };\nfunction show(r: Result): string {\n  return r.ok ? `Value: ${r.value}` : `Error: ${r.error}`;\n}\nconsole.log(show({ ok: true, value: 42 }));",
          "expected": "Value: 42"
        },
        "quiz": [
          {
            "q": "In TypeScript (Literal Types & Discriminated Unions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Model loading/success/error states as discriminated unions.",
              "Using one interface with 5 optional fields instead of a clean union.",
              "Skip testing edge cases and assume defaults handle Literal Types & Discriminated Unions",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Model loading/success/error states as discriminated unions."
          }
        ]
      },
      {
        "title": "7. Type Narrowing & Type Guards",
        "summary": "Narrow unknown/union values safely using typeof, in, and custom guards.",
        "lessons": [
          {
            "title": "typeof, in & Custom Predicates",
            "overview": "Type narrowing refines broad unions into exact types inside conditional blocks.",
            "why": "Safely handle external JSON or mixed inputs without unsafe 'as' casts.",
            "steps": [
              "Start with the core goal: Type narrowing refines broad unions into exact types inside conditional blocks.",
              "Study the standard syntax pattern (`if (typeof val === 'number') val.toFixed(2);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`2`).",
              "Avoid common pitfalls (Blindly forcing types with 'as any' instead of narrowing), then try the Practice Exercise below before moving on."
            ],
            "syntax": "if (typeof val === 'number') val.toFixed(2);",
            "examples": [
              {
                "title": "typeof, in & Custom Predicates — Simple Example",
                "lang": "TypeScript",
                "code": "function printLen(x: string | string[]) {\n  console.log(typeof x === 'string' ? x.length : x.length);\n}\nprintLen(['a', 'b']);",
                "output": "2",
                "lineByLine": [
                  "Line 1 (`function printLen(x: string | string[]) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log(typeof x === 'string' ? x.length : x.length);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`}`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`printLen(['a', 'b']);`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Inside each branch TS knows the exact type."
                ]
              }
            ],
            "useCases": [
              "Applying typeof, in & Custom Predicates in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Blindly forcing types with 'as any' instead of narrowing."
            ],
            "bestPractices": [
              "Use 'unknown' + narrowing at API boundaries."
            ],
            "recap": "typeof, in & Custom Predicates lets you type narrowing refines broad unions into exact types inside conditional blocks in TypeScript. Key rule to remember: Use 'unknown' + narrowing at API boundaries.",
            "practice": "Narrow a string | null value safely.",
            "solution": "function upper(s: string | null) { return s ? s.toUpperCase() : ''; }"
          }
        ],
        "practicalTask": {
          "title": "Type Narrowing & Type Guards Mini-Task",
          "goal": "Practice Type Narrowing & Type Guards in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how typeof, in & Custom Predicates behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function printLen(x: string | string[]) {\n  console.log(typeof x === 'string' ? x.length : x.length);\n}\nprintLen(['a', 'b']);",
          "expected": "2"
        },
        "quiz": [
          {
            "q": "In TypeScript (Type Narrowing & Type Guards), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use 'unknown' + narrowing at API boundaries.",
              "Blindly forcing types with 'as any' instead of narrowing.",
              "Skip testing edge cases and assume defaults handle Type Narrowing & Type Guards",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use 'unknown' + narrowing at API boundaries."
          }
        ]
      },
      {
        "title": "8. Generics in Functions & Interfaces",
        "summary": "Write reusable type-safe helpers and wrappers with <T>.",
        "lessons": [
          {
            "title": "Generic Functions & Boxes",
            "overview": "Generics act as type placeholders (<T>) resolved automatically from call arguments.",
            "why": "Allows a single utility to support Users, Courses, or Tasks with full autocomplete.",
            "steps": [
              "Start with the core goal: Generics act as type placeholders (<T>) resolved automatically from call arguments.",
              "Study the standard syntax pattern (`function identity<T>(x: T): T { return x; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`3`).",
              "Avoid common pitfalls (Creating duplicate interfaces UserResponse, CourseResponse instead of ApiResponse<T>), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function identity<T>(x: T): T { return x; }",
            "examples": [
              {
                "title": "Generic Functions & Boxes — Simple Example",
                "lang": "TypeScript",
                "code": "interface Box<T> { items: T[]; }\nconst nums: Box<number> = { items: [1, 2, 3] };\nconsole.log(nums.items.length);",
                "output": "3",
                "lineByLine": [
                  "Line 1 (`interface Box<T> { items: T[]; }`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const nums: Box<number> = { items: [1, 2, 3] };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(nums.items.length);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Box<number> guarantees items can only contain numbers."
                ]
              }
            ],
            "useCases": [
              "Applying Generic Functions & Boxes in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Creating duplicate interfaces UserResponse, CourseResponse instead of ApiResponse<T>."
            ],
            "bestPractices": [
              "Let TypeScript infer <T> from arguments whenever obvious."
            ],
            "recap": "Generic Functions & Boxes lets you generics act as type placeholders (<t>) resolved automatically from call arguments in TypeScript. Key rule to remember: Let TypeScript infer <T> from arguments whenever obvious.",
            "practice": "Write a generic last<T>(arr: T[]): T | undefined.",
            "solution": "function last<T>(arr: T[]): T | undefined { return arr[arr.length - 1]; }"
          }
        ],
        "practicalTask": {
          "title": "Generics in Functions & Interfaces Mini-Task",
          "goal": "Practice Generics in Functions & Interfaces in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Generic Functions & Boxes behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "interface Box<T> { items: T[]; }\nconst nums: Box<number> = { items: [1, 2, 3] };\nconsole.log(nums.items.length);",
          "expected": "3"
        },
        "quiz": [
          {
            "q": "In TypeScript (Generics in Functions & Interfaces), which practice should you follow to avoid common mistakes?",
            "options": [
              "Let TypeScript infer <T> from arguments whenever obvious.",
              "Creating duplicate interfaces UserResponse, CourseResponse instead of ApiResponse<T>.",
              "Skip testing edge cases and assume defaults handle Generics in Functions & Interfaces",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Let TypeScript infer <T> from arguments whenever obvious."
          }
        ]
      },
      {
        "title": "9. Built-in Utility Types (Partial, Pick, Omit, Record)",
        "summary": "Derive new types from existing interfaces without duplicating code.",
        "lessons": [
          {
            "title": "Partial, Pick, Omit & Record",
            "overview": "Utility types transform object interfaces cleanly: Partial makes fields optional, Omit drops fields, Pick keeps subsets.",
            "why": "Prevents drift when updating a User model in one place.",
            "steps": [
              "Start with the core goal: Utility types transform object interfaces cleanly: Partial makes fields optional, Omit drops fields, Pick keeps subsets.",
              "Study the standard syntax pattern (`type UserPatch = Partial<User>;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`TS`).",
              "Avoid common pitfalls (Copy-pasting an interface just to remove 'id'), then try the Practice Exercise below before moving on."
            ],
            "syntax": "type UserPatch = Partial<User>;",
            "examples": [
              {
                "title": "Partial, Pick, Omit & Record — Simple Example",
                "lang": "TypeScript",
                "code": "interface Course { id: number; title: string; hours: number; }\ntype NewCourse = Omit<Course, 'id'>;\nconst draft: NewCourse = { title: 'TS', hours: 8 };\nconsole.log(draft.title);",
                "output": "TS",
                "lineByLine": [
                  "Line 1 (`interface Course { id: number; title: string; hours: number; }`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`type NewCourse = Omit<Course, 'id'>;`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const draft: NewCourse = { title: 'TS', hours: 8 };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log(draft.title);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: NewCourse automatically stays synced with Course."
                ]
              }
            ],
            "useCases": [
              "Applying Partial, Pick, Omit & Record in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Copy-pasting an interface just to remove 'id'. Fix: Use Record<string, number> for typed dictionaries."
            ],
            "bestPractices": [
              "Use Record<string, number> for typed dictionaries."
            ],
            "recap": "Partial, Pick, Omit & Record lets you utility types transform object interfaces cleanly: partial makes fields optional, omit drops fields, pick keeps subsets in TypeScript. Key rule to remember: Use Record<string, number> for typed dictionaries.",
            "practice": "Create a type with only 'title' from Course.",
            "solution": "type CourseTitle = Pick<Course, 'title'>;"
          }
        ],
        "practicalTask": {
          "title": "Built-in Utility Types (Partial, Pick, Omit, Record) Mini-Task",
          "goal": "Practice Built-in Utility Types (Partial, Pick, Omit, Record) in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Partial, Pick, Omit & Record behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "interface Course { id: number; title: string; hours: number; }\ntype NewCourse = Omit<Course, 'id'>;\nconst draft: NewCourse = { title: 'TS', hours: 8 };\nconsole.log(draft.title);",
          "expected": "TS"
        },
        "quiz": [
          {
            "q": "In TypeScript (Built-in Utility Types (Partial, Pick, Omit, Record)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use Record<string, number> for typed dictionaries.",
              "Copy-pasting an interface just to remove 'id'.",
              "Skip testing edge cases and assume defaults handle Built-in Utility Types (Partial, Pick, Omit, Record)",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use Record<string, number> for typed dictionaries."
          }
        ]
      },
      {
        "title": "10. Enums vs const Objects (as const)",
        "summary": "Represent fixed option sets cleanly without enum runtime bloat.",
        "lessons": [
          {
            "title": "as const Objects & String Unions",
            "overview": "'as const' freezes an object's literal values so TypeScript infers exact string unions.",
            "why": "Produces zero extra runtime wrapper code compared to traditional TS enums.",
            "steps": [
              "Start with the core goal: 'as const' freezes an object's literal values so TypeScript infers exact string unions.",
              "Study the standard syntax pattern (`const LEVEL = { BEG: 'Beginner', ADV: 'Advanced' } as const;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Beginner`).",
              "Avoid common pitfalls (Using numeric enums where passing 99 compiles silently in older TS), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const LEVEL = { BEG: 'Beginner', ADV: 'Advanced' } as const;",
            "examples": [
              {
                "title": "as const Objects & String Unions — Simple Example",
                "lang": "TypeScript",
                "code": "const DIFF = { B: 'Beginner', I: 'Intermediate' } as const;\ntype Diff = typeof DIFF[keyof typeof DIFF];\nconst d: Diff = DIFF.B;\nconsole.log(d);",
                "output": "Beginner",
                "lineByLine": [
                  "Line 1 (`const DIFF = { B: 'Beginner', I: 'Intermediate' } as const;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`type Diff = typeof DIFF[keyof typeof DIFF];`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const d: Diff = DIFF.B;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log(d);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Diff equals 'Beginner' | 'Intermediate'."
                ]
              }
            ],
            "useCases": [
              "Applying as const Objects & String Unions in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using numeric enums where passing 99 compiles silently in older TS. Fix: Prefer union strings or 'as const' maps."
            ],
            "bestPractices": [
              "Prefer union strings or 'as const' maps."
            ],
            "recap": "as const Objects & String Unions lets you 'as const' freezes an object's literal values so typescript infers exact string unions in TypeScript. Key rule to remember: Prefer union strings or 'as const' maps.",
            "practice": "Create an as-const THEME object for 'light' | 'dark'.",
            "solution": "const THEME = { LIGHT: 'light', DARK: 'dark' } as const;"
          }
        ],
        "practicalTask": {
          "title": "Enums vs const Objects (as const) Mini-Task",
          "goal": "Practice Enums vs const Objects (as const) in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how as const Objects & String Unions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const DIFF = { B: 'Beginner', I: 'Intermediate' } as const;\ntype Diff = typeof DIFF[keyof typeof DIFF];\nconst d: Diff = DIFF.B;\nconsole.log(d);",
          "expected": "Beginner"
        },
        "quiz": [
          {
            "q": "In TypeScript (Enums vs const Objects (as const)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer union strings or 'as const' maps.",
              "Using numeric enums where passing 99 compiles silently in older TS.",
              "Skip testing edge cases and assume defaults handle Enums vs const Objects (as const)",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer union strings or 'as const' maps."
          }
        ]
      },
      {
        "title": "11. Classes, Access Modifiers & Implements",
        "summary": "Enforce interface contracts on TypeScript classes cleanly.",
        "lessons": [
          {
            "title": "public, private, readonly & implements",
            "overview": "Classes support private/protected visibility and implements Interface checks.",
            "why": "Useful in Angular services, NestJS, and structured domain models.",
            "steps": [
              "Start with the core goal: Classes support private/protected visibility and implements Interface checks.",
              "Study the standard syntax pattern (`class Store implements Serializable { ... }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`6`).",
              "Avoid common pitfalls (Leaving fields public when mutation should go through methods), then try the Practice Exercise below before moving on."
            ],
            "syntax": "class Store implements Serializable { ... }",
            "examples": [
              {
                "title": "public, private, readonly & implements — Simple Example",
                "lang": "TypeScript",
                "code": "class Counter {\n  constructor(private count = 0) {}\n  inc(): number { return ++this.count; }\n}\nconst c = new Counter(5);\nconsole.log(c.inc());",
                "output": "6",
                "lineByLine": [
                  "Line 1 (`class Counter {`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`constructor(private count = 0) {}`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`inc(): number { return ++this.count; }`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`const c = new Counter(5);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 6 (`console.log(c.inc());`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: private count blocks external code from mutating count directly."
                ]
              }
            ],
            "useCases": [
              "Applying public, private, readonly & implements in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Leaving fields public when mutation should go through methods. Fix: Keep classes small; plain functions/interfaces often suffice in React."
            ],
            "bestPractices": [
              "Keep classes small; plain functions/interfaces often suffice in React."
            ],
            "recap": "public, private, readonly & implements lets you classes support private/protected visibility and implements interface checks in TypeScript. Key rule to remember: Keep classes small; plain functions/interfaces often suffice in React.",
            "practice": "Add a readonly id property to a class.",
            "solution": "class Item { constructor(public readonly id: number) {} }"
          }
        ],
        "practicalTask": {
          "title": "Classes, Access Modifiers & Implements Mini-Task",
          "goal": "Practice Classes, Access Modifiers & Implements in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how public, private, readonly & implements behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "class Counter {\n  constructor(private count = 0) {}\n  inc(): number { return ++this.count; }\n}\nconst c = new Counter(5);\nconsole.log(c.inc());",
          "expected": "6"
        },
        "quiz": [
          {
            "q": "In TypeScript (Classes, Access Modifiers & Implements), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep classes small; plain functions/interfaces often suffice in React.",
              "Leaving fields public when mutation should go through methods.",
              "Skip testing edge cases and assume defaults handle Classes, Access Modifiers & Implements",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep classes small; plain functions/interfaces often suffice in React."
          }
        ]
      },
      {
        "title": "12. Async TypeScript & Typed Fetch",
        "summary": "Type Promises, async/await functions, and external API JSON safely.",
        "lessons": [
          {
            "title": "Promise<T> & Safe API Typing",
            "overview": "Async functions always return Promise<T>; validate or narrow fetched JSON before trusting fields.",
            "why": "Prevents crashes when an API returns an unexpected error payload.",
            "steps": [
              "Start with the core goal: Async functions always return Promise<T>; validate or narrow fetched JSON before trusting fields.",
              "Study the standard syntax pattern (`async function load(): Promise<User[]> { ... }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Learn TS`).",
              "Avoid common pitfalls (Casting fetch().json() directly with 'as User' without checking response.ok), then try the Practice Exercise below before moving on."
            ],
            "syntax": "async function load(): Promise<User[]> { ... }",
            "examples": [
              {
                "title": "Promise<T> & Safe API Typing — Simple Example",
                "lang": "TypeScript",
                "code": "interface Todo { id: number; title: string; }\nasync function getTodo(): Promise<Todo> {\n  return { id: 1, title: 'Learn TS' };\n}\ngetTodo().then(t => console.log(t.title));",
                "output": "Learn TS",
                "lineByLine": [
                  "Line 1 (`interface Todo { id: number; title: string; }`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`async function getTodo(): Promise<Todo> {`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`return { id: 1, title: 'Learn TS' };`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`getTodo().then(t => console.log(t.title));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: await unwraps Promise<Todo> back into Todo."
                ]
              }
            ],
            "useCases": [
              "Applying Promise<T> & Safe API Typing in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Casting fetch().json() directly with 'as User' without checking response.ok. Fix: Combine TS types with runtime schema validation (like Zod) for untrusted APIs."
            ],
            "bestPractices": [
              "Combine TS types with runtime schema validation (like Zod) for untrusted APIs."
            ],
            "recap": "Promise<T> & Safe API Typing lets you async functions always return promise<t>; validate or narrow fetched json before trusting fields in TypeScript. Key rule to remember: Combine TS types with runtime schema validation (like Zod) for untrusted APIs.",
            "practice": "Write return type for an async boolean checker.",
            "solution": "async function exists(): Promise<boolean> { return true; }"
          }
        ],
        "practicalTask": {
          "title": "Async TypeScript & Typed Fetch Mini-Task",
          "goal": "Practice Async TypeScript & Typed Fetch in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Promise<T> & Safe API Typing behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "interface Todo { id: number; title: string; }\nasync function getTodo(): Promise<Todo> {\n  return { id: 1, title: 'Learn TS' };\n}\ngetTodo().then(t => console.log(t.title));",
          "expected": "Learn TS"
        },
        "quiz": [
          {
            "q": "In TypeScript (Async TypeScript & Typed Fetch), which practice should you follow to avoid common mistakes?",
            "options": [
              "Combine TS types with runtime schema validation (like Zod) for untrusted APIs.",
              "Casting fetch().json() directly with 'as User' without checking response.ok.",
              "Skip testing edge cases and assume defaults handle Async TypeScript & Typed Fetch",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Combine TS types with runtime schema validation (like Zod) for untrusted APIs."
          }
        ]
      },
      {
        "title": "13. Modules, tsconfig.json & Declaration Files",
        "summary": "Configure compiler options and import/export types cleanly.",
        "lessons": [
          {
            "title": "import type & tsconfig Essentials",
            "overview": "Use 'import type { User } from ...' so type-only imports vanish completely from compiled JS.",
            "why": "Avoids circular runtime import bugs and speeds up bundlers.",
            "steps": [
              "Start with the core goal: Use 'import type { User } from ...' so type-only imports vanish completely from compiled JS.",
              "Study the standard syntax pattern (`import type { Course } from './types';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`true`).",
              "Avoid common pitfalls (Importing types with value imports when verbatimModuleSyntax is enabled), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import type { Course } from './types';",
            "examples": [
              {
                "title": "import type & tsconfig Essentials — Simple Example",
                "lang": "TypeScript",
                "code": "// tsconfig.json key settings\nconst cfg = { strict: true, target: 'ES2022', moduleResolution: 'bundler' };\nconsole.log(cfg.strict);",
                "output": "true",
                "lineByLine": [
                  "Line 1 (Comment): tsconfig.json key settings",
                  "Line 2 (`const cfg = { strict: true, target: 'ES2022', moduleResolution: 'bundler' };`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`console.log(cfg.strict);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: target sets output JS syntax level."
                ]
              }
            ],
            "useCases": [
              "Applying import type & tsconfig Essentials in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Importing types with value imports when verbatimModuleSyntax is enabled. Fix: Enable noEmit: true when Vite/Next handles bundling."
            ],
            "bestPractices": [
              "Enable noEmit: true when Vite/Next handles bundling."
            ],
            "recap": "import type & tsconfig Essentials lets you use 'import type { user } from ...' so type-only imports vanish completely from compiled js in TypeScript. Key rule to remember: Enable noEmit: true when Vite/Next handles bundling.",
            "practice": "Write a type-only import for Lesson.",
            "solution": "import type { Lesson } from './models';"
          }
        ],
        "practicalTask": {
          "title": "Modules, tsconfig.json & Declaration Files Mini-Task",
          "goal": "Practice Modules, tsconfig.json & Declaration Files in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how import type & tsconfig Essentials behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// tsconfig.json key settings\nconst cfg = { strict: true, target: 'ES2022', moduleResolution: 'bundler' };\nconsole.log(cfg.strict);",
          "expected": "true"
        },
        "quiz": [
          {
            "q": "In TypeScript (Modules, tsconfig.json & Declaration Files), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable noEmit: true when Vite/Next handles bundling.",
              "Importing types with value imports when verbatimModuleSyntax is enabled.",
              "Skip testing edge cases and assume defaults handle Modules, tsconfig.json & Declaration Files",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable noEmit: true when Vite/Next handles bundling."
          }
        ]
      },
      {
        "title": "14. Using TypeScript with React & Node.js",
        "summary": "Type React component props, events, and Express handlers cleanly.",
        "lessons": [
          {
            "title": "Typed Props & Events",
            "overview": "Type React props with an interface and event handlers with React.ChangeEvent<HTMLInputElement>.",
            "why": "Gives instant autocomplete inside JSX tags.",
            "steps": [
              "Start with the core goal: Type React props with an interface and event handlers with React.ChangeEvent<HTMLInputElement>.",
              "Study the standard syntax pattern (`function Tag({ label }: { label: string }) { return <span>{label}</span>; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`TS (0)`).",
              "Avoid common pitfalls (Typing React.FC unnecessarily or using Function instead of () => void), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function Tag({ label }: { label: string }) { return <span>{label}</span>; }",
            "examples": [
              {
                "title": "Typed Props & Events — Simple Example",
                "lang": "TypeScript",
                "code": "interface CardProps { title: string; count?: number; }\nfunction summary(p: CardProps): string {\n  return `${p.title} (${p.count ?? 0})`;\n}\nconsole.log(summary({ title: 'TS' }));",
                "output": "TS (0)",
                "lineByLine": [
                  "Line 1 (`interface CardProps { title: string; count?: number; }`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`function summary(p: CardProps): string {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return `${p.title} (${p.count ?? 0})`;`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`console.log(summary({ title: 'TS' }));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Optional count defaults cleanly via ?? 0."
                ]
              }
            ],
            "useCases": [
              "Applying Typed Props & Events in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Typing React.FC unnecessarily or using Function instead of () => void."
            ],
            "bestPractices": [
              "Let JSX return types infer automatically."
            ],
            "recap": "Typed Props & Events lets you type react props with an interface and event handlers with react.changeevent<htmlinputelement> in TypeScript. Key rule to remember: Let JSX return types infer automatically.",
            "practice": "Type an onClick handler accepting no args.",
            "solution": "onClick: () => void"
          }
        ],
        "practicalTask": {
          "title": "Using TypeScript with React & Node.js Mini-Task",
          "goal": "Practice Using TypeScript with React & Node.js in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Typed Props & Events behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "interface CardProps { title: string; count?: number; }\nfunction summary(p: CardProps): string {\n  return `${p.title} (${p.count ?? 0})`;\n}\nconsole.log(summary({ title: 'TS' }));",
          "expected": "TS (0)"
        },
        "quiz": [
          {
            "q": "In TypeScript (Using TypeScript with React & Node.js), which practice should you follow to avoid common mistakes?",
            "options": [
              "Let JSX return types infer automatically.",
              "Typing React.FC unnecessarily or using Function instead of () => void.",
              "Skip testing edge cases and assume defaults handle Using TypeScript with React & Node.js",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Let JSX return types infer automatically."
          }
        ]
      },
      {
        "title": "15. Error Handling & Type-Safe Patterns",
        "summary": "Avoid throwing raw strings; use Error subclasses and Result patterns.",
        "lessons": [
          {
            "title": "unknown in catch & Result Types",
            "overview": "In strict TypeScript, catch (err) types err as 'unknown', forcing an instanceof Error check.",
            "why": "Prevents reading err.message when someone throws a non-Error value.",
            "steps": [
              "Start with the core goal: In strict TypeScript, catch (err) types err as 'unknown', forcing an instanceof Error check.",
              "Study the standard syntax pattern (`catch (err) { if (err instanceof Error) console.log(err.message); }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`8080`).",
              "Avoid common pitfalls (Writing catch (err: any) to bypass safety), then try the Practice Exercise below before moving on."
            ],
            "syntax": "catch (err) { if (err instanceof Error) console.log(err.message); }",
            "examples": [
              {
                "title": "unknown in catch & Result Types — Simple Example",
                "lang": "TypeScript",
                "code": "function parsePort(raw: string): number {\n  const n = Number(raw);\n  if (!Number.isInteger(n) || n <= 0) throw new Error('Invalid port');\n  return n;\n}\ntry { console.log(parsePort('8080')); } catch (e) { console.log(e instanceof Error ? e.message : e); }",
                "output": "8080",
                "lineByLine": [
                  "Line 1 (`function parsePort(raw: string): number {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const n = Number(raw);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`if (!Number.isInteger(n) || n <= 0) throw new Error('Invalid port');`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Line 4 (`return n;`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`}`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`try { console.log(parsePort('8080')); } catch (e) { console.log(e instanceof Error ? e.message : e); }`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: instanceof Error safely unlocks err.message."
                ]
              }
            ],
            "useCases": [
              "Applying unknown in catch & Result Types in day-to-day TypeScript development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Writing catch (err: any) to bypass safety. Fix: Keep error handling explicit and predictable."
            ],
            "bestPractices": [
              "Keep error handling explicit and predictable."
            ],
            "recap": "unknown in catch & Result Types lets you in strict typescript, catch (err) types err as 'unknown', forcing an instanceof error check in TypeScript. Key rule to remember: Keep error handling explicit and predictable.",
            "practice": "Safely extract message from unknown err.",
            "solution": "const msg = err instanceof Error ? err.message : String(err);"
          }
        ],
        "practicalTask": {
          "title": "Error Handling & Type-Safe Patterns Mini-Task",
          "goal": "Practice Error Handling & Type-Safe Patterns in TypeScript using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how unknown in catch & Result Types behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function parsePort(raw: string): number {\n  const n = Number(raw);\n  if (!Number.isInteger(n) || n <= 0) throw new Error('Invalid port');\n  return n;\n}\ntry { console.log(parsePort('8080')); } catch (e) { console.log(e instanceof Error ? e.message : e); }",
          "expected": "8080"
        },
        "quiz": [
          {
            "q": "In TypeScript (Error Handling & Type-Safe Patterns), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep error handling explicit and predictable.",
              "Writing catch (err: any) to bypass safety.",
              "Skip testing edge cases and assume defaults handle Error Handling & Type-Safe Patterns",
              "Copy code blindly without checking TypeScript output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep error handling explicit and predictable."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Type-Safe Todo & Filter CLI/Web Module",
        "difficulty": "Intermediate",
        "description": "Build a strict TypeScript task manager with discriminated union actions and generic storage persistence.",
        "skills": [
          "Interfaces",
          "Discriminated Unions",
          "Generics",
          "Utility Types (Partial, Omit)"
        ],
        "requirements": [
          "Zero 'any' types.",
          "Use Omit<Task, 'id'> for task creation."
        ],
        "setup": "Run npm init -y && npm i -D typescript && npx tsc --init.",
        "plan": [
          "Define Task interface and TaskAction union.",
          "Implement reducer function switching on action.type.",
          "Persist typed arrays via generic StorageBox<T>."
        ],
        "starterCode": "interface Task { id: number; title: string; done: boolean; }\nfunction createTask(input: Omit<Task, 'id'>): Task {\n  return { id: Date.now(), ...input };\n}",
        "explanation": "Omit<Task, 'id'> reuses the Task contract cleanly without duplicating fields.",
        "expectedResult": "Strict tsc compilation with full IDE autocomplete.",
        "extensions": [
          "Add Zod runtime schema validation for external JSON."
        ]
      }
    ]
  },
  "react": {
    "id": "react",
    "title": "React.js",
    "category": "Frontend Development",
    "difficulty": "Intermediate",
    "intro": "React.js is the most widely used library for building declarative, component-based user interfaces with hooks, state, and unidirectional data flow.",
    "prerequisites": [
      "HTML, CSS, and modern JavaScript (ES6+, array map/filter, destructuring)"
    ],
    "outcomes": [
      "Build reusable JSX components driven by props",
      "Manage interactive UI state with useState and side effects with useEffect",
      "Render dynamic lists cleanly with stable keys and controlled forms"
    ],
    "modules": [
      {
        "title": "1. React Setup & How Virtual DOM Works",
        "summary": "Understand React's declarative UI model and Vite setup.",
        "lessons": [
          {
            "title": "React Setup & How Virtual DOM Works",
            "overview": "Understand React's declarative UI model and Vite setup.",
            "why": "Mastering React Setup & How Virtual DOM Works lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Understand React's declarative UI model and Vite setup.",
              "Study the standard syntax pattern (`const rootEl = <h1>Hello React!</h1>;`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`JSX element: h1`).",
              "Avoid common pitfalls (Forgetting a single root element or <>Fragment</>), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const rootEl = <h1>Hello React!</h1>;",
            "examples": [
              {
                "title": "React Setup & How Virtual DOM Works — Simple Example",
                "lang": "React.js",
                "code": "const rootEl = <h1>Hello React!</h1>;\nconsole.log('JSX element:', rootEl.type);",
                "output": "JSX element: h1",
                "lineByLine": [
                  "Line 1 (`const rootEl = <h1>Hello React!</h1>;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`console.log('JSX element:', rootEl.type);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: JSX compiles to lightweight React element objects."
                ]
              }
            ],
            "useCases": [
              "Applying React Setup & How Virtual DOM Works in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting a single root element or <>Fragment</>. Fix: Scaffold new apps quickly with npm create vite@latest."
            ],
            "bestPractices": [
              "Scaffold new apps quickly with npm create vite@latest."
            ],
            "recap": "React Setup & How Virtual DOM Works lets you understand react's declarative ui model and vite setup in React.js. Key rule to remember: Scaffold new apps quickly with npm create vite@latest.",
            "practice": "Write a JSX Fragment wrapping two <p> tags.",
            "solution": "<><p>One</p><p>Two</p></>"
          }
        ],
        "practicalTask": {
          "title": "React Setup & How Virtual DOM Works Mini-Task",
          "goal": "Practice React Setup & How Virtual DOM Works in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how React Setup & How Virtual DOM Works behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const rootEl = <h1>Hello React!</h1>;\nconsole.log('JSX element:', rootEl.type);",
          "expected": "JSX element: h1"
        },
        "quiz": [
          {
            "q": "In React.js (React Setup & How Virtual DOM Works), which practice should you follow to avoid common mistakes?",
            "options": [
              "Scaffold new apps quickly with npm create vite@latest.",
              "Forgetting a single root element or <>Fragment</>.",
              "Skip testing edge cases and assume defaults handle React Setup & How Virtual DOM Works",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Scaffold new apps quickly with npm create vite@latest."
          }
        ]
      },
      {
        "title": "2. Functional Components & JSX Rules",
        "summary": "Create JSX components with props.",
        "lessons": [
          {
            "title": "Functional Components, JSX & Props",
            "overview": "A React component is a JavaScript function returning JSX—a syntax extension that describes UI markup declaratively.",
            "why": "Splitting complex screens into small components makes UI code modular, testable, and reusable.",
            "steps": [
              "Start component names with a Capital Letter (CourseCard).",
              "Pass inputs via destructured props: ({ title, level }).",
              "Use className instead of class, and wrap JS expressions in {}."
            ],
            "syntax": "function Badge({ label }) {\n  return <span className=\"badge\">{label}</span>;\n}",
            "examples": [
              {
                "title": "Reusable CourseCard Component",
                "lang": "JSX",
                "code": "function CourseCard({ title, category, onSelect }) {\n  return (\n    <article className=\"card\">\n      <span className=\"tag\">{category}</span>\n      <h3>{title}</h3>\n      <button onClick={() => onSelect(title)}>Open Course</button>\n    </article>\n  );\n}",
                "output": "Renders a self-contained card displaying category, title, and a clickable button.",
                "lineByLine": [
                  "Line 1 (`function CourseCard({ title, category, onSelect }) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`return (`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`<article className=\"card\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`<span className=\"tag\">{category}</span>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 5 (`<h3>{title}</h3>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 6 (`<button onClick={() => onSelect(title)}>Open Course</button>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Props flow downward from parent to child and should never be mutated inside the child."
                ]
              }
            ],
            "useCases": [
              "Applying Functional Components, JSX & Props in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Mutating props directly instead of lifting state to the parent.",
              "Returning two adjacent elements without a parent wrapper or <>...</> Fragment."
            ],
            "bestPractices": [
              "Keep components focused on one responsibility."
            ],
            "recap": "Components accept props and return JSX describing what the UI should look like.",
            "practice": "Write a UserGreeting component taking { name, role } props.",
            "solution": "function UserGreeting({ name, role }) { return <p>Hello {name} ({role})</p>; }"
          }
        ],
        "practicalTask": {
          "title": "Functional Components & JSX Rules Mini-Task",
          "goal": "Practice Functional Components & JSX Rules in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Functional Components, JSX & Props behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function CourseCard({ title, category, onSelect }) {\n  return (\n    <article className=\"card\">\n      <span className=\"tag\">{category}</span>\n      <h3>{title}</h3>\n      <button onClick={() => onSelect(title)}>Open Course</button>\n    </article>\n  );\n}",
          "expected": "Renders a self-contained card displaying category, title, and a clickable button."
        },
        "quiz": [
          {
            "q": "In React.js (Functional Components & JSX Rules), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep components focused on one responsibility.",
              "Mutating props directly instead of lifting state to the parent.",
              "Skip testing edge cases and assume defaults handle Functional Components & JSX Rules",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep components focused on one responsibility."
          }
        ]
      },
      {
        "title": "3. Props & Component Composition",
        "summary": "Pass read-only props and children down the component tree.",
        "lessons": [
          {
            "title": "Props & Component Composition",
            "overview": "Pass read-only props and children down the component tree.",
            "why": "Mastering Props & Component Composition lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Pass read-only props and children down the component tree.",
              "Study the standard syntax pattern (`function Panel({ title, children }) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders titled panel containing nested JSX children.`).",
              "Avoid common pitfalls (Trying to modify props inside a child component), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function Panel({ title, children }) {",
            "examples": [
              {
                "title": "Props & Component Composition — Simple Example",
                "lang": "React.js",
                "code": "function Panel({ title, children }) {\n  return <section><h2>{title}</h2>{children}</section>;\n}",
                "output": "Renders titled panel containing nested JSX children.",
                "lineByLine": [
                  "Line 1 (`function Panel({ title, children }) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`return <section><h2>{title}</h2>{children}</section>;`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`}`): Executes a core React.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: children prop automatically receives nested JSX inside <Panel>...</Panel>."
                ]
              }
            ],
            "useCases": [
              "Applying Props & Component Composition in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Trying to modify props inside a child component. Fix: Keep components small and pass data via props."
            ],
            "bestPractices": [
              "Keep components small and pass data via props."
            ],
            "recap": "Props & Component Composition lets you pass read-only props and children down the component tree in React.js. Key rule to remember: Keep components small and pass data via props.",
            "practice": "Pass a string prop 'badge' to <Tag />.",
            "solution": "<Tag badge=\"Beginner\" />"
          }
        ],
        "practicalTask": {
          "title": "Props & Component Composition Mini-Task",
          "goal": "Practice Props & Component Composition in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Props & Component Composition behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function Panel({ title, children }) {\n  return <section><h2>{title}</h2>{children}</section>;\n}",
          "expected": "Renders titled panel containing nested JSX children."
        },
        "quiz": [
          {
            "q": "In React.js (Props & Component Composition), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep components small and pass data via props.",
              "Trying to modify props inside a child component.",
              "Skip testing edge cases and assume defaults handle Props & Component Composition",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep components small and pass data via props."
          }
        ]
      },
      {
        "title": "4. Conditional Rendering",
        "summary": "Show loading spinners, badges, and empty states cleanly.",
        "lessons": [
          {
            "title": "Conditional Rendering",
            "overview": "Show loading spinners, badges, and empty states cleanly.",
            "why": "Mastering Conditional Rendering lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Show loading spinners, badges, and empty states cleanly.",
              "Study the standard syntax pattern (`function Status({ isOnline }) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Displays Online when true, Offline when false.`).",
              "Avoid common pitfalls (Using count && <List /> when count is 0 (renders literal '0' on screen!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function Status({ isOnline }) {",
            "examples": [
              {
                "title": "Conditional Rendering — Simple Example",
                "lang": "React.js",
                "code": "function Status({ isOnline }) {\n  return <span>{isOnline ? 'Online' : 'Offline'}</span>;\n}",
                "output": "Displays Online when true, Offline when false.",
                "lineByLine": [
                  "Line 1 (`function Status({ isOnline }) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`return <span>{isOnline ? 'Online' : 'Offline'}</span>;`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`}`): Executes a core React.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Ternary (? :) and && render conditionally in JSX."
                ]
              }
            ],
            "useCases": [
              "Applying Conditional Rendering in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using count && <List /> when count is 0 (renders literal '0' on screen!). Fix: Write count > 0 && <List /> instead of count && <List />."
            ],
            "bestPractices": [
              "Write count > 0 && <List /> instead of count && <List />."
            ],
            "recap": "Conditional Rendering lets you show loading spinners, badges, and empty states cleanly in React.js. Key rule to remember: Write count > 0 && <List /> instead of count && <List />.",
            "practice": "Render 'Saved' if saved is true else 'Save'.",
            "solution": "{saved ? 'Saved' : 'Save'}"
          }
        ],
        "practicalTask": {
          "title": "Conditional Rendering Mini-Task",
          "goal": "Practice Conditional Rendering in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Conditional Rendering behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function Status({ isOnline }) {\n  return <span>{isOnline ? 'Online' : 'Offline'}</span>;\n}",
          "expected": "Displays Online when true, Offline when false."
        },
        "quiz": [
          {
            "q": "In React.js (Conditional Rendering), which practice should you follow to avoid common mistakes?",
            "options": [
              "Write count > 0 && <List /> instead of count && <List />.",
              "Using count && <List /> when count is 0 (renders literal '0' on screen!).",
              "Skip testing edge cases and assume defaults handle Conditional Rendering",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Write count > 0 && <List /> instead of count && <List />."
          }
        ]
      },
      {
        "title": "5. Rendering Lists & Keys",
        "summary": "Map arrays into JSX elements with stable unique keys.",
        "lessons": [
          {
            "title": "Rendering Lists & Keys",
            "overview": "Map arrays into JSX elements with stable unique keys.",
            "why": "Mastering Rendering Lists & Keys lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Map arrays into JSX elements with stable unique keys.",
              "Study the standard syntax pattern (`const items = [{ id: 1, name: 'React' }, { id: 2, name: 'Hooks' }];`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders 2 list items tracked cleanly by stable IDs.`).",
              "Avoid common pitfalls (Using array index as key when items can be deleted or reordered), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const items = [{ id: 1, name: 'React' }, { id: 2, name: 'Hooks' }];",
            "examples": [
              {
                "title": "Rendering Lists & Keys — Simple Example",
                "lang": "React.js",
                "code": "const items = [{ id: 1, name: 'React' }, { id: 2, name: 'Hooks' }];\n// items.map(i => <li key={i.id}>{i.name}</li>);",
                "output": "Renders 2 list items tracked cleanly by stable IDs.",
                "lineByLine": [
                  "Line 1 (`const items = [{ id: 1, name: 'React' }, { id: 2, name: 'Hooks' }];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (Comment): items.map(i => <li key={i.id}>{i.name}</li>);",
                  "Key takeaway: React uses key to preserve input focus and DOM order across updates."
                ]
              }
            ],
            "useCases": [
              "Applying Rendering Lists & Keys in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using array index as key when items can be deleted or reordered. Fix: Use stable database/item IDs as keys."
            ],
            "bestPractices": [
              "Use stable database/item IDs as keys."
            ],
            "recap": "Rendering Lists & Keys lets you map arrays into jsx elements with stable unique keys in React.js. Key rule to remember: Use stable database/item IDs as keys.",
            "practice": "Map ['HTML', 'CSS'] to <li> elements.",
            "solution": "{['HTML','CSS'].map(t => <li key={t}>{t}</li>)}"
          }
        ],
        "practicalTask": {
          "title": "Rendering Lists & Keys Mini-Task",
          "goal": "Practice Rendering Lists & Keys in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Rendering Lists & Keys behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const items = [{ id: 1, name: 'React' }, { id: 2, name: 'Hooks' }];\n// items.map(i => <li key={i.id}>{i.name}</li>);",
          "expected": "Renders 2 list items tracked cleanly by stable IDs."
        },
        "quiz": [
          {
            "q": "In React.js (Rendering Lists & Keys), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use stable database/item IDs as keys.",
              "Using array index as key when items can be deleted or reordered.",
              "Skip testing edge cases and assume defaults handle Rendering Lists & Keys",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use stable database/item IDs as keys."
          }
        ]
      },
      {
        "title": "6. Interactive State with useState",
        "summary": "Track state and render filtered lists.",
        "lessons": [
          {
            "title": "useState, Lists & useEffect",
            "overview": "useState stores reactive component state; useEffect synchronizes components with external systems like fetch() or localStorage.",
            "why": "Mutating plain variables does not trigger a re-render—calling the setter from useState tells React to update the DOM efficiently.",
            "steps": [
              "Initialize state: const [count, setCount] = useState(0).",
              "Update arrays/objects immutably using spread/filter/map.",
              "Pass a dependency array [] to useEffect so effects only run when needed."
            ],
            "syntax": "const [items, setItems] = useState([]);\nuseEffect(() => { /* fetch or sync */ }, []);",
            "examples": [
              {
                "title": "Searchable Lesson List with useState",
                "lang": "JSX",
                "code": "import { useState } from \"react\";\n\nexport default function LessonFilter({ lessons }) {\n  const [query, setQuery] = useState(\"\");\n  const visible = lessons.filter(l => l.title.toLowerCase().includes(query.toLowerCase()));\n\n  return (\n    <div>\n      <input value={query} onChange={e => setQuery(e.target.value)} placeholder=\"Filter...\" />\n      <ul>\n        {visible.map(item => <li key={item.id}>{item.title}</li>)}\n      </ul>\n    </div>\n  );\n}",
                "output": "Typing in the input immediately filters the rendered list without manual DOM manipulation.",
                "lineByLine": [
                  "visible is derived directly from props + query during render—no duplicate state needed!",
                  "key={item.id} helps React track list items across updates."
                ]
              }
            ],
            "useCases": [
              "Live search filters",
              "Fetching API data with loading/error states",
              "Form state management"
            ],
            "commonErrors": [
              "Using array index as key on reorderable lists.",
              "Omitting dependencies in useEffect or calling setState unconditionally inside render (infinite loop)."
            ],
            "bestPractices": [
              "Derive values during render instead of storing redundant state."
            ],
            "recap": "Use useState for minimal UI state, keys for lists, and useEffect for external synchronization.",
            "practice": "Build a ToggleButton component switching between 'Saved' and 'Save' using useState.",
            "solution": "function SaveBtn(){ const [s,setS]=useState(false); return <button onClick={()=>setS(v=>!v)}>{s?'Saved':'Save'}</button>; }"
          }
        ],
        "practicalTask": {
          "title": "Interactive State with useState Mini-Task",
          "goal": "Practice Interactive State with useState in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how useState, Lists & useEffect behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { useState } from \"react\";\n\nexport default function LessonFilter({ lessons }) {\n  const [query, setQuery] = useState(\"\");\n  const visible = lessons.filter(l => l.title.toLowerCase().includes(query.toLowerCase()));\n\n  return (\n    <div>\n      <input value={query} onChange={e => setQuery(e.target.value)} placeholder=\"Filter...\" />\n      <ul>\n        {visible.map(item => <li key={item.id}>{item.title}</li>)}\n      </ul>\n    </div>\n  );\n}",
          "expected": "Typing in the input immediately filters the rendered list without manual DOM manipulation."
        },
        "quiz": [
          {
            "q": "In React.js (Interactive State with useState), which practice should you follow to avoid common mistakes?",
            "options": [
              "Derive values during render instead of storing redundant state.",
              "Using array index as key on reorderable lists.",
              "Skip testing edge cases and assume defaults handle Interactive State with useState",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Derive values during render instead of storing redundant state."
          }
        ]
      },
      {
        "title": "7. Updating Objects & Arrays Immutably",
        "summary": "Never mutate state directly—create updated copies with spread, map, and filter.",
        "lessons": [
          {
            "title": "Updating Objects & Arrays Immutably",
            "overview": "Never mutate state directly—create updated copies with spread, map, and filter.",
            "why": "Mastering Updating Objects & Arrays Immutably lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Never mutate state directly—create updated copies with spread, map, and filter.",
              "Study the standard syntax pattern (`const next = [...tasks, { id: 3, text: 'Build App' }];`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Produces new array references so React detects changes.`).",
              "Avoid common pitfalls (Calling tasks.push(item) then setTasks(tasks) (React ignores same reference!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const next = [...tasks, { id: 3, text: 'Build App' }];",
            "examples": [
              {
                "title": "Updating Objects & Arrays Immutably — Simple Example",
                "lang": "React.js",
                "code": "const next = [...tasks, { id: 3, text: 'Build App' }];\nconst removed = next.filter(t => t.id !== 1);",
                "output": "Produces new array references so React detects changes.",
                "lineByLine": [
                  "Line 1 (`const next = [...tasks, { id: 3, text: 'Build App' }];`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const removed = next.filter(t => t.id !== 1);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Spread [...arr] and .filter() keep state updates pure."
                ]
              }
            ],
            "useCases": [
              "Applying Updating Objects & Arrays Immutably in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Calling tasks.push(item) then setTasks(tasks) (React ignores same reference!). Fix: Always pass a brand-new array or object to state setters."
            ],
            "bestPractices": [
              "Always pass a brand-new array or object to state setters."
            ],
            "recap": "Updating Objects & Arrays Immutably lets you never mutate state directly—create updated copies with spread, map, and filter in React.js. Key rule to remember: Always pass a brand-new array or object to state setters.",
            "practice": "Toggle done on item with id===2 using .map.",
            "solution": "setTasks(prev => prev.map(t => t.id===2 ? {...t, done:!t.done} : t))"
          }
        ],
        "practicalTask": {
          "title": "Updating Objects & Arrays Immutably Mini-Task",
          "goal": "Practice Updating Objects & Arrays Immutably in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Updating Objects & Arrays Immutably behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const next = [...tasks, { id: 3, text: 'Build App' }];\nconst removed = next.filter(t => t.id !== 1);",
          "expected": "Produces new array references so React detects changes."
        },
        "quiz": [
          {
            "q": "In React.js (Updating Objects & Arrays Immutably), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always pass a brand-new array or object to state setters.",
              "Calling tasks.push(item) then setTasks(tasks) (React ignores same reference!).",
              "Skip testing edge cases and assume defaults handle Updating Objects & Arrays Immutably",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always pass a brand-new array or object to state setters."
          }
        ]
      },
      {
        "title": "8. Controlled Forms & Input Validation",
        "summary": "Bind form values to React state and handle onSubmit cleanly.",
        "lessons": [
          {
            "title": "Controlled Forms & Input Validation",
            "overview": "Bind form values to React state and handle onSubmit cleanly.",
            "why": "Mastering Controlled Forms & Input Validation lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Bind form values to React state and handle onSubmit cleanly.",
              "Study the standard syntax pattern (`function NameForm() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Prevents page reload and logs controlled input value on submit.`).",
              "Avoid common pitfalls (Forgetting e.preventDefault() in onSubmit), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function NameForm() {",
            "examples": [
              {
                "title": "Controlled Forms & Input Validation — Simple Example",
                "lang": "React.js",
                "code": "function NameForm() {\n  const [name, setName] = useState('');\n  const submit = e => { e.preventDefault(); console.log(name); };\n  return <form onSubmit={submit}><input value={name} onChange={e => setName(e.target.value)} /></form>;\n}",
                "output": "Prevents page reload and logs controlled input value on submit.",
                "lineByLine": [
                  "Line 1 (`function NameForm() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const [name, setName] = useState('');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`const submit = e => { e.preventDefault(); console.log(name); };`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 4 (`return <form onSubmit={submit}><input value={name} onChange={e => setName(e.target.value)} /></form>;`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`}`): Executes a core React.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: e.preventDefault() stops browser full-page form navigation."
                ]
              }
            ],
            "useCases": [
              "Applying Controlled Forms & Input Validation in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting e.preventDefault() in onSubmit. Fix: Validate on submit and display clear inline error messages."
            ],
            "bestPractices": [
              "Validate on submit and display clear inline error messages."
            ],
            "recap": "Controlled Forms & Input Validation lets you bind form values to react state and handle onsubmit cleanly in React.js. Key rule to remember: Validate on submit and display clear inline error messages.",
            "practice": "Clear input after submit.",
            "solution": "setName('');"
          }
        ],
        "practicalTask": {
          "title": "Controlled Forms & Input Validation Mini-Task",
          "goal": "Practice Controlled Forms & Input Validation in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Controlled Forms & Input Validation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function NameForm() {\n  const [name, setName] = useState('');\n  const submit = e => { e.preventDefault(); console.log(name); };\n  return <form onSubmit={submit}><input value={name} onChange={e => setName(e.target.value)} /></form>;\n}",
          "expected": "Prevents page reload and logs controlled input value on submit."
        },
        "quiz": [
          {
            "q": "In React.js (Controlled Forms & Input Validation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate on submit and display clear inline error messages.",
              "Forgetting e.preventDefault() in onSubmit.",
              "Skip testing edge cases and assume defaults handle Controlled Forms & Input Validation",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate on submit and display clear inline error messages."
          }
        ]
      },
      {
        "title": "9. Lifting State Up & Callbacks",
        "summary": "Share state between sibling components via their common parent.",
        "lessons": [
          {
            "title": "Lifting State Up & Callbacks",
            "overview": "Share state between sibling components via their common parent.",
            "why": "Mastering Lifting State Up & Callbacks lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Share state between sibling components via their common parent.",
              "Study the standard syntax pattern (`function Parent() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Typing in Search immediately updates sibling Results.`).",
              "Avoid common pitfalls (Duplicating the same state inside both parent and child), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function Parent() {",
            "examples": [
              {
                "title": "Lifting State Up & Callbacks — Simple Example",
                "lang": "React.js",
                "code": "function Parent() {\n  const [q, setQ] = useState('');\n  return <><Search value={q} onChange={setQ} /><Results query={q} /></>;\n}",
                "output": "Typing in Search immediately updates sibling Results.",
                "lineByLine": [
                  "Line 1 (`function Parent() {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const [q, setQ] = useState('');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return <><Search value={q} onChange={setQ} /><Results query={q} /></>;`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core React.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Parent owns the single source of truth."
                ]
              }
            ],
            "useCases": [
              "Applying Lifting State Up & Callbacks in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Duplicating the same state inside both parent and child. Fix: Lift state only to the lowest common ancestor that needs it."
            ],
            "bestPractices": [
              "Lift state only to the lowest common ancestor that needs it."
            ],
            "recap": "Lifting State Up & Callbacks lets you share state between sibling components via their common parent in React.js. Key rule to remember: Lift state only to the lowest common ancestor that needs it.",
            "practice": "Pass a callback onAdd to Child.",
            "solution": "<Child onAdd={item => setItems([...items, item])} />"
          }
        ],
        "practicalTask": {
          "title": "Lifting State Up & Callbacks Mini-Task",
          "goal": "Practice Lifting State Up & Callbacks in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Lifting State Up & Callbacks behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function Parent() {\n  const [q, setQ] = useState('');\n  return <><Search value={q} onChange={setQ} /><Results query={q} /></>;\n}",
          "expected": "Typing in Search immediately updates sibling Results."
        },
        "quiz": [
          {
            "q": "In React.js (Lifting State Up & Callbacks), which practice should you follow to avoid common mistakes?",
            "options": [
              "Lift state only to the lowest common ancestor that needs it.",
              "Duplicating the same state inside both parent and child.",
              "Skip testing edge cases and assume defaults handle Lifting State Up & Callbacks",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Lift state only to the lowest common ancestor that needs it."
          }
        ]
      },
      {
        "title": "10. Side Effects & Data Fetching with useEffect",
        "summary": "Sync with APIs, timers, and localStorage cleanly with cleanup.",
        "lessons": [
          {
            "title": "Side Effects & Data Fetching with useEffect",
            "overview": "Sync with APIs, timers, and localStorage cleanly with cleanup.",
            "why": "Mastering Side Effects & Data Fetching with useEffect lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Sync with APIs, timers, and localStorage cleanly with cleanup.",
              "Study the standard syntax pattern (`useEffect(() => {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Starts interval on mount and cleans it up cleanly on unmount.`).",
              "Avoid common pitfalls (Missing dependency array [] causing effect to run on every single render), then try the Practice Exercise below before moving on."
            ],
            "syntax": "useEffect(() => {",
            "examples": [
              {
                "title": "Side Effects & Data Fetching with useEffect — Simple Example",
                "lang": "React.js",
                "code": "useEffect(() => {\n  const id = setInterval(() => console.log('tick'), 1000);\n  return () => clearInterval(id);\n}, []);",
                "output": "Starts interval on mount and cleans it up cleanly on unmount.",
                "lineByLine": [
                  "Line 1 (`useEffect(() => {`): Executes a core React.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const id = setInterval(() => console.log('tick'), 1000);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 3 (`return () => clearInterval(id);`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}, []);`): Executes a core React.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Returning a cleanup function prevents memory leaks."
                ]
              }
            ],
            "useCases": [
              "Applying Side Effects & Data Fetching with useEffect in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Missing dependency array [] causing effect to run on every single render. Fix: Avoid useEffect for derived values—compute them during render instead."
            ],
            "bestPractices": [
              "Avoid useEffect for derived values—compute them during render instead."
            ],
            "recap": "Side Effects & Data Fetching with useEffect lets you sync with apis, timers, and localstorage cleanly with cleanup in React.js. Key rule to remember: Avoid useEffect for derived values—compute them during render instead.",
            "practice": "When does an effect with [] dependencies run?",
            "solution": "Once after initial mount (and cleanup on unmount)."
          }
        ],
        "practicalTask": {
          "title": "Side Effects & Data Fetching with useEffect Mini-Task",
          "goal": "Practice Side Effects & Data Fetching with useEffect in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Side Effects & Data Fetching with useEffect behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "useEffect(() => {\n  const id = setInterval(() => console.log('tick'), 1000);\n  return () => clearInterval(id);\n}, []);",
          "expected": "Starts interval on mount and cleans it up cleanly on unmount."
        },
        "quiz": [
          {
            "q": "In React.js (Side Effects & Data Fetching with useEffect), which practice should you follow to avoid common mistakes?",
            "options": [
              "Avoid useEffect for derived values—compute them during render instead.",
              "Missing dependency array [] causing effect to run on every single render.",
              "Skip testing edge cases and assume defaults handle Side Effects & Data Fetching with useEffect",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Avoid useEffect for derived values—compute them during render instead."
          }
        ]
      },
      {
        "title": "11. Refs & Direct DOM Access with useRef",
        "summary": "Focus inputs or store mutable non-render values using useRef.",
        "lessons": [
          {
            "title": "Refs & Direct DOM Access with useRef",
            "overview": "Focus inputs or store mutable non-render values using useRef.",
            "why": "Mastering Refs & Direct DOM Access with useRef lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Focus inputs or store mutable non-render values using useRef.",
              "Study the standard syntax pattern (`const inputRef = useRef(null);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Focuses the DOM input directly without triggering a re-render.`).",
              "Avoid common pitfalls (Using useRef for visible UI data that should re-render when changed), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const inputRef = useRef(null);",
            "examples": [
              {
                "title": "Refs & Direct DOM Access with useRef — Simple Example",
                "lang": "React.js",
                "code": "const inputRef = useRef(null);\n// inputRef.current?.focus();",
                "output": "Focuses the DOM input directly without triggering a re-render.",
                "lineByLine": [
                  "Line 1 (`const inputRef = useRef(null);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (Comment): inputRef.current?.focus();",
                  "Key takeaway: Changing ref.current does not re-render the component."
                ]
              }
            ],
            "useCases": [
              "Applying Refs & Direct DOM Access with useRef in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using useRef for visible UI data that should re-render when changed. Fix: Use useState for UI state, useRef for DOM focus or timer IDs."
            ],
            "bestPractices": [
              "Use useState for UI state, useRef for DOM focus or timer IDs."
            ],
            "recap": "Refs & Direct DOM Access with useRef lets you focus inputs or store mutable non-render values using useref in React.js. Key rule to remember: Use useState for UI state, useRef for DOM focus or timer IDs.",
            "practice": "Create a ref initialized to null.",
            "solution": "const boxRef = useRef(null);"
          }
        ],
        "practicalTask": {
          "title": "Refs & Direct DOM Access with useRef Mini-Task",
          "goal": "Practice Refs & Direct DOM Access with useRef in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Refs & Direct DOM Access with useRef behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const inputRef = useRef(null);\n// inputRef.current?.focus();",
          "expected": "Focuses the DOM input directly without triggering a re-render."
        },
        "quiz": [
          {
            "q": "In React.js (Refs & Direct DOM Access with useRef), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use useState for UI state, useRef for DOM focus or timer IDs.",
              "Using useRef for visible UI data that should re-render when changed.",
              "Skip testing edge cases and assume defaults handle Refs & Direct DOM Access with useRef",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use useState for UI state, useRef for DOM focus or timer IDs."
          }
        ]
      },
      {
        "title": "12. Global State with Context API",
        "summary": "Avoid prop drilling themes or auth state across deep trees.",
        "lessons": [
          {
            "title": "Global State with Context API",
            "overview": "Avoid prop drilling themes or auth state across deep trees.",
            "why": "Mastering Global State with Context API lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Avoid prop drilling themes or auth state across deep trees.",
              "Study the standard syntax pattern (`const ThemeCtx = createContext('light');`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Any nested child reads theme directly via useContext(ThemeCtx).`).",
              "Avoid common pitfalls (Putting rapidly changing state (like mouse coordinates) into a top-level Context), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const ThemeCtx = createContext('light');",
            "examples": [
              {
                "title": "Global State with Context API — Simple Example",
                "lang": "React.js",
                "code": "const ThemeCtx = createContext('light');\n// const theme = useContext(ThemeCtx);",
                "output": "Any nested child reads theme directly via useContext(ThemeCtx).",
                "lineByLine": [
                  "Line 1 (`const ThemeCtx = createContext('light');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (Comment): const theme = useContext(ThemeCtx);",
                  "Key takeaway: Context avoids passing props through 5 intermediate wrappers."
                ]
              }
            ],
            "useCases": [
              "Applying Global State with Context API in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Putting rapidly changing state (like mouse coordinates) into a top-level Context."
            ],
            "bestPractices": [
              "Split contexts by update frequency (ThemeContext, AuthContext)."
            ],
            "recap": "Global State with Context API lets you avoid prop drilling themes or auth state across deep trees in React.js. Key rule to remember: Split contexts by update frequency (ThemeContext, AuthContext).",
            "practice": "Provide value='dark' via Provider.",
            "solution": "<ThemeCtx.Provider value=\"dark\"><App /></ThemeCtx.Provider>"
          }
        ],
        "practicalTask": {
          "title": "Global State with Context API Mini-Task",
          "goal": "Practice Global State with Context API in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Global State with Context API behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const ThemeCtx = createContext('light');\n// const theme = useContext(ThemeCtx);",
          "expected": "Any nested child reads theme directly via useContext(ThemeCtx)."
        },
        "quiz": [
          {
            "q": "In React.js (Global State with Context API), which practice should you follow to avoid common mistakes?",
            "options": [
              "Split contexts by update frequency (ThemeContext, AuthContext).",
              "Putting rapidly changing state (like mouse coordinates) into a top-level Context.",
              "Skip testing edge cases and assume defaults handle Global State with Context API",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Split contexts by update frequency (ThemeContext, AuthContext)."
          }
        ]
      },
      {
        "title": "13. Custom Hooks for Reusable Logic",
        "summary": "Extract stateful logic into reusable use* functions.",
        "lessons": [
          {
            "title": "Custom Hooks for Reusable Logic",
            "overview": "Extract stateful logic into reusable use* functions.",
            "why": "Mastering Custom Hooks for Reusable Logic lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Extract stateful logic into reusable use* functions.",
              "Study the standard syntax pattern (`function useToggle(init = false) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Components reuse toggle state cleanly in 1 line.`).",
              "Avoid common pitfalls (Calling hooks conditionally inside an if block), then try the Practice Exercise below before moving on."
            ],
            "syntax": "function useToggle(init = false) {",
            "examples": [
              {
                "title": "Custom Hooks for Reusable Logic — Simple Example",
                "lang": "React.js",
                "code": "function useToggle(init = false) {\n  const [on, setOn] = useState(init);\n  return [on, () => setOn(v => !v)];\n}",
                "output": "Components reuse toggle state cleanly in 1 line.",
                "lineByLine": [
                  "Line 1 (`function useToggle(init = false) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const [on, setOn] = useState(init);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return [on, () => setOn(v => !v)];`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core React.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Custom hooks start with 'use' so React linter checks hook rules."
                ]
              }
            ],
            "useCases": [
              "Applying Custom Hooks for Reusable Logic in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Calling hooks conditionally inside an if block. Fix: Always call hooks unconditionally at the top level of components/hooks."
            ],
            "bestPractices": [
              "Always call hooks unconditionally at the top level of components/hooks."
            ],
            "recap": "Custom Hooks for Reusable Logic lets you extract stateful logic into reusable use* functions in React.js. Key rule to remember: Always call hooks unconditionally at the top level of components/hooks.",
            "practice": "Create a useLocalStorage hook name.",
            "solution": "function useLocalStorage(key, initial) { ... }"
          }
        ],
        "practicalTask": {
          "title": "Custom Hooks for Reusable Logic Mini-Task",
          "goal": "Practice Custom Hooks for Reusable Logic in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Custom Hooks for Reusable Logic behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "function useToggle(init = false) {\n  const [on, setOn] = useState(init);\n  return [on, () => setOn(v => !v)];\n}",
          "expected": "Components reuse toggle state cleanly in 1 line."
        },
        "quiz": [
          {
            "q": "In React.js (Custom Hooks for Reusable Logic), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always call hooks unconditionally at the top level of components/hooks.",
              "Calling hooks conditionally inside an if block.",
              "Skip testing edge cases and assume defaults handle Custom Hooks for Reusable Logic",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always call hooks unconditionally at the top level of components/hooks."
          }
        ]
      },
      {
        "title": "14. Client-Side Routing with React Router",
        "summary": "Navigate multi-view SPAs with Routes, Route, and Link.",
        "lessons": [
          {
            "title": "Client-Side Routing with React Router",
            "overview": "Navigate multi-view SPAs with Routes, Route, and Link.",
            "why": "Mastering Client-Side Routing with React Router lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Navigate multi-view SPAs with Routes, Route, and Link.",
              "Study the standard syntax pattern (`<Routes>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders matching view without full page reloads.`).",
              "Avoid common pitfalls (Using <a href> which triggers full browser reload and wipes React state), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<Routes>",
            "examples": [
              {
                "title": "Client-Side Routing with React Router — Simple Example",
                "lang": "React.js",
                "code": "<Routes>\n  <Route path=\"/\" element={<Home />} />\n  <Route path=\"/course/:id\" element={<Course />} />\n</Routes>",
                "output": "Renders matching view without full page reloads.",
                "lineByLine": [
                  "Line 1 (`<Routes>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<Route path=\"/\" element={<Home />} />`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<Route path=\"/course/:id\" element={<Course />} />`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`</Routes>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Use <Link to=\"/about\"> instead of <a href> for instant SPA navigation."
                ]
              }
            ],
            "useCases": [
              "Applying Client-Side Routing with React Router in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using <a href> which triggers full browser reload and wipes React state. Fix: Read :id parameter using useParams()."
            ],
            "bestPractices": [
              "Read :id parameter using useParams()."
            ],
            "recap": "Client-Side Routing with React Router lets you navigate multi-view spas with routes, route, and link in React.js. Key rule to remember: Read :id parameter using useParams().",
            "practice": "Link to '/projects' with React Router.",
            "solution": "<Link to=\"/projects\">Projects</Link>"
          }
        ],
        "practicalTask": {
          "title": "Client-Side Routing with React Router Mini-Task",
          "goal": "Practice Client-Side Routing with React Router in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Client-Side Routing with React Router behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<Routes>\n  <Route path=\"/\" element={<Home />} />\n  <Route path=\"/course/:id\" element={<Course />} />\n</Routes>",
          "expected": "Renders matching view without full page reloads."
        },
        "quiz": [
          {
            "q": "In React.js (Client-Side Routing with React Router), which practice should you follow to avoid common mistakes?",
            "options": [
              "Read :id parameter using useParams().",
              "Using <a href> which triggers full browser reload and wipes React state.",
              "Skip testing edge cases and assume defaults handle Client-Side Routing with React Router",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Read :id parameter using useParams()."
          }
        ]
      },
      {
        "title": "15. Performance & Error Boundaries",
        "summary": "Prevent unnecessary re-renders and catch UI crashes gracefully.",
        "lessons": [
          {
            "title": "Performance & Error Boundaries",
            "overview": "Prevent unnecessary re-renders and catch UI crashes gracefully.",
            "why": "Mastering Performance & Error Boundaries lets you write clean, bug-free React.js applications.",
            "steps": [
              "Start with the core goal: Prevent unnecessary re-renders and catch UI crashes gracefully.",
              "Study the standard syntax pattern (`const MemoCard = memo(function Card({ title }) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Skips re-rendering Card when its props haven't changed.`).",
              "Avoid common pitfalls (Wrapping every single tiny element in useMemo prematurely), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const MemoCard = memo(function Card({ title }) {",
            "examples": [
              {
                "title": "Performance & Error Boundaries — Simple Example",
                "lang": "React.js",
                "code": "const MemoCard = memo(function Card({ title }) {\n  return <div>{title}</div>;\n});",
                "output": "Skips re-rendering Card when its props haven't changed.",
                "lineByLine": [
                  "Line 1 (`const MemoCard = memo(function Card({ title }) {`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`return <div>{title}</div>;`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`});`): Executes a core React.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Measure slow renders in React DevTools Profiler before adding memo/useMemo."
                ]
              }
            ],
            "useCases": [
              "Applying Performance & Error Boundaries in day-to-day React.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Wrapping every single tiny element in useMemo prematurely. Fix: Keep state local where it changes so parent trees stay fast."
            ],
            "bestPractices": [
              "Keep state local where it changes so parent trees stay fast."
            ],
            "recap": "Performance & Error Boundaries lets you prevent unnecessary re-renders and catch ui crashes gracefully in React.js. Key rule to remember: Keep state local where it changes so parent trees stay fast.",
            "practice": "Which hook caches a callback function reference across renders?",
            "solution": "useCallback(() => ..., [deps])"
          }
        ],
        "practicalTask": {
          "title": "Performance & Error Boundaries Mini-Task",
          "goal": "Practice Performance & Error Boundaries in React.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Performance & Error Boundaries behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const MemoCard = memo(function Card({ title }) {\n  return <div>{title}</div>;\n});",
          "expected": "Skips re-rendering Card when its props haven't changed."
        },
        "quiz": [
          {
            "q": "In React.js (Performance & Error Boundaries), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep state local where it changes so parent trees stay fast.",
              "Wrapping every single tiny element in useMemo prematurely.",
              "Skip testing edge cases and assume defaults handle Performance & Error Boundaries",
              "Copy code blindly without checking React.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep state local where it changes so parent trees stay fast."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "React Movie & Course Watchlist",
        "difficulty": "Intermediate",
        "description": "Create a React application with search, category filter tabs, LocalStorage persistence, and clean empty states.",
        "skills": [
          "React Hooks",
          "State Lifting",
          "LocalStorage",
          "Conditional Rendering"
        ],
        "requirements": [
          "Filter items by category and search input.",
          "Persist watchlist in localStorage via useEffect."
        ],
        "setup": "npm create vite@latest my-app -- --template react",
        "plan": [
          "Scaffold state in App.jsx.",
          "Create FilterBar and ItemCard components.",
          "Sync watchlist changes to localStorage."
        ],
        "starterCode": "const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem('wl') || '[]'));",
        "explanation": "Lazy state initialization reads localStorage only once on mount.",
        "expectedResult": "Fast, responsive watchlist app surviving page reloads.",
        "extensions": [
          "Add dark mode context provider."
        ]
      }
    ]
  },
  "nextjs": {
    "id": "nextjs",
    "title": "Next.js",
    "category": "Full-Stack Development",
    "difficulty": "Intermediate",
    "intro": "Next.js is a full-stack React framework featuring file-based App Router navigation, Server Components, API route handlers, and SEO-friendly rendering.",
    "prerequisites": [
      "React.js and JavaScript/TypeScript fundamentals"
    ],
    "outcomes": [
      "Organize pages and nested layouts with the App Router",
      "Choose cleanly between Server Components and Client Components",
      "Build Route Handlers (/api/*) and dynamic routes ([slug])"
    ],
    "modules": [
      {
        "title": "1. App Router & Server vs Client Components",
        "summary": "Understand Next.js folder routing and Server Components.",
        "lessons": [
          {
            "title": "App Router & Server vs Client Components",
            "overview": "In Next.js App Router (app/), folders define URL routes and components are Server Components by default unless marked 'use client'.",
            "why": "Server Components fetch data close to your database without shipping heavy library JS to the user's browser.",
            "steps": [
              "Create app/page.tsx for '/' and app/courses/[id]/page.tsx for dynamic routes.",
              "Keep static/data-fetching components on the server.",
              "Add 'use client' only at the top of files that use onClick, useState, or browser APIs."
            ],
            "syntax": "// app/courses/[id]/page.tsx\nexport default async function Page({ params }) {\n  const { id } = await params;\n  return <h1>Course: {id}</h1>;\n}",
            "examples": [
              {
                "title": "Dynamic Route + Client Interactive Button",
                "lang": "TSX",
                "code": "// app/components/BookmarkBtn.tsx\n\"use client\";\nimport { useState } from \"react\";\n\nexport function BookmarkBtn() {\n  const [saved, setSaved] = useState(false);\n  return <button onClick={() => setSaved(!saved)}>{saved ? \"Saved\" : \"Save\"}</button>;\n}",
                "output": "Renders an interactive client button inside a server-rendered course page.",
                "lineByLine": [
                  "Line 1 (Comment): app/components/BookmarkBtn.tsx",
                  "Line 2 (`\"use client\";`): Executes a core TSX step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`import { useState } from \"react\";`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 4 (`export function BookmarkBtn() {`): Executes a core TSX step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`const [saved, setSaved] = useState(false);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 6 (`return <button onClick={() => setSaved(!saved)}>{saved ? \"Saved\" : \"Save\"}</button>;`): Sends the computed result back cleanly to the caller.",
                  "Key takeaway: 'use client' creates a boundary so only BookmarkBtn's JS runs in the browser."
                ]
              }
            ],
            "useCases": [
              "Applying App Router & Server vs Client Components in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Using useState inside a Server Component without adding 'use client'."
            ],
            "bestPractices": [
              "Push 'use client' boundaries as far down the component tree as possible."
            ],
            "recap": "App Router maps folders to routes and keeps components server-rendered by default.",
            "practice": "Identify which needs 'use client': a static footer or an interactive search bar.",
            "solution": "The interactive search bar needs 'use client' for input state; the static footer stays a Server Component."
          }
        ],
        "practicalTask": {
          "title": "App Router & Server vs Client Components Mini-Task",
          "goal": "Practice App Router & Server vs Client Components in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how App Router & Server vs Client Components behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// app/components/BookmarkBtn.tsx\n\"use client\";\nimport { useState } from \"react\";\n\nexport function BookmarkBtn() {\n  const [saved, setSaved] = useState(false);\n  return <button onClick={() => setSaved(!saved)}>{saved ? \"Saved\" : \"Save\"}</button>;\n}",
          "expected": "Renders an interactive client button inside a server-rendered course page."
        },
        "quiz": [
          {
            "q": "In Next.js (App Router & Server vs Client Components), which practice should you follow to avoid common mistakes?",
            "options": [
              "Push 'use client' boundaries as far down the component tree as possible.",
              "Using useState inside a Server Component without adding 'use client'.",
              "Skip testing edge cases and assume defaults handle App Router & Server vs Client Components",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Push 'use client' boundaries as far down the component tree as possible."
          }
        ]
      },
      {
        "title": "2. Project Structure & File Conventions",
        "summary": "Understand page.tsx, layout.tsx, loading.tsx, and error.tsx.",
        "lessons": [
          {
            "title": "Project Structure & File Conventions",
            "overview": "Understand page.tsx, layout.tsx, loading.tsx, and error.tsx.",
            "why": "Mastering Project Structure & File Conventions lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Understand page.tsx, layout.tsx, loading.tsx, and error.tsx.",
              "Study the standard syntax pattern (`// app/layout.tsx`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Wraps every child route inside a shared persistent shell.`).",
              "Avoid common pitfalls (Placing helper files inside app/ named page.tsx accidentally), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// app/layout.tsx",
            "examples": [
              {
                "title": "Project Structure & File Conventions — Simple Example",
                "lang": "Next.js",
                "code": "// app/layout.tsx\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}",
                "output": "Wraps every child route inside a shared persistent shell.",
                "lineByLine": [
                  "Line 1 (Comment): app/layout.tsx",
                  "Line 2 (`export default function RootLayout({ children }) {`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`return <html><body>{children}</body></html>;`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: layout.tsx preserves UI state across sub-page navigation."
                ]
              }
            ],
            "useCases": [
              "Applying Project Structure & File Conventions in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Placing helper files inside app/ named page.tsx accidentally. Fix: Keep shared UI components in components/ outside app/ or in _components/."
            ],
            "bestPractices": [
              "Keep shared UI components in components/ outside app/ or in _components/."
            ],
            "recap": "Project Structure & File Conventions lets you understand page.tsx, layout.tsx, loading.tsx, and error.tsx in Next.js. Key rule to remember: Keep shared UI components in components/ outside app/ or in _components/.",
            "practice": "Which filename creates a UI loading fallback for a route segment?",
            "solution": "loading.tsx"
          }
        ],
        "practicalTask": {
          "title": "Project Structure & File Conventions Mini-Task",
          "goal": "Practice Project Structure & File Conventions in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Project Structure & File Conventions behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// app/layout.tsx\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}",
          "expected": "Wraps every child route inside a shared persistent shell."
        },
        "quiz": [
          {
            "q": "In Next.js (Project Structure & File Conventions), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep shared UI components in components/ outside app/ or in _components/.",
              "Placing helper files inside app/ named page.tsx accidentally.",
              "Skip testing edge cases and assume defaults handle Project Structure & File Conventions",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep shared UI components in components/ outside app/ or in _components/."
          }
        ]
      },
      {
        "title": "3. Navigation with next/link & useRouter",
        "summary": "Prefetch routes and transition smoothly on the client.",
        "lessons": [
          {
            "title": "Navigation with next/link & useRouter",
            "overview": "Prefetch routes and transition smoothly on the client.",
            "why": "Mastering Navigation with next/link & useRouter lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Prefetch routes and transition smoothly on the client.",
              "Study the standard syntax pattern (`import Link from 'next/link';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Prefetches target route in viewport for near-instant clicks.`).",
              "Avoid common pitfalls (Using plain <a> tags for internal Next.js routes), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import Link from 'next/link';",
            "examples": [
              {
                "title": "Navigation with next/link & useRouter — Simple Example",
                "lang": "Next.js",
                "code": "import Link from 'next/link';\n<Link href=\"/courses\">Browse Courses</Link>",
                "output": "Prefetches target route in viewport for near-instant clicks.",
                "lineByLine": [
                  "Line 1 (`import Link from 'next/link';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`<Link href=\"/courses\">Browse Courses</Link>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Use next/link for links; useRouter().push() after form actions."
                ]
              }
            ],
            "useCases": [
              "Applying Navigation with next/link & useRouter in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Using plain <a> tags for internal Next.js routes. Fix: Keep 'use client' only on components needing useRouter/usePathname."
            ],
            "bestPractices": [
              "Keep 'use client' only on components needing useRouter/usePathname."
            ],
            "recap": "Navigation with next/link & useRouter lets you prefetch routes and transition smoothly on the client in Next.js. Key rule to remember: Keep 'use client' only on components needing useRouter/usePathname.",
            "practice": "Check active path in Client Component.",
            "solution": "const pathname = usePathname();"
          }
        ],
        "practicalTask": {
          "title": "Navigation with next/link & useRouter Mini-Task",
          "goal": "Practice Navigation with next/link & useRouter in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Navigation with next/link & useRouter behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import Link from 'next/link';\n<Link href=\"/courses\">Browse Courses</Link>",
          "expected": "Prefetches target route in viewport for near-instant clicks."
        },
        "quiz": [
          {
            "q": "In Next.js (Navigation with next/link & useRouter), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep 'use client' only on components needing useRouter/usePathname.",
              "Using plain <a> tags for internal Next.js routes.",
              "Skip testing edge cases and assume defaults handle Navigation with next/link & useRouter",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep 'use client' only on components needing useRouter/usePathname."
          }
        ]
      },
      {
        "title": "4. Dynamic Routes ([slug]) & Params",
        "summary": "Match variable URL paths like /courses/[id].",
        "lessons": [
          {
            "title": "Dynamic Routes ([slug]) & Params",
            "overview": "Match variable URL paths like /courses/[id].",
            "why": "Mastering Dynamic Routes ([slug]) & Params lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Match variable URL paths like /courses/[id].",
              "Study the standard syntax pattern (`// app/courses/[id]/page.tsx`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`/courses/python renders 'Course: python'.`).",
              "Avoid common pitfalls (Using [id] for optional multi-segment paths when [...slug] is needed), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// app/courses/[id]/page.tsx",
            "examples": [
              {
                "title": "Dynamic Routes ([slug]) & Params — Simple Example",
                "lang": "Next.js",
                "code": "// app/courses/[id]/page.tsx\nexport default async function CoursePage({ params }) {\n  const { id } = await params;\n  return <h1>Course: {id}</h1>;\n}",
                "output": "/courses/python renders 'Course: python'.",
                "lineByLine": [
                  "Line 1 (Comment): app/courses/[id]/page.tsx",
                  "Line 2 (`export default async function CoursePage({ params }) {`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const { id } = await params;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`return <h1>Course: {id}</h1>;`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`}`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: One template handles thousands of catalog pages."
                ]
              }
            ],
            "useCases": [
              "Applying Dynamic Routes ([slug]) & Params in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Using [id] for optional multi-segment paths when [...slug] is needed. Fix: Call notFound() from next/navigation when an ID doesn't exist."
            ],
            "bestPractices": [
              "Call notFound() from next/navigation when an ID doesn't exist."
            ],
            "recap": "Dynamic Routes ([slug]) & Params lets you match variable url paths like /courses/[id] in Next.js. Key rule to remember: Call notFound() from next/navigation when an ID doesn't exist.",
            "practice": "Create a catch-all docs route folder name.",
            "solution": "app/docs/[...slug]/page.tsx"
          }
        ],
        "practicalTask": {
          "title": "Dynamic Routes ([slug]) & Params Mini-Task",
          "goal": "Practice Dynamic Routes ([slug]) & Params in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Dynamic Routes ([slug]) & Params behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// app/courses/[id]/page.tsx\nexport default async function CoursePage({ params }) {\n  const { id } = await params;\n  return <h1>Course: {id}</h1>;\n}",
          "expected": "/courses/python renders 'Course: python'."
        },
        "quiz": [
          {
            "q": "In Next.js (Dynamic Routes ([slug]) & Params), which practice should you follow to avoid common mistakes?",
            "options": [
              "Call notFound() from next/navigation when an ID doesn't exist.",
              "Using [id] for optional multi-segment paths when [...slug] is needed.",
              "Skip testing edge cases and assume defaults handle Dynamic Routes ([slug]) & Params",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Call notFound() from next/navigation when an ID doesn't exist."
          }
        ]
      },
      {
        "title": "5. Server Data Fetching & Caching",
        "summary": "Fetch databases or APIs directly inside async Server Components.",
        "lessons": [
          {
            "title": "Server Data Fetching & Caching",
            "overview": "Fetch databases or APIs directly inside async Server Components.",
            "why": "Mastering Server Data Fetching & Caching lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Fetch databases or APIs directly inside async Server Components.",
              "Study the standard syntax pattern (`export default async function Users() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Fetches fresh data on the server with zero client bundle overhead.`).",
              "Avoid common pitfalls (Adding NEXT_PUBLIC_ prefix to secret backend API keys), then try the Practice Exercise below before moving on."
            ],
            "syntax": "export default async function Users() {",
            "examples": [
              {
                "title": "Server Data Fetching & Caching — Simple Example",
                "lang": "Next.js",
                "code": "export default async function Users() {\n  const res = await fetch('https://api.example.com/users', { cache: 'no-store' });\n  const data = await res.json();\n  return <p>Count: {data.length}</p>;\n}",
                "output": "Fetches fresh data on the server with zero client bundle overhead.",
                "lineByLine": [
                  "Line 1 (`export default async function Users() {`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const res = await fetch('https://api.example.com/users', { cache: 'no-store' });`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`const data = await res.json();`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`return <p>Count: {data.length}</p>;`): Sends the computed result back cleanly to the caller.",
                  "Line 5 (`}`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Secret API keys stay safely on the server inside Server Components."
                ]
              }
            ],
            "useCases": [
              "Applying Server Data Fetching & Caching in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Adding NEXT_PUBLIC_ prefix to secret backend API keys. Fix: Only use NEXT_PUBLIC_ for values safe for every browser visitor."
            ],
            "bestPractices": [
              "Only use NEXT_PUBLIC_ for values safe for every browser visitor."
            ],
            "recap": "Server Data Fetching & Caching lets you fetch databases or apis directly inside async server components in Next.js. Key rule to remember: Only use NEXT_PUBLIC_ for values safe for every browser visitor.",
            "practice": "Force fresh dynamic fetch on every request.",
            "solution": "fetch(url, { cache: 'no-store' })"
          }
        ],
        "practicalTask": {
          "title": "Server Data Fetching & Caching Mini-Task",
          "goal": "Practice Server Data Fetching & Caching in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Server Data Fetching & Caching behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "export default async function Users() {\n  const res = await fetch('https://api.example.com/users', { cache: 'no-store' });\n  const data = await res.json();\n  return <p>Count: {data.length}</p>;\n}",
          "expected": "Fetches fresh data on the server with zero client bundle overhead."
        },
        "quiz": [
          {
            "q": "In Next.js (Server Data Fetching & Caching), which practice should you follow to avoid common mistakes?",
            "options": [
              "Only use NEXT_PUBLIC_ for values safe for every browser visitor.",
              "Adding NEXT_PUBLIC_ prefix to secret backend API keys.",
              "Skip testing edge cases and assume defaults handle Server Data Fetching & Caching",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Only use NEXT_PUBLIC_ for values safe for every browser visitor."
          }
        ]
      },
      {
        "title": "6. Streaming UI with loading.tsx & Suspense",
        "summary": "Show instant skeletons while slow data streams in.",
        "lessons": [
          {
            "title": "Streaming UI with loading.tsx & Suspense",
            "overview": "Show instant skeletons while slow data streams in.",
            "why": "Mastering Streaming UI with loading.tsx & Suspense lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Show instant skeletons while slow data streams in.",
              "Study the standard syntax pattern (`import { Suspense } from 'react';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Static shell renders immediately; Stats streams in when ready.`).",
              "Avoid common pitfalls (Blocking the entire page on one slow secondary widget), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import { Suspense } from 'react';",
            "examples": [
              {
                "title": "Streaming UI with loading.tsx & Suspense — Simple Example",
                "lang": "Next.js",
                "code": "import { Suspense } from 'react';\n<Suspense fallback={<p>Loading stats...</p>}><Stats /></Suspense>",
                "output": "Static shell renders immediately; Stats streams in when ready.",
                "lineByLine": [
                  "Line 1 (`import { Suspense } from 'react';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`<Suspense fallback={<p>Loading stats...</p>}><Stats /></Suspense>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Improves perceived speed dramatically on data-heavy dashboards."
                ]
              }
            ],
            "useCases": [
              "Applying Streaming UI with loading.tsx & Suspense in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Blocking the entire page on one slow secondary widget. Fix: Wrap independent slow server fetches in separate <Suspense> boundaries."
            ],
            "bestPractices": [
              "Wrap independent slow server fetches in separate <Suspense> boundaries."
            ],
            "recap": "Streaming UI with loading.tsx & Suspense lets you show instant skeletons while slow data streams in in Next.js. Key rule to remember: Wrap independent slow server fetches in separate <Suspense> boundaries.",
            "practice": "What fallback prop displays while Suspense resolves?",
            "solution": "fallback={<Spinner />}"
          }
        ],
        "practicalTask": {
          "title": "Streaming UI with loading.tsx & Suspense Mini-Task",
          "goal": "Practice Streaming UI with loading.tsx & Suspense in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Streaming UI with loading.tsx & Suspense behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { Suspense } from 'react';\n<Suspense fallback={<p>Loading stats...</p>}><Stats /></Suspense>",
          "expected": "Static shell renders immediately; Stats streams in when ready."
        },
        "quiz": [
          {
            "q": "In Next.js (Streaming UI with loading.tsx & Suspense), which practice should you follow to avoid common mistakes?",
            "options": [
              "Wrap independent slow server fetches in separate <Suspense> boundaries.",
              "Blocking the entire page on one slow secondary widget.",
              "Skip testing edge cases and assume defaults handle Streaming UI with loading.tsx & Suspense",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Wrap independent slow server fetches in separate <Suspense> boundaries."
          }
        ]
      },
      {
        "title": "7. Route Handlers (GET & POST /api/*)",
        "summary": "Build backend REST endpoints inside app/api/*/route.ts.",
        "lessons": [
          {
            "title": "Route Handlers (GET & POST /api/*)",
            "overview": "Build backend REST endpoints inside app/api/*/route.ts.",
            "why": "Mastering Route Handlers (GET & POST /api/*) lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Build backend REST endpoints inside app/api/*/route.ts.",
              "Study the standard syntax pattern (`import { NextResponse } from 'next/server';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`GET /api/health returns 200 JSON { status: 'ok' }.`).",
              "Avoid common pitfalls (Creating both page.tsx and route.ts in the exact same folder), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import { NextResponse } from 'next/server';",
            "examples": [
              {
                "title": "Route Handlers (GET & POST /api/*) — Simple Example",
                "lang": "Next.js",
                "code": "import { NextResponse } from 'next/server';\nexport async function GET() {\n  return NextResponse.json({ status: 'ok' });\n}",
                "output": "GET /api/health returns 200 JSON { status: 'ok' }.",
                "lineByLine": [
                  "Line 1 (`import { NextResponse } from 'next/server';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`export async function GET() {`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`return NextResponse.json({ status: 'ok' });`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Route Handlers keep frontend and API in one deployable repo."
                ]
              }
            ],
            "useCases": [
              "Applying Route Handlers (GET & POST /api/*) in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Creating both page.tsx and route.ts in the exact same folder. Fix: Validate request JSON and return 400 on invalid fields."
            ],
            "bestPractices": [
              "Validate request JSON and return 400 on invalid fields."
            ],
            "recap": "Route Handlers (GET & POST /api/*) lets you build backend rest endpoints inside app/api/*/route.ts in Next.js. Key rule to remember: Validate request JSON and return 400 on invalid fields.",
            "practice": "Return HTTP 201 from a POST handler.",
            "solution": "NextResponse.json(item, { status: 201 })"
          }
        ],
        "practicalTask": {
          "title": "Route Handlers (GET & POST /api/*) Mini-Task",
          "goal": "Practice Route Handlers (GET & POST /api/*) in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Route Handlers (GET & POST /api/*) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { NextResponse } from 'next/server';\nexport async function GET() {\n  return NextResponse.json({ status: 'ok' });\n}",
          "expected": "GET /api/health returns 200 JSON { status: 'ok' }."
        },
        "quiz": [
          {
            "q": "In Next.js (Route Handlers (GET & POST /api/*)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Validate request JSON and return 400 on invalid fields.",
              "Creating both page.tsx and route.ts in the exact same folder.",
              "Skip testing edge cases and assume defaults handle Route Handlers (GET & POST /api/*)",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Validate request JSON and return 400 on invalid fields."
          }
        ]
      },
      {
        "title": "8. Server Actions & Form Mutations",
        "summary": "Run server-side mutations securely with 'use server'.",
        "lessons": [
          {
            "title": "Server Actions & Form Mutations",
            "overview": "Run server-side mutations securely with 'use server'.",
            "why": "Mastering Server Actions & Form Mutations lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Run server-side mutations securely with 'use server'.",
              "Study the standard syntax pattern (`async function saveNote(formData) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Submits form directly to a secure server endpoint without manual fetch boilerplate.`).",
              "Avoid common pitfalls (Trusting formData values without server-side validation), then try the Practice Exercise below before moving on."
            ],
            "syntax": "async function saveNote(formData) {",
            "examples": [
              {
                "title": "Server Actions & Form Mutations — Simple Example",
                "lang": "Next.js",
                "code": "async function saveNote(formData) {\n  'use server';\n  const text = formData.get('text');\n  console.log('Saved:', text);\n}",
                "output": "Submits form directly to a secure server endpoint without manual fetch boilerplate.",
                "lineByLine": [
                  "Line 1 (`async function saveNote(formData) {`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`'use server';`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`const text = formData.get('text');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`console.log('Saved:', text);`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 5 (`}`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Works progressively and integrates cleanly with revalidatePath()."
                ]
              }
            ],
            "useCases": [
              "Applying Server Actions & Form Mutations in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Trusting formData values without server-side validation. Fix: Call revalidatePath('/notes') after mutating database records."
            ],
            "bestPractices": [
              "Call revalidatePath('/notes') after mutating database records."
            ],
            "recap": "Server Actions & Form Mutations lets you run server-side mutations securely with 'use server' in Next.js. Key rule to remember: Call revalidatePath('/notes') after mutating database records.",
            "practice": "Which directive marks a Server Action?",
            "solution": "'use server'"
          }
        ],
        "practicalTask": {
          "title": "Server Actions & Form Mutations Mini-Task",
          "goal": "Practice Server Actions & Form Mutations in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Server Actions & Form Mutations behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "async function saveNote(formData) {\n  'use server';\n  const text = formData.get('text');\n  console.log('Saved:', text);\n}",
          "expected": "Submits form directly to a secure server endpoint without manual fetch boilerplate."
        },
        "quiz": [
          {
            "q": "In Next.js (Server Actions & Form Mutations), which practice should you follow to avoid common mistakes?",
            "options": [
              "Call revalidatePath('/notes') after mutating database records.",
              "Trusting formData values without server-side validation.",
              "Skip testing edge cases and assume defaults handle Server Actions & Form Mutations",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Call revalidatePath('/notes') after mutating database records."
          }
        ]
      },
      {
        "title": "9. Error Handling (error.tsx & not-found.tsx)",
        "summary": "Recover gracefully from failed loads and 404 pages.",
        "lessons": [
          {
            "title": "Error Handling (error.tsx & not-found.tsx)",
            "overview": "Recover gracefully from failed loads and 404 pages.",
            "why": "Mastering Error Handling (error.tsx & not-found.tsx) lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Recover gracefully from failed loads and 404 pages.",
              "Study the standard syntax pattern (`'use client';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Catches runtime errors in a route segment without crashing the whole app.`).",
              "Avoid common pitfalls (Forgetting 'use client' at the top of error.tsx), then try the Practice Exercise below before moving on."
            ],
            "syntax": "'use client';",
            "examples": [
              {
                "title": "Error Handling (error.tsx & not-found.tsx) — Simple Example",
                "lang": "Next.js",
                "code": "'use client';\nexport default function Error({ error, reset }) {\n  return <button onClick={() => reset()}>Retry: {error.message}</button>;\n}",
                "output": "Catches runtime errors in a route segment without crashing the whole app.",
                "lineByLine": [
                  "Line 1 (`'use client';`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`export default function Error({ error, reset }) {`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`return <button onClick={() => reset()}>Retry: {error.message}</button>;`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: error.tsx must be a Client Component because it handles retry clicks."
                ]
              }
            ],
            "useCases": [
              "Applying Error Handling (error.tsx & not-found.tsx) in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Forgetting 'use client' at the top of error.tsx."
            ],
            "bestPractices": [
              "Create custom app/not-found.tsx for friendly 404 screens."
            ],
            "recap": "Error Handling (error.tsx & not-found.tsx) lets you recover gracefully from failed loads and 404 pages in Next.js. Key rule to remember: Create custom app/not-found.tsx for friendly 404 screens.",
            "practice": "Trigger Next.js 404 screen programmatically.",
            "solution": "import { notFound } from 'next/navigation'; notFound();"
          }
        ],
        "practicalTask": {
          "title": "Error Handling (error.tsx & not-found.tsx) Mini-Task",
          "goal": "Practice Error Handling (error.tsx & not-found.tsx) in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Error Handling (error.tsx & not-found.tsx) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "'use client';\nexport default function Error({ error, reset }) {\n  return <button onClick={() => reset()}>Retry: {error.message}</button>;\n}",
          "expected": "Catches runtime errors in a route segment without crashing the whole app."
        },
        "quiz": [
          {
            "q": "In Next.js (Error Handling (error.tsx & not-found.tsx)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Create custom app/not-found.tsx for friendly 404 screens.",
              "Forgetting 'use client' at the top of error.tsx.",
              "Skip testing edge cases and assume defaults handle Error Handling (error.tsx & not-found.tsx)",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Create custom app/not-found.tsx for friendly 404 screens."
          }
        ]
      },
      {
        "title": "10. Static Generation (SSG) vs Dynamic (SSR)",
        "summary": "Pre-build fast static pages at build time with generateStaticParams.",
        "lessons": [
          {
            "title": "Static Generation (SSG) vs Dynamic (SSR)",
            "overview": "Pre-build fast static pages at build time with generateStaticParams.",
            "why": "Mastering Static Generation (SSG) vs Dynamic (SSR) lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Pre-build fast static pages at build time with generateStaticParams.",
              "Study the standard syntax pattern (`export async function generateStaticParams() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Pre-renders /courses/python and /courses/javascript as static HTML.`).",
              "Avoid common pitfalls (Using cookies() or headers() accidentally in a page intended to be static), then try the Practice Exercise below before moving on."
            ],
            "syntax": "export async function generateStaticParams() {",
            "examples": [
              {
                "title": "Static Generation (SSG) vs Dynamic (SSR) — Simple Example",
                "lang": "Next.js",
                "code": "export async function generateStaticParams() {\n  return [{ id: 'python' }, { id: 'javascript' }];\n}",
                "output": "Pre-renders /courses/python and /courses/javascript as static HTML.",
                "lineByLine": [
                  "Line 1 (`export async function generateStaticParams() {`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`return [{ id: 'python' }, { id: 'javascript' }];`): Sends the computed result back cleanly to the caller.",
                  "Line 3 (`}`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Static pages load in milliseconds from CDN edges."
                ]
              }
            ],
            "useCases": [
              "Applying Static Generation (SSG) vs Dynamic (SSR) in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Using cookies() or headers() accidentally in a page intended to be static. Fix: Use static generation for public docs/blogs and dynamic SSR for dashboards."
            ],
            "bestPractices": [
              "Use static generation for public docs/blogs and dynamic SSR for dashboards."
            ],
            "recap": "Static Generation (SSG) vs Dynamic (SSR) lets you pre-build fast static pages at build time with generatestaticparams in Next.js. Key rule to remember: Use static generation for public docs/blogs and dynamic SSR for dashboards.",
            "practice": "Which function pre-declares dynamic routes at build time?",
            "solution": "generateStaticParams()"
          }
        ],
        "practicalTask": {
          "title": "Static Generation (SSG) vs Dynamic (SSR) Mini-Task",
          "goal": "Practice Static Generation (SSG) vs Dynamic (SSR) in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Static Generation (SSG) vs Dynamic (SSR) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "export async function generateStaticParams() {\n  return [{ id: 'python' }, { id: 'javascript' }];\n}",
          "expected": "Pre-renders /courses/python and /courses/javascript as static HTML."
        },
        "quiz": [
          {
            "q": "In Next.js (Static Generation (SSG) vs Dynamic (SSR)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use static generation for public docs/blogs and dynamic SSR for dashboards.",
              "Using cookies() or headers() accidentally in a page intended to be static.",
              "Skip testing edge cases and assume defaults handle Static Generation (SSG) vs Dynamic (SSR)",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use static generation for public docs/blogs and dynamic SSR for dashboards."
          }
        ]
      },
      {
        "title": "11. Image & Font Optimization",
        "summary": "Prevent layout shifts using next/image and next/font.",
        "lessons": [
          {
            "title": "Image & Font Optimization",
            "overview": "Prevent layout shifts using next/image and next/font.",
            "why": "Mastering Image & Font Optimization lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Prevent layout shifts using next/image and next/font.",
              "Study the standard syntax pattern (`import Image from 'next/image';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Serves resized WebP/AVIF images with automatic lazy loading.`).",
              "Avoid common pitfalls (Using raw <img> tags for large unoptimized photos), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import Image from 'next/image';",
            "examples": [
              {
                "title": "Image & Font Optimization — Simple Example",
                "lang": "Next.js",
                "code": "import Image from 'next/image';\n<Image src=\"/hero.png\" alt=\"Hero\" width={600} height={320} />",
                "output": "Serves resized WebP/AVIF images with automatic lazy loading.",
                "lineByLine": [
                  "Line 1 (`import Image from 'next/image';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`<Image src=\"/hero.png\" alt=\"Hero\" width={600} height={320} />`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Eliminates Cumulative Layout Shift (CLS) and speeds up LCP."
                ]
              }
            ],
            "useCases": [
              "Applying Image & Font Optimization in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Using raw <img> tags for large unoptimized photos. Fix: Self-host Google Fonts cleanly via next/font/google."
            ],
            "bestPractices": [
              "Self-host Google Fonts cleanly via next/font/google."
            ],
            "recap": "Image & Font Optimization lets you prevent layout shifts using next/image and next/font in Next.js. Key rule to remember: Self-host Google Fonts cleanly via next/font/google.",
            "practice": "Mark above-the-fold hero image as high priority.",
            "solution": "<Image src=\"/hero.png\" alt=\"Hero\" width={600} height={320} priority />"
          }
        ],
        "practicalTask": {
          "title": "Image & Font Optimization Mini-Task",
          "goal": "Practice Image & Font Optimization in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Image & Font Optimization behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import Image from 'next/image';\n<Image src=\"/hero.png\" alt=\"Hero\" width={600} height={320} />",
          "expected": "Serves resized WebP/AVIF images with automatic lazy loading."
        },
        "quiz": [
          {
            "q": "In Next.js (Image & Font Optimization), which practice should you follow to avoid common mistakes?",
            "options": [
              "Self-host Google Fonts cleanly via next/font/google.",
              "Using raw <img> tags for large unoptimized photos.",
              "Skip testing edge cases and assume defaults handle Image & Font Optimization",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Self-host Google Fonts cleanly via next/font/google."
          }
        ]
      },
      {
        "title": "12. Metadata API & SEO",
        "summary": "Define static metadata or dynamic generateMetadata per route.",
        "lessons": [
          {
            "title": "Metadata API & SEO",
            "overview": "Define static metadata or dynamic generateMetadata per route.",
            "why": "Mastering Metadata API & SEO lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Define static metadata or dynamic generateMetadata per route.",
              "Study the standard syntax pattern (`export const metadata = {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Injects clean <title> and <meta> tags on the server.`).",
              "Avoid common pitfalls (Putting manual <head> tags inside child page.tsx files), then try the Practice Exercise below before moving on."
            ],
            "syntax": "export const metadata = {",
            "examples": [
              {
                "title": "Metadata API & SEO — Simple Example",
                "lang": "Next.js",
                "code": "export const metadata = {\n  title: 'Python Course — Techspace',\n  description: 'Learn Python from basics to production.'\n};",
                "output": "Injects clean <title> and <meta> tags on the server.",
                "lineByLine": [
                  "Line 1 (`export const metadata = {`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`title: 'Python Course — Techspace',`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`description: 'Learn Python from basics to production.'`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`};`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Dynamic routes can fetch title/description per item via generateMetadata."
                ]
              }
            ],
            "useCases": [
              "Applying Metadata API & SEO in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Putting manual <head> tags inside child page.tsx files. Fix: Set metadataBase in root layout for OpenGraph URLs."
            ],
            "bestPractices": [
              "Set metadataBase in root layout for OpenGraph URLs."
            ],
            "recap": "Metadata API & SEO lets you define static metadata or dynamic generatemetadata per route in Next.js. Key rule to remember: Set metadataBase in root layout for OpenGraph URLs.",
            "practice": "Export dynamic metadata function name.",
            "solution": "export async function generateMetadata({ params }) { ... }"
          }
        ],
        "practicalTask": {
          "title": "Metadata API & SEO Mini-Task",
          "goal": "Practice Metadata API & SEO in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Metadata API & SEO behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "export const metadata = {\n  title: 'Python Course — Techspace',\n  description: 'Learn Python from basics to production.'\n};",
          "expected": "Injects clean <title> and <meta> tags on the server."
        },
        "quiz": [
          {
            "q": "In Next.js (Metadata API & SEO), which practice should you follow to avoid common mistakes?",
            "options": [
              "Set metadataBase in root layout for OpenGraph URLs.",
              "Putting manual <head> tags inside child page.tsx files.",
              "Skip testing edge cases and assume defaults handle Metadata API & SEO",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Set metadataBase in root layout for OpenGraph URLs."
          }
        ]
      },
      {
        "title": "13. Middleware & Route Protection",
        "summary": "Run fast edge logic before requests reach pages.",
        "lessons": [
          {
            "title": "Middleware & Route Protection",
            "overview": "Run fast edge logic before requests reach pages.",
            "why": "Mastering Middleware & Route Protection lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Run fast edge logic before requests reach pages.",
              "Study the standard syntax pattern (`import { NextResponse } from 'next/server';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Intercepts matching routes for redirects, headers, or session cookie checks.`).",
              "Avoid common pitfalls (Running heavy database queries inside Edge middleware), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import { NextResponse } from 'next/server';",
            "examples": [
              {
                "title": "Middleware & Route Protection — Simple Example",
                "lang": "Next.js",
                "code": "import { NextResponse } from 'next/server';\nexport function middleware(req) {\n  return NextResponse.next();\n}",
                "output": "Intercepts matching routes for redirects, headers, or session cookie checks.",
                "lineByLine": [
                  "Line 1 (`import { NextResponse } from 'next/server';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`export function middleware(req) {`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`return NextResponse.next();`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core Next.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Keeps auth gate checks clean across /dashboard/* routes."
                ]
              }
            ],
            "useCases": [
              "Applying Middleware & Route Protection in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Running heavy database queries inside Edge middleware. Fix: Always re-verify auth inside Server Actions and Route Handlers too."
            ],
            "bestPractices": [
              "Always re-verify auth inside Server Actions and Route Handlers too."
            ],
            "recap": "Middleware & Route Protection lets you run fast edge logic before requests reach pages in Next.js. Key rule to remember: Always re-verify auth inside Server Actions and Route Handlers too.",
            "practice": "Match only /dashboard paths in middleware.",
            "solution": "export const config = { matcher: ['/dashboard/:path*'] };"
          }
        ],
        "practicalTask": {
          "title": "Middleware & Route Protection Mini-Task",
          "goal": "Practice Middleware & Route Protection in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Middleware & Route Protection behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { NextResponse } from 'next/server';\nexport function middleware(req) {\n  return NextResponse.next();\n}",
          "expected": "Intercepts matching routes for redirects, headers, or session cookie checks."
        },
        "quiz": [
          {
            "q": "In Next.js (Middleware & Route Protection), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always re-verify auth inside Server Actions and Route Handlers too.",
              "Running heavy database queries inside Edge middleware.",
              "Skip testing edge cases and assume defaults handle Middleware & Route Protection",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always re-verify auth inside Server Actions and Route Handlers too."
          }
        ]
      },
      {
        "title": "14. Environment Variables & Security",
        "summary": "Separate public NEXT_PUBLIC_ config from server-only secrets.",
        "lessons": [
          {
            "title": "Environment Variables & Security",
            "overview": "Separate public NEXT_PUBLIC_ config from server-only secrets.",
            "why": "Mastering Environment Variables & Security lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Separate public NEXT_PUBLIC_ config from server-only secrets.",
              "Study the standard syntax pattern (`const dbUrl = process.env.DATABASE_URL; // server-only`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Server secrets stay invisible to client bundles.`).",
              "Avoid common pitfalls (Prefixing API secrets with NEXT_PUBLIC_), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const dbUrl = process.env.DATABASE_URL; // server-only",
            "examples": [
              {
                "title": "Environment Variables & Security — Simple Example",
                "lang": "Next.js",
                "code": "const dbUrl = process.env.DATABASE_URL; // server-only\nconst appName = process.env.NEXT_PUBLIC_APP_NAME;",
                "output": "Server secrets stay invisible to client bundles.",
                "lineByLine": [
                  "Line 1 (`const dbUrl = process.env.DATABASE_URL; // server-only`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const appName = process.env.NEXT_PUBLIC_APP_NAME;`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Prevents leaking database URLs or LLM keys to browser DevTools."
                ]
              }
            ],
            "useCases": [
              "Applying Environment Variables & Security in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Prefixing API secrets with NEXT_PUBLIC_. Fix: Add .env.local to .gitignore."
            ],
            "bestPractices": [
              "Add .env.local to .gitignore."
            ],
            "recap": "Environment Variables & Security lets you separate public next_public_ config from server-only secrets in Next.js. Key rule to remember: Add .env.local to .gitignore.",
            "practice": "Which env var prefix exposes a variable to browser JS?",
            "solution": "NEXT_PUBLIC_"
          }
        ],
        "practicalTask": {
          "title": "Environment Variables & Security Mini-Task",
          "goal": "Practice Environment Variables & Security in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Environment Variables & Security behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const dbUrl = process.env.DATABASE_URL; // server-only\nconst appName = process.env.NEXT_PUBLIC_APP_NAME;",
          "expected": "Server secrets stay invisible to client bundles."
        },
        "quiz": [
          {
            "q": "In Next.js (Environment Variables & Security), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add .env.local to .gitignore.",
              "Prefixing API secrets with NEXT_PUBLIC_.",
              "Skip testing edge cases and assume defaults handle Environment Variables & Security",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add .env.local to .gitignore."
          }
        ]
      },
      {
        "title": "15. Build & Deployment Checklist",
        "summary": "Verify production builds locally with next build and next start.",
        "lessons": [
          {
            "title": "Build & Deployment Checklist",
            "overview": "Verify production builds locally with next build and next start.",
            "why": "Mastering Build & Deployment Checklist lets you write clean, bug-free Next.js applications.",
            "steps": [
              "Start with the core goal: Verify production builds locally with next build and next start.",
              "Study the standard syntax pattern (`// Terminal:`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Catches TypeScript, ESLint, and SSR mismatches before pushing.`).",
              "Avoid common pitfalls (Deploying without testing 'npm run build' locally first), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Terminal:",
            "examples": [
              {
                "title": "Build & Deployment Checklist — Simple Example",
                "lang": "Next.js",
                "code": "// Terminal:\n// npm run build && npm run start\nconsole.log('Production bundle verified');",
                "output": "Catches TypeScript, ESLint, and SSR mismatches before pushing.",
                "lineByLine": [
                  "Line 1 (Comment): Terminal:",
                  "Line 2 (Comment): npm run build && npm run start",
                  "Line 3 (`console.log('Production bundle verified');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: next build reveals bundle sizes and static vs dynamic route modes."
                ]
              }
            ],
            "useCases": [
              "Applying Build & Deployment Checklist in day-to-day Next.js development",
              "Coordinating shared data contracts, validation rules, and types across frontend UI and server APIs",
              "Managing environment variables, API routing, and persistent database storage end to end"
            ],
            "commonErrors": [
              "Deploying without testing 'npm run build' locally first. Fix: Use next.config.* images.unoptimized: true if exporting purely static HTML."
            ],
            "bestPractices": [
              "Use next.config.* images.unoptimized: true if exporting purely static HTML."
            ],
            "recap": "Build & Deployment Checklist lets you verify production builds locally with next build and next start in Next.js. Key rule to remember: Use next.config.* images.unoptimized: true if exporting purely static HTML.",
            "practice": "Which command creates the production .next build?",
            "solution": "npm run build"
          }
        ],
        "practicalTask": {
          "title": "Build & Deployment Checklist Mini-Task",
          "goal": "Practice Build & Deployment Checklist in Next.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Build & Deployment Checklist behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Terminal:\n// npm run build && npm run start\nconsole.log('Production bundle verified');",
          "expected": "Catches TypeScript, ESLint, and SSR mismatches before pushing."
        },
        "quiz": [
          {
            "q": "In Next.js (Build & Deployment Checklist), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use next.config.* images.unoptimized: true if exporting purely static HTML.",
              "Deploying without testing 'npm run build' locally first.",
              "Skip testing edge cases and assume defaults handle Build & Deployment Checklist",
              "Copy code blindly without checking Next.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use next.config.* images.unoptimized: true if exporting purely static HTML."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Full-Stack Developer Notes App with Route Handlers",
        "difficulty": "Intermediate",
        "description": "Build a Next.js App Router app with server-rendered note lists and a /api/notes POST endpoint.",
        "skills": [
          "App Router",
          "Route Handlers",
          "Server/Client Boundaries"
        ],
        "requirements": [
          "GET & POST /api/notes route handler.",
          "Dynamic /notes/[id] detail page."
        ],
        "setup": "npx create-next-app@latest",
        "plan": [
          "Create app/api/notes/route.ts.",
          "Build server page listing notes and client form submitting POST requests."
        ],
        "starterCode": "import { NextResponse } from 'next/server';\nexport async function GET() { return NextResponse.json([{ id: 1, title: 'Learn Next.js' }]); }",
        "explanation": "Route handlers replace separate Express boilerplate for small-to-medium full-stack apps.",
        "expectedResult": "SEO-ready pages paired with typed JSON API routes.",
        "extensions": [
          "Connect Route Handlers to PostgreSQL via Prisma."
        ]
      }
    ]
  },
  "angular": {
    "id": "angular",
    "title": "Angular",
    "category": "Frontend Development",
    "difficulty": "Intermediate",
    "intro": "Angular is a batteries-included TypeScript framework by Google featuring standalone components, dependency injection, reactive forms, and RxJS.",
    "prerequisites": [
      "TypeScript & HTML/CSS fundamentals"
    ],
    "outcomes": [
      "Build standalone Angular components with templates and signals",
      "Share data cleanly using injectable Services and HttpClient",
      "Validate user input with Reactive Forms"
    ],
    "modules": [
      {
        "title": "1. Components, Signals & Control Flow",
        "summary": "Create standalone Angular components with signals and @for/@if.",
        "lessons": [
          {
            "title": "Components, Signals & Control Flow",
            "overview": "Angular components pair a TypeScript class decorated with @Component with an HTML template using modern @if/@for control flow.",
            "why": "Strong conventions, built-in routing, DI, and strict typing help large teams scale safely.",
            "steps": [
              "Start with the core goal: Angular components pair a TypeScript class decorated with @Component with an HTML template using modern @if/@for control flow.",
              "Study the standard syntax pattern (`@Component({ selector: 'app-counter', standalone: true, template: `<button (click)=\"inc()\">{{ count() }}</button>` })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders 'Total: 3' followed by Angular, TypeScript, and RxJS.`).",
              "Avoid common pitfalls (Forgetting track in @for loops, which hurts DOM diffing performance), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@Component({ selector: 'app-counter', standalone: true, template: `<button (click)=\"inc()\">{{ count() }}</button>` })",
            "examples": [
              {
                "title": "Standalone Course Filter Component",
                "lang": "TypeScript",
                "code": "import { Component, signal, computed } from '@angular/core';\n\n@Component({\n  selector: 'app-courses',\n  standalone: true,\n  template: `\n    <p>Total: {{ total() }}</p>\n    @for (c of courses(); track c) {\n      <div>{{ c }}</div>\n    }\n  `\n})\nexport class CoursesComponent {\n  courses = signal(['Angular', 'TypeScript', 'RxJS']);\n  total = computed(() => this.courses().length);\n}",
                "output": "Renders 'Total: 3' followed by Angular, TypeScript, and RxJS.",
                "lineByLine": [
                  "Line 1 (`import { Component, signal, computed } from '@angular/core';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`@Component({`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`selector: 'app-courses',`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`standalone: true,`): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 5 (`template: ``): Executes a core TypeScript step combining the syntax pattern shown above with concrete values.",
                  "Line 6 (`<p>Total: {{ total() }}</p>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: signal() tracks fine-grained reactivity; computed() recalculates automatically."
                ]
              }
            ],
            "useCases": [
              "Applying Components, Signals & Control Flow in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting track in @for loops, which hurts DOM diffing performance. Fix: Use standalone components and signals in modern Angular 17+."
            ],
            "bestPractices": [
              "Use standalone components and signals in modern Angular 17+."
            ],
            "recap": "Angular combines TypeScript classes, templates, signals, and DI into one cohesive framework.",
            "practice": "Write a computed signal doubling a count signal.",
            "solution": "count = signal(3); doubled = computed(() => this.count() * 2);"
          }
        ],
        "practicalTask": {
          "title": "Components, Signals & Control Flow Mini-Task",
          "goal": "Practice Components, Signals & Control Flow in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Components, Signals & Control Flow behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { Component, signal, computed } from '@angular/core';\n\n@Component({\n  selector: 'app-courses',\n  standalone: true,\n  template: `\n    <p>Total: {{ total() }}</p>\n    @for (c of courses(); track c) {\n      <div>{{ c }}</div>\n    }\n  `\n})\nexport class CoursesComponent {\n  courses = signal(['Angular', 'TypeScript', 'RxJS']);\n  total = computed(() => this.courses().length);\n}",
          "expected": "Renders 'Total: 3' followed by Angular, TypeScript, and RxJS."
        },
        "quiz": [
          {
            "q": "In Angular (Components, Signals & Control Flow), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use standalone components and signals in modern Angular 17+.",
              "Forgetting track in @for loops, which hurts DOM diffing performance.",
              "Skip testing edge cases and assume defaults handle Components, Signals & Control Flow",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use standalone components and signals in modern Angular 17+."
          }
        ]
      },
      {
        "title": "2. Angular CLI & Project Structure",
        "summary": "Scaffold standalone apps cleanly using ng new and ng generate.",
        "lessons": [
          {
            "title": "Angular CLI & Project Structure",
            "overview": "Scaffold standalone apps cleanly using ng new and ng generate.",
            "why": "Mastering Angular CLI & Project Structure lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Scaffold standalone apps cleanly using ng new and ng generate.",
              "Study the standard syntax pattern (`// ng new techspace-ng --standalone`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Creates modular component, HTML template, and spec test.`).",
              "Avoid common pitfalls (Creating NgModules needlessly in modern Angular 17+), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// ng new techspace-ng --standalone",
            "examples": [
              {
                "title": "Angular CLI & Project Structure — Simple Example",
                "lang": "Angular",
                "code": "// ng new techspace-ng --standalone\n// ng generate component course-card",
                "output": "Creates modular component, HTML template, and spec test.",
                "lineByLine": [
                  "Line 1 (Comment): ng new techspace-ng --standalone",
                  "Line 2 (Comment): ng generate component course-card",
                  "Key takeaway: Consistent structure helps large teams scale effortlessly."
                ]
              }
            ],
            "useCases": [
              "Applying Angular CLI & Project Structure in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Creating NgModules needlessly in modern Angular 17+. Fix: Use standalone: true components across new apps."
            ],
            "bestPractices": [
              "Use standalone: true components across new apps."
            ],
            "recap": "Angular CLI & Project Structure lets you scaffold standalone apps cleanly using ng new and ng generate in Angular. Key rule to remember: Use standalone: true components across new apps.",
            "practice": "Generate a service via Angular CLI.",
            "solution": "ng generate service services/course"
          }
        ],
        "practicalTask": {
          "title": "Angular CLI & Project Structure Mini-Task",
          "goal": "Practice Angular CLI & Project Structure in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Angular CLI & Project Structure behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// ng new techspace-ng --standalone\n// ng generate component course-card",
          "expected": "Creates modular component, HTML template, and spec test."
        },
        "quiz": [
          {
            "q": "In Angular (Angular CLI & Project Structure), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use standalone: true components across new apps.",
              "Creating NgModules needlessly in modern Angular 17+.",
              "Skip testing edge cases and assume defaults handle Angular CLI & Project Structure",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use standalone: true components across new apps."
          }
        ]
      },
      {
        "title": "3. Templates, Interpolation & Property Binding",
        "summary": "Bind data with {{ expr }}, [prop], and (event).",
        "lessons": [
          {
            "title": "Templates, Interpolation & Property Binding",
            "overview": "Bind data with {{ expr }}, [prop], and (event).",
            "why": "Mastering Templates, Interpolation & Property Binding lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Bind data with {{ expr }}, [prop], and (event).",
              "Study the standard syntax pattern (`<button [disabled]=\"isLoading()\" (click)=\"save()\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Disables button while loading and updates label automatically.`).",
              "Avoid common pitfalls (Writing disabled=\"{{isLoading()}}\" (always truthy string!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<button [disabled]=\"isLoading()\" (click)=\"save()\">",
            "examples": [
              {
                "title": "Templates, Interpolation & Property Binding — Simple Example",
                "lang": "Angular",
                "code": "<button [disabled]=\"isLoading()\" (click)=\"save()\">\n  {{ isLoading() ? 'Saving...' : 'Save' }}\n</button>",
                "output": "Disables button while loading and updates label automatically.",
                "lineByLine": [
                  "Line 1 (`<button [disabled]=\"isLoading()\" (click)=\"save()\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`{{ isLoading() ? 'Saving...' : 'Save' }}`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`</button>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: [disabled] binds boolean property cleanly unlike string attributes."
                ]
              }
            ],
            "useCases": [
              "Applying Templates, Interpolation & Property Binding in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Writing disabled=\"{{isLoading()}}\" (always truthy string!). Fix: Use [property] for booleans/objects and {{ }} for text."
            ],
            "bestPractices": [
              "Use [property] for booleans/objects and {{ }} for text."
            ],
            "recap": "Templates, Interpolation & Property Binding lets you bind data with {{ expr }}, [prop], and (event) in Angular. Key rule to remember: Use [property] for booleans/objects and {{ }} for text.",
            "practice": "Bind an image src property dynamically.",
            "solution": "<img [src]=\"avatarUrl\" alt=\"Avatar\">"
          }
        ],
        "practicalTask": {
          "title": "Templates, Interpolation & Property Binding Mini-Task",
          "goal": "Practice Templates, Interpolation & Property Binding in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Templates, Interpolation & Property Binding behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<button [disabled]=\"isLoading()\" (click)=\"save()\">\n  {{ isLoading() ? 'Saving...' : 'Save' }}\n</button>",
          "expected": "Disables button while loading and updates label automatically."
        },
        "quiz": [
          {
            "q": "In Angular (Templates, Interpolation & Property Binding), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use [property] for booleans/objects and {{ }} for text.",
              "Writing disabled=\"{{isLoading()}}\" (always truthy string!).",
              "Skip testing edge cases and assume defaults handle Templates, Interpolation & Property Binding",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use [property] for booleans/objects and {{ }} for text."
          }
        ]
      },
      {
        "title": "4. Modern Control Flow (@if, @for, @switch)",
        "summary": "Render conditions and lists cleanly with built-in @if and @for.",
        "lessons": [
          {
            "title": "Modern Control Flow (@if, @for, @switch)",
            "overview": "Render conditions and lists cleanly with built-in @if and @for.",
            "why": "Mastering Modern Control Flow (@if, @for, @switch) lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Render conditions and lists cleanly with built-in @if and @for.",
              "Study the standard syntax pattern (`@if (items().length > 0) {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders items efficiently and falls back to Empty cleanly.`).",
              "Avoid common pitfalls (Omitting 'track item.id' in @for loops), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@if (items().length > 0) {",
            "examples": [
              {
                "title": "Modern Control Flow (@if, @for, @switch) — Simple Example",
                "lang": "Angular",
                "code": "@if (items().length > 0) {\n  @for (item of items(); track item.id) { <p>{{ item.name }}</p> }\n} @else { <p>Empty</p> }",
                "output": "Renders items efficiently and falls back to Empty cleanly.",
                "lineByLine": [
                  "Line 1 (`@if (items().length > 0) {`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`@for (item of items(); track item.id) { <p>{{ item.name }}</p> }`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`} @else { <p>Empty</p> }`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Built-in control flow requires no CommonModule import and enforces track."
                ]
              }
            ],
            "useCases": [
              "Applying Modern Control Flow (@if, @for, @switch) in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Omitting 'track item.id' in @for loops. Fix: Track by unique ID rather than $index on mutable lists."
            ],
            "bestPractices": [
              "Track by unique ID rather than $index on mutable lists."
            ],
            "recap": "Modern Control Flow (@if, @for, @switch) lets you render conditions and lists cleanly with built-in @if and @for in Angular. Key rule to remember: Track by unique ID rather than $index on mutable lists.",
            "practice": "Write an @if/@else block for isLoggedIn().",
            "solution": "@if (isLoggedIn()) { <p>Welcome</p> } @else { <p>Sign in</p> }"
          }
        ],
        "practicalTask": {
          "title": "Modern Control Flow (@if, @for, @switch) Mini-Task",
          "goal": "Practice Modern Control Flow (@if, @for, @switch) in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Modern Control Flow (@if, @for, @switch) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "@if (items().length > 0) {\n  @for (item of items(); track item.id) { <p>{{ item.name }}</p> }\n} @else { <p>Empty</p> }",
          "expected": "Renders items efficiently and falls back to Empty cleanly."
        },
        "quiz": [
          {
            "q": "In Angular (Modern Control Flow (@if, @for, @switch)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Track by unique ID rather than $index on mutable lists.",
              "Omitting 'track item.id' in @for loops.",
              "Skip testing edge cases and assume defaults handle Modern Control Flow (@if, @for, @switch)",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Track by unique ID rather than $index on mutable lists."
          }
        ]
      },
      {
        "title": "5. Signals: signal, computed & effect",
        "summary": "Manage fine-grained reactive state without manual subscriptions.",
        "lessons": [
          {
            "title": "Signals: signal, computed & effect",
            "overview": "Manage fine-grained reactive state without manual subscriptions.",
            "why": "Mastering Signals: signal, computed & effect lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Manage fine-grained reactive state without manual subscriptions.",
              "Study the standard syntax pattern (`const price = signal(100);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`withTax updates automatically whenever price changes.`).",
              "Avoid common pitfalls (Mutating an array signal in place instead of using .update(arr => [...arr, x])), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const price = signal(100);",
            "examples": [
              {
                "title": "Signals: signal, computed & effect — Simple Example",
                "lang": "Angular",
                "code": "const price = signal(100);\nconst withTax = computed(() => price() * 1.18);",
                "output": "withTax updates automatically whenever price changes.",
                "lineByLine": [
                  "Line 1 (`const price = signal(100);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const withTax = computed(() => price() * 1.18);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Signals eliminate complex RxJS boilerplate for synchronous UI state."
                ]
              }
            ],
            "useCases": [
              "Applying Signals: signal, computed & effect in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Mutating an array signal in place instead of using .update(arr => [...arr, x])."
            ],
            "bestPractices": [
              "Keep derived values in computed() rather than effect()."
            ],
            "recap": "Signals: signal, computed & effect lets you manage fine-grained reactive state without manual subscriptions in Angular. Key rule to remember: Keep derived values in computed() rather than effect().",
            "practice": "Increment a count signal by 1.",
            "solution": "count.update(n => n + 1);"
          }
        ],
        "practicalTask": {
          "title": "Signals: signal, computed & effect Mini-Task",
          "goal": "Practice Signals: signal, computed & effect in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Signals: signal, computed & effect behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const price = signal(100);\nconst withTax = computed(() => price() * 1.18);",
          "expected": "withTax updates automatically whenever price changes."
        },
        "quiz": [
          {
            "q": "In Angular (Signals: signal, computed & effect), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep derived values in computed() rather than effect().",
              "Mutating an array signal in place instead of using .update(arr => [...arr, x]).",
              "Skip testing edge cases and assume defaults handle Signals: signal, computed & effect",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep derived values in computed() rather than effect()."
          }
        ]
      },
      {
        "title": "6. Component Inputs & Outputs",
        "summary": "Pass data down via input() and emit events up via output().",
        "lessons": [
          {
            "title": "Component Inputs & Outputs",
            "overview": "Pass data down via input() and emit events up via output().",
            "why": "Mastering Component Inputs & Outputs lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Pass data down via input() and emit events up via output().",
              "Study the standard syntax pattern (`title = input.required<string>();`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Enforces required parent inputs at compile time.`).",
              "Avoid common pitfalls (Mutating an input signal from inside the child), then try the Practice Exercise below before moving on."
            ],
            "syntax": "title = input.required<string>();",
            "examples": [
              {
                "title": "Component Inputs & Outputs — Simple Example",
                "lang": "Angular",
                "code": "title = input.required<string>();\nselected = output<string>();",
                "output": "Enforces required parent inputs at compile time.",
                "lineByLine": [
                  "Line 1 (`title = input.required<string>();`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`selected = output<string>();`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Clean parent-child contracts without shared globals."
                ]
              }
            ],
            "useCases": [
              "Applying Component Inputs & Outputs in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Mutating an input signal from inside the child. Fix: Emit user actions upward with this.selected.emit(id)."
            ],
            "bestPractices": [
              "Emit user actions upward with this.selected.emit(id)."
            ],
            "recap": "Component Inputs & Outputs lets you pass data down via input() and emit events up via output() in Angular. Key rule to remember: Emit user actions upward with this.selected.emit(id).",
            "practice": "Emit an event on button click.",
            "solution": "(click)=\"selected.emit(title())\""
          }
        ],
        "practicalTask": {
          "title": "Component Inputs & Outputs Mini-Task",
          "goal": "Practice Component Inputs & Outputs in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Component Inputs & Outputs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "title = input.required<string>();\nselected = output<string>();",
          "expected": "Enforces required parent inputs at compile time."
        },
        "quiz": [
          {
            "q": "In Angular (Component Inputs & Outputs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Emit user actions upward with this.selected.emit(id).",
              "Mutating an input signal from inside the child.",
              "Skip testing edge cases and assume defaults handle Component Inputs & Outputs",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Emit user actions upward with this.selected.emit(id)."
          }
        ]
      },
      {
        "title": "7. Dependency Injection & Services",
        "summary": "Share state and business logic cleanly via @Injectable services.",
        "lessons": [
          {
            "title": "Dependency Injection & Services",
            "overview": "Share state and business logic cleanly via @Injectable services.",
            "why": "Mastering Dependency Injection & Services lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Share state and business logic cleanly via @Injectable services.",
              "Study the standard syntax pattern (`@Injectable({ providedIn: 'root' })`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Inject anywhere cleanly with private svc = inject(CourseService).`).",
              "Avoid common pitfalls (Instantiating services manually with 'new CourseService()'), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@Injectable({ providedIn: 'root' })",
            "examples": [
              {
                "title": "Dependency Injection & Services — Simple Example",
                "lang": "Angular",
                "code": "@Injectable({ providedIn: 'root' })\nexport class CourseService {\n  getAll() { return ['Angular', 'TS']; }\n}",
                "output": "Inject anywhere cleanly with private svc = inject(CourseService).",
                "lineByLine": [
                  "Line 1 (`@Injectable({ providedIn: 'root' })`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`export class CourseService {`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`getAll() { return ['Angular', 'TS']; }`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`}`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Singleton root services share cached data across pages."
                ]
              }
            ],
            "useCases": [
              "Applying Dependency Injection & Services in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Instantiating services manually with 'new CourseService()'. Fix: Prefer inject() function for concise field injection."
            ],
            "bestPractices": [
              "Prefer inject() function for concise field injection."
            ],
            "recap": "Dependency Injection & Services lets you share state and business logic cleanly via @injectable services in Angular. Key rule to remember: Prefer inject() function for concise field injection.",
            "practice": "Inject CourseService inside a component.",
            "solution": "private courseSvc = inject(CourseService);"
          }
        ],
        "practicalTask": {
          "title": "Dependency Injection & Services Mini-Task",
          "goal": "Practice Dependency Injection & Services in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Dependency Injection & Services behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "@Injectable({ providedIn: 'root' })\nexport class CourseService {\n  getAll() { return ['Angular', 'TS']; }\n}",
          "expected": "Inject anywhere cleanly with private svc = inject(CourseService)."
        },
        "quiz": [
          {
            "q": "In Angular (Dependency Injection & Services), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer inject() function for concise field injection.",
              "Instantiating services manually with 'new CourseService()'.",
              "Skip testing edge cases and assume defaults handle Dependency Injection & Services",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer inject() function for concise field injection."
          }
        ]
      },
      {
        "title": "8. HTTP Client & API Requests",
        "summary": "Fetch and post typed JSON using HttpClient and Observable/toSignal.",
        "lessons": [
          {
            "title": "HTTP Client & API Requests",
            "overview": "Fetch and post typed JSON using HttpClient and Observable/toSignal.",
            "why": "Mastering HTTP Client & API Requests lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Fetch and post typed JSON using HttpClient and Observable/toSignal.",
              "Study the standard syntax pattern (`http.get<Course[]>('/api/courses').subscribe(data => courses.set(data));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Fetches typed Course[] array from backend API.`).",
              "Avoid common pitfalls (Forgetting provideHttpClient() in standalone app config), then try the Practice Exercise below before moving on."
            ],
            "syntax": "http.get<Course[]>('/api/courses').subscribe(data => courses.set(data));",
            "examples": [
              {
                "title": "HTTP Client & API Requests — Simple Example",
                "lang": "Angular",
                "code": "http.get<Course[]>('/api/courses').subscribe(data => courses.set(data));",
                "output": "Fetches typed Course[] array from backend API.",
                "lineByLine": [
                  "Line 1 (`http.get<Course[]>('/api/courses').subscribe(data => courses.set(data));`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Provide provideHttpClient() in app.config.ts."
                ]
              }
            ],
            "useCases": [
              "Applying HTTP Client & API Requests in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting provideHttpClient() in standalone app config. Fix: Type every HttpClient.get<T>() call explicitly."
            ],
            "bestPractices": [
              "Type every HttpClient.get<T>() call explicitly."
            ],
            "recap": "HTTP Client & API Requests lets you fetch and post typed json using httpclient and observable/tosignal in Angular. Key rule to remember: Type every HttpClient.get<T>() call explicitly.",
            "practice": "Send a POST request with HttpClient.",
            "solution": "this.http.post('/api/items', payload)"
          }
        ],
        "practicalTask": {
          "title": "HTTP Client & API Requests Mini-Task",
          "goal": "Practice HTTP Client & API Requests in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how HTTP Client & API Requests behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "http.get<Course[]>('/api/courses').subscribe(data => courses.set(data));",
          "expected": "Fetches typed Course[] array from backend API."
        },
        "quiz": [
          {
            "q": "In Angular (HTTP Client & API Requests), which practice should you follow to avoid common mistakes?",
            "options": [
              "Type every HttpClient.get<T>() call explicitly.",
              "Forgetting provideHttpClient() in standalone app config.",
              "Skip testing edge cases and assume defaults handle HTTP Client & API Requests",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Type every HttpClient.get<T>() call explicitly."
          }
        ]
      },
      {
        "title": "9. RxJS Observables & Operators",
        "summary": "Transform async streams with pipe, map, debounceTime, and switchMap.",
        "lessons": [
          {
            "title": "RxJS Observables & Operators",
            "overview": "Transform async streams with pipe, map, debounceTime, and switchMap.",
            "why": "Mastering RxJS Observables & Operators lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Transform async streams with pipe, map, debounceTime, and switchMap.",
              "Study the standard syntax pattern (`search$.pipe(debounceTime(300), switchMap(q => api.search(q)))`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Waits 300ms after typing and cancels stale HTTP requests.`).",
              "Avoid common pitfalls (Subscribing inside components without unsubscribing (use async pipe or takeUntilDestroyed)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "search$.pipe(debounceTime(300), switchMap(q => api.search(q)))",
            "examples": [
              {
                "title": "RxJS Observables & Operators — Simple Example",
                "lang": "Angular",
                "code": "search$.pipe(debounceTime(300), switchMap(q => api.search(q)))",
                "output": "Waits 300ms after typing and cancels stale HTTP requests.",
                "lineByLine": [
                  "Line 1 (`search$.pipe(debounceTime(300), switchMap(q => api.search(q)))`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: switchMap prevents out-of-order search results overwriting newer queries."
                ]
              }
            ],
            "useCases": [
              "Applying RxJS Observables & Operators in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Subscribing inside components without unsubscribing (use async pipe or takeUntilDestroyed)."
            ],
            "bestPractices": [
              "Use takeUntilDestroyed() or async pipe for zero memory leaks."
            ],
            "recap": "RxJS Observables & Operators lets you transform async streams with pipe, map, debouncetime, and switchmap in Angular. Key rule to remember: Use takeUntilDestroyed() or async pipe for zero memory leaks.",
            "practice": "Which RxJS operator cancels previous in-flight requests?",
            "solution": "switchMap"
          }
        ],
        "practicalTask": {
          "title": "RxJS Observables & Operators Mini-Task",
          "goal": "Practice RxJS Observables & Operators in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how RxJS Observables & Operators behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "search$.pipe(debounceTime(300), switchMap(q => api.search(q)))",
          "expected": "Waits 300ms after typing and cancels stale HTTP requests."
        },
        "quiz": [
          {
            "q": "In Angular (RxJS Observables & Operators), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use takeUntilDestroyed() or async pipe for zero memory leaks.",
              "Subscribing inside components without unsubscribing (use async pipe or takeUntilDestroyed).",
              "Skip testing edge cases and assume defaults handle RxJS Observables & Operators",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use takeUntilDestroyed() or async pipe for zero memory leaks."
          }
        ]
      },
      {
        "title": "10. Template-Driven vs Reactive Forms",
        "summary": "Build scalable validated forms with FormBuilder and Validators.",
        "lessons": [
          {
            "title": "Template-Driven vs Reactive Forms",
            "overview": "Build scalable validated forms with FormBuilder and Validators.",
            "why": "Mastering Template-Driven vs Reactive Forms lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Build scalable validated forms with FormBuilder and Validators.",
              "Study the standard syntax pattern (`form = this.fb.group({ email: ['', [Validators.required, Validators.email]] });`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Tracks valid, touched, and errors state automatically in TypeScript.`).",
              "Avoid common pitfalls (Showing validation errors before the user touches the field), then try the Practice Exercise below before moving on."
            ],
            "syntax": "form = this.fb.group({ email: ['', [Validators.required, Validators.email]] });",
            "examples": [
              {
                "title": "Template-Driven vs Reactive Forms — Simple Example",
                "lang": "Angular",
                "code": "form = this.fb.group({ email: ['', [Validators.required, Validators.email]] });",
                "output": "Tracks valid, touched, and errors state automatically in TypeScript.",
                "lineByLine": [
                  "Line 1 (`form = this.fb.group({ email: ['', [Validators.required, Validators.email]] });`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Reactive forms are easy to unit-test without DOM rendering."
                ]
              }
            ],
            "useCases": [
              "Applying Template-Driven vs Reactive Forms in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Showing validation errors before the user touches the field. Fix: Check form.controls.email.touched && form.controls.email.invalid."
            ],
            "bestPractices": [
              "Check form.controls.email.touched && form.controls.email.invalid."
            ],
            "recap": "Template-Driven vs Reactive Forms lets you build scalable validated forms with formbuilder and validators in Angular. Key rule to remember: Check form.controls.email.touched && form.controls.email.invalid.",
            "practice": "Require minimum length 6 on a password control.",
            "solution": "password: ['', [Validators.required, Validators.minLength(6)]]"
          }
        ],
        "practicalTask": {
          "title": "Template-Driven vs Reactive Forms Mini-Task",
          "goal": "Practice Template-Driven vs Reactive Forms in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Template-Driven vs Reactive Forms behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "form = this.fb.group({ email: ['', [Validators.required, Validators.email]] });",
          "expected": "Tracks valid, touched, and errors state automatically in TypeScript."
        },
        "quiz": [
          {
            "q": "In Angular (Template-Driven vs Reactive Forms), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check form.controls.email.touched && form.controls.email.invalid.",
              "Showing validation errors before the user touches the field.",
              "Skip testing edge cases and assume defaults handle Template-Driven vs Reactive Forms",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check form.controls.email.touched && form.controls.email.invalid."
          }
        ]
      },
      {
        "title": "11. Angular Router & Lazy Loading",
        "summary": "Navigate views cleanly and split bundles per route.",
        "lessons": [
          {
            "title": "Angular Router & Lazy Loading",
            "overview": "Navigate views cleanly and split bundles per route.",
            "why": "Mastering Angular Router & Lazy Loading lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Navigate views cleanly and split bundles per route.",
              "Study the standard syntax pattern (`{ path: 'courses', loadComponent: () => import('./courses').then(m => m.Courses) }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Downloads the Courses chunk only when the user visits /courses.`).",
              "Avoid common pitfalls (Importing every heavy page component eagerly in app.routes.ts), then try the Practice Exercise below before moving on."
            ],
            "syntax": "{ path: 'courses', loadComponent: () => import('./courses').then(m => m.Courses) }",
            "examples": [
              {
                "title": "Angular Router & Lazy Loading — Simple Example",
                "lang": "Angular",
                "code": "{ path: 'courses', loadComponent: () => import('./courses').then(m => m.Courses) }",
                "output": "Downloads the Courses chunk only when the user visits /courses.",
                "lineByLine": [
                  "Line 1 (`{ path: 'courses', loadComponent: () => import('./courses').then(m => m.Courses) }`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Keeps initial app load fast."
                ]
              }
            ],
            "useCases": [
              "Applying Angular Router & Lazy Loading in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Importing every heavy page component eagerly in app.routes.ts. Fix: Add routerLinkActive='active' on nav links."
            ],
            "bestPractices": [
              "Add routerLinkActive='active' on nav links."
            ],
            "recap": "Angular Router & Lazy Loading lets you navigate views cleanly and split bundles per route in Angular. Key rule to remember: Add routerLinkActive='active' on nav links.",
            "practice": "Bind a route link in template.",
            "solution": "<a routerLink=\"/courses\">Courses</a>"
          }
        ],
        "practicalTask": {
          "title": "Angular Router & Lazy Loading Mini-Task",
          "goal": "Practice Angular Router & Lazy Loading in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Angular Router & Lazy Loading behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "{ path: 'courses', loadComponent: () => import('./courses').then(m => m.Courses) }",
          "expected": "Downloads the Courses chunk only when the user visits /courses."
        },
        "quiz": [
          {
            "q": "In Angular (Angular Router & Lazy Loading), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add routerLinkActive='active' on nav links.",
              "Importing every heavy page component eagerly in app.routes.ts.",
              "Skip testing edge cases and assume defaults handle Angular Router & Lazy Loading",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add routerLinkActive='active' on nav links."
          }
        ]
      },
      {
        "title": "12. Route Guards & Interceptors",
        "summary": "Protect authenticated routes and attach auth headers globally.",
        "lessons": [
          {
            "title": "Route Guards & Interceptors",
            "overview": "Protect authenticated routes and attach auth headers globally.",
            "why": "Mastering Route Guards & Interceptors lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Protect authenticated routes and attach auth headers globally.",
              "Study the standard syntax pattern (`export const authGuard: CanActivateFn = () => inject(Auth).isLoggedIn() || createUrlTree(['/login']);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Redirects unauthenticated users to /login before loading protected routes.`).",
              "Avoid common pitfalls (Checking auth only in the UI without backend API verification), then try the Practice Exercise below before moving on."
            ],
            "syntax": "export const authGuard: CanActivateFn = () => inject(Auth).isLoggedIn() || createUrlTree(['/login']);",
            "examples": [
              {
                "title": "Route Guards & Interceptors — Simple Example",
                "lang": "Angular",
                "code": "export const authGuard: CanActivateFn = () => inject(Auth).isLoggedIn() || createUrlTree(['/login']);",
                "output": "Redirects unauthenticated users to /login before loading protected routes.",
                "lineByLine": [
                  "Line 1 (`export const authGuard: CanActivateFn = () => inject(Auth).isLoggedIn() || createUrlTree(['/login']);`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Functional guards/interceptors replace verbose class boilerplate."
                ]
              }
            ],
            "useCases": [
              "Applying Route Guards & Interceptors in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Checking auth only in the UI without backend API verification. Fix: Use HTTP interceptors to handle global 401/error responses cleanly."
            ],
            "bestPractices": [
              "Use HTTP interceptors to handle global 401/error responses cleanly."
            ],
            "recap": "Route Guards & Interceptors lets you protect authenticated routes and attach auth headers globally in Angular. Key rule to remember: Use HTTP interceptors to handle global 401/error responses cleanly.",
            "practice": "Register functional interceptor in app.config.",
            "solution": "provideHttpClient(withInterceptors([authInterceptor]))"
          }
        ],
        "practicalTask": {
          "title": "Route Guards & Interceptors Mini-Task",
          "goal": "Practice Route Guards & Interceptors in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Route Guards & Interceptors behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "export const authGuard: CanActivateFn = () => inject(Auth).isLoggedIn() || createUrlTree(['/login']);",
          "expected": "Redirects unauthenticated users to /login before loading protected routes."
        },
        "quiz": [
          {
            "q": "In Angular (Route Guards & Interceptors), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use HTTP interceptors to handle global 401/error responses cleanly.",
              "Checking auth only in the UI without backend API verification.",
              "Skip testing edge cases and assume defaults handle Route Guards & Interceptors",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use HTTP interceptors to handle global 401/error responses cleanly."
          }
        ]
      },
      {
        "title": "13. Pipes & Custom Formatting",
        "summary": "Format dates, currency, and text cleanly inside templates.",
        "lessons": [
          {
            "title": "Pipes & Custom Formatting",
            "overview": "Format dates, currency, and text cleanly inside templates.",
            "why": "Mastering Pipes & Custom Formatting lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Format dates, currency, and text cleanly inside templates.",
              "Study the standard syntax pattern (`<p>{{ 49.5 | currency:'USD' }} &middot; {{ today | date:'mediumDate' }}</p>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`$49.50 · Dec 17, 2026`).",
              "Avoid common pitfalls (Calling heavy methods directly inside templates instead of pure pipes or computed signals), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<p>{{ 49.5 | currency:'USD' }} &middot; {{ today | date:'mediumDate' }}</p>",
            "examples": [
              {
                "title": "Pipes & Custom Formatting — Simple Example",
                "lang": "Angular",
                "code": "<p>{{ 49.5 | currency:'USD' }} &middot; {{ today | date:'mediumDate' }}</p>",
                "output": "$49.50 · Dec 17, 2026",
                "lineByLine": [
                  "Line 1 (`<p>{{ 49.5 | currency:'USD' }} &middot; {{ today | date:'mediumDate' }}</p>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Built-in pipes transform display values without mutating source data."
                ]
              }
            ],
            "useCases": [
              "Applying Pipes & Custom Formatting in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Calling heavy methods directly inside templates instead of pure pipes or computed signals."
            ],
            "bestPractices": [
              "Keep custom pipes pure: true (default)."
            ],
            "recap": "Pipes & Custom Formatting lets you format dates, currency, and text cleanly inside templates in Angular. Key rule to remember: Keep custom pipes pure: true (default).",
            "practice": "Uppercase a title in an Angular template.",
            "solution": "{{ title | uppercase }}"
          }
        ],
        "practicalTask": {
          "title": "Pipes & Custom Formatting Mini-Task",
          "goal": "Practice Pipes & Custom Formatting in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Pipes & Custom Formatting behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<p>{{ 49.5 | currency:'USD' }} &middot; {{ today | date:'mediumDate' }}</p>",
          "expected": "$49.50 · Dec 17, 2026"
        },
        "quiz": [
          {
            "q": "In Angular (Pipes & Custom Formatting), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep custom pipes pure: true (default).",
              "Calling heavy methods directly inside templates instead of pure pipes or computed signals.",
              "Skip testing edge cases and assume defaults handle Pipes & Custom Formatting",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep custom pipes pure: true (default)."
          }
        ]
      },
      {
        "title": "14. Content Projection (ng-content)",
        "summary": "Build flexible wrapper cards and modals using <ng-content>.",
        "lessons": [
          {
            "title": "Content Projection (ng-content)",
            "overview": "Build flexible wrapper cards and modals using <ng-content>.",
            "why": "Mastering Content Projection (ng-content) lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Build flexible wrapper cards and modals using <ng-content>.",
              "Study the standard syntax pattern (`<div class=\"card\"><ng-content select=\"[card-header]\"></ng-content><ng-content></ng-content></div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Projects custom header and body markup into designated slots.`).",
              "Avoid common pitfalls (Duplicating wrapper HTML across 10 components), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"card\"><ng-content select=\"[card-header]\"></ng-content><ng-content></ng-content></div>",
            "examples": [
              {
                "title": "Content Projection (ng-content) — Simple Example",
                "lang": "Angular",
                "code": "<div class=\"card\"><ng-content select=\"[card-header]\"></ng-content><ng-content></ng-content></div>",
                "output": "Projects custom header and body markup into designated slots.",
                "lineByLine": [
                  "Line 1 (`<div class=\"card\"><ng-content select=\"[card-header]\"></ng-content><ng-content></ng-content></div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Enables reusable modal and card shells."
                ]
              }
            ],
            "useCases": [
              "Applying Content Projection (ng-content) in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Duplicating wrapper HTML across 10 components. Fix: Use multi-slot select attributes cleanly."
            ],
            "bestPractices": [
              "Use multi-slot select attributes cleanly."
            ],
            "recap": "Content Projection (ng-content) lets you build flexible wrapper cards and modals using <ng-content> in Angular. Key rule to remember: Use multi-slot select attributes cleanly.",
            "practice": "Project default content in a wrapper.",
            "solution": "<ng-content></ng-content>"
          }
        ],
        "practicalTask": {
          "title": "Content Projection (ng-content) Mini-Task",
          "goal": "Practice Content Projection (ng-content) in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Content Projection (ng-content) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"card\"><ng-content select=\"[card-header]\"></ng-content><ng-content></ng-content></div>",
          "expected": "Projects custom header and body markup into designated slots."
        },
        "quiz": [
          {
            "q": "In Angular (Content Projection (ng-content)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use multi-slot select attributes cleanly.",
              "Duplicating wrapper HTML across 10 components.",
              "Skip testing edge cases and assume defaults handle Content Projection (ng-content)",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use multi-slot select attributes cleanly."
          }
        ]
      },
      {
        "title": "15. Testing Components & Services",
        "summary": "Write reliable unit tests with TestBed and Jasmine/Vitest.",
        "lessons": [
          {
            "title": "Testing Components & Services",
            "overview": "Write reliable unit tests with TestBed and Jasmine/Vitest.",
            "why": "Mastering Testing Components & Services lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Write reliable unit tests with TestBed and Jasmine/Vitest.",
              "Study the standard syntax pattern (`const fixture = TestBed.createComponent(AppComponent);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Verifies component DOM output automatically.`).",
              "Avoid common pitfalls (Forgetting fixture.detectChanges() before querying DOM), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const fixture = TestBed.createComponent(AppComponent);",
            "examples": [
              {
                "title": "Testing Components & Services — Simple Example",
                "lang": "Angular",
                "code": "const fixture = TestBed.createComponent(AppComponent);\nfixture.detectChanges();\nexpect(fixture.nativeElement.textContent).toContain('Techspace');",
                "output": "Verifies component DOM output automatically.",
                "lineByLine": [
                  "Line 1 (`const fixture = TestBed.createComponent(AppComponent);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`fixture.detectChanges();`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`expect(fixture.nativeElement.textContent).toContain('Techspace');`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Catches broken templates and form validator regressions."
                ]
              }
            ],
            "useCases": [
              "Applying Testing Components & Services in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting fixture.detectChanges() before querying DOM. Fix: Test services directly without TestBed when possible."
            ],
            "bestPractices": [
              "Test services directly without TestBed when possible."
            ],
            "recap": "Testing Components & Services lets you write reliable unit tests with testbed and jasmine/vitest in Angular. Key rule to remember: Test services directly without TestBed when possible.",
            "practice": "Trigger change detection in a test.",
            "solution": "fixture.detectChanges();"
          }
        ],
        "practicalTask": {
          "title": "Testing Components & Services Mini-Task",
          "goal": "Practice Testing Components & Services in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Testing Components & Services behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const fixture = TestBed.createComponent(AppComponent);\nfixture.detectChanges();\nexpect(fixture.nativeElement.textContent).toContain('Techspace');",
          "expected": "Verifies component DOM output automatically."
        },
        "quiz": [
          {
            "q": "In Angular (Testing Components & Services), which practice should you follow to avoid common mistakes?",
            "options": [
              "Test services directly without TestBed when possible.",
              "Forgetting fixture.detectChanges() before querying DOM.",
              "Skip testing edge cases and assume defaults handle Testing Components & Services",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Test services directly without TestBed when possible."
          }
        ]
      },
      {
        "title": "16. Production Builds & Optimization",
        "summary": "Ship fast tree-shaken bundles with ng build and @defer blocks.",
        "lessons": [
          {
            "title": "Production Builds & Optimization",
            "overview": "Ship fast tree-shaken bundles with ng build and @defer blocks.",
            "why": "Mastering Production Builds & Optimization lets you write clean, bug-free Angular applications.",
            "steps": [
              "Start with the core goal: Ship fast tree-shaken bundles with ng build and @defer blocks.",
              "Study the standard syntax pattern (`@defer (on viewport) { <app-heavy-chart /> } @placeholder { <p>Loading chart...</p> }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Defers loading heavy chart code until scrolled into view.`).",
              "Avoid common pitfalls (Shipping development builds without running ng build), then try the Practice Exercise below before moving on."
            ],
            "syntax": "@defer (on viewport) { <app-heavy-chart /> } @placeholder { <p>Loading chart...</p> }",
            "examples": [
              {
                "title": "Production Builds & Optimization — Simple Example",
                "lang": "Angular",
                "code": "@defer (on viewport) { <app-heavy-chart /> } @placeholder { <p>Loading chart...</p> }",
                "output": "Defers loading heavy chart code until scrolled into view.",
                "lineByLine": [
                  "Line 1 (`@defer (on viewport) { <app-heavy-chart /> } @placeholder { <p>Loading chart...</p> }`): Executes a core Angular step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Cuts initial JS payload significantly."
                ]
              }
            ],
            "useCases": [
              "Applying Production Builds & Optimization in day-to-day Angular development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Shipping development builds without running ng build. Fix: Use @defer for heavy charts, editors, and below-the-fold widgets."
            ],
            "bestPractices": [
              "Use @defer for heavy charts, editors, and below-the-fold widgets."
            ],
            "recap": "Production Builds & Optimization lets you ship fast tree-shaken bundles with ng build and @defer blocks in Angular. Key rule to remember: Use @defer for heavy charts, editors, and below-the-fold widgets.",
            "practice": "Run a production Angular build.",
            "solution": "ng build"
          }
        ],
        "practicalTask": {
          "title": "Production Builds & Optimization Mini-Task",
          "goal": "Practice Production Builds & Optimization in Angular using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Production Builds & Optimization behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "@defer (on viewport) { <app-heavy-chart /> } @placeholder { <p>Loading chart...</p> }",
          "expected": "Defers loading heavy chart code until scrolled into view."
        },
        "quiz": [
          {
            "q": "In Angular (Production Builds & Optimization), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use @defer for heavy charts, editors, and below-the-fold widgets.",
              "Shipping development builds without running ng build.",
              "Skip testing edge cases and assume defaults handle Production Builds & Optimization",
              "Copy code blindly without checking Angular output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use @defer for heavy charts, editors, and below-the-fold widgets."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Student Portal with Angular Reactive Forms",
        "difficulty": "Intermediate",
        "description": "Build a multi-view Angular portal with FormBuilder validation and an injectable state service.",
        "skills": [
          "Standalone Components",
          "Signals",
          "ReactiveFormsModule",
          "DI"
        ],
        "requirements": [
          "Validated registration form with Validators.required and email.",
          "Shared CourseService."
        ],
        "setup": "npm i -g @angular/cli && ng new portal",
        "plan": [
          "Generate service and components.",
          "Bind [formGroup] and display inline validation errors."
        ],
        "starterCode": "form = this.fb.group({ name: ['', Validators.required] });",
        "explanation": "Reactive forms keep validation testable in TypeScript rather than buried in HTML.",
        "expectedResult": "Enterprise-grade validated student portal.",
        "extensions": [
          "Add Angular Router guards."
        ]
      }
    ]
  },
  "vue": {
    "id": "vue",
    "title": "Vue.js",
    "category": "Frontend Development",
    "difficulty": "Intermediate",
    "intro": "Vue.js is a progressive, approachable framework featuring Single-File Components, intuitive template directives, and the Composition API.",
    "prerequisites": [
      "HTML, CSS, and JavaScript fundamentals"
    ],
    "outcomes": [
      "Build reactive UIs with <script setup>, ref, and computed",
      "Use v-model, v-for, and v-if cleanly in templates",
      "Compose reusable logic with Vue composables"
    ],
    "modules": [
      {
        "title": "1. Composition API & Directives",
        "summary": "Use <script setup>, ref(), computed(), and v-for.",
        "lessons": [
          {
            "title": "<script setup>, ref() & Directives",
            "overview": "Vue Single-File Components (.vue) keep template, logic (<script setup>), and scoped CSS in one cohesive file.",
            "why": "Vue's gentle learning curve and built-in directives (v-model, v-for) make building interactive forms fast and clear.",
            "steps": [
              "Wrap reactive primitives in ref(initialValue).",
              "Bind inputs with v-model and events with @click.",
              "Render arrays using v-for=\"item in items\" :key=\"item.id\"."
            ],
            "syntax": "<script setup>\nimport { ref } from 'vue';\nconst name = ref('');\n</script>\n<template><input v-model=\"name\"><p>{{ name }}</p></template>",
            "examples": [
              {
                "title": "Live Task Filter in Vue 3",
                "lang": "Vue",
                "code": "<script setup>\nimport { ref, computed } from 'vue';\nconst query = ref('');\nconst topics = ref(['Directives', 'Computed', 'Composables']);\nconst filtered = computed(() =>\n  topics.value.filter(t => t.toLowerCase().includes(query.value.toLowerCase()))\n);\n</script>\n\n<template>\n  <input v-model=\"query\" placeholder=\"Search Vue topics\" />\n  <ul>\n    <li v-for=\"t in filtered\" :key=\"t\">{{ t }}</li>\n  </ul>\n</template>",
                "output": "Typing in the input immediately updates the filtered <ul> list.",
                "lineByLine": [
                  "Line 1 (`<script setup>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`import { ref, computed } from 'vue';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 3 (`const query = ref('');`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 4 (`const topics = ref(['Directives', 'Computed', 'Composables']);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 5 (`const filtered = computed(() =>`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 6 (`topics.value.filter(t => t.toLowerCase().includes(query.value.toLowerCase()))`): Executes a core Vue step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Inside <script setup> you access ref.value, while inside <template> Vue unwraps refs automatically."
                ]
              }
            ],
            "useCases": [
              "Applying <script setup>, ref() & Directives in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting .value when reading/writing a ref() inside <script setup>. Fix: Use computed() for derived lists instead of watchers."
            ],
            "bestPractices": [
              "Use computed() for derived lists instead of watchers."
            ],
            "recap": "Composition API with ref(), computed(), and directives makes Vue templates expressive and concise.",
            "practice": "Create a counter using ref(0) and @click='count++'.",
            "solution": "<script setup>import { ref } from 'vue'; const count = ref(0);</script><template><button @click=\"count++\">{{ count }}</button></template>"
          }
        ],
        "practicalTask": {
          "title": "Composition API & Directives Mini-Task",
          "goal": "Practice Composition API & Directives in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how <script setup>, ref() & Directives behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<script setup>\nimport { ref, computed } from 'vue';\nconst query = ref('');\nconst topics = ref(['Directives', 'Computed', 'Composables']);\nconst filtered = computed(() =>\n  topics.value.filter(t => t.toLowerCase().includes(query.value.toLowerCase()))\n);\n</script>\n\n<template>\n  <input v-model=\"query\" placeholder=\"Search Vue topics\" />\n  <ul>\n    <li v-for=\"t in filtered\" :key=\"t\">{{ t }}</li>\n  </ul>\n</template>",
          "expected": "Typing in the input immediately updates the filtered <ul> list."
        },
        "quiz": [
          {
            "q": "In Vue.js (Composition API & Directives), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use computed() for derived lists instead of watchers.",
              "Forgetting .value when reading/writing a ref() inside <script setup>.",
              "Skip testing edge cases and assume defaults handle Composition API & Directives",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use computed() for derived lists instead of watchers."
          }
        ]
      },
      {
        "title": "2. Single-File Components (.vue)",
        "summary": "Keep template, script setup, and scoped CSS cleanly in one file.",
        "lessons": [
          {
            "title": "Single-File Components (.vue)",
            "overview": "Keep template, script setup, and scoped CSS cleanly in one file.",
            "why": "Mastering Single-File Components (.vue) lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Keep template, script setup, and scoped CSS cleanly in one file.",
              "Study the standard syntax pattern (`<template><p class=\"hi\">Hello Vue!</p></template>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Applies .hi blue style strictly to this component only.`).",
              "Avoid common pitfalls (Putting multiple unrelated components in one giant file), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<template><p class=\"hi\">Hello Vue!</p></template>",
            "examples": [
              {
                "title": "Single-File Components (.vue) — Simple Example",
                "lang": "Vue.js",
                "code": "<template><p class=\"hi\">Hello Vue!</p></template>\n<style scoped>.hi { color: #0284c7; }</style>",
                "output": "Applies .hi blue style strictly to this component only.",
                "lineByLine": [
                  "Line 1 (`<template><p class=\"hi\">Hello Vue!</p></template>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<style scoped>.hi { color: #0284c7; }</style>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Scoped CSS prevents component styles from leaking globally."
                ]
              }
            ],
            "useCases": [
              "Applying Single-File Components (.vue) in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Putting multiple unrelated components in one giant file. Fix: Enable <script setup> in all Vue 3 components."
            ],
            "bestPractices": [
              "Enable <script setup> in all Vue 3 components."
            ],
            "recap": "Single-File Components (.vue) lets you keep template, script setup, and scoped css cleanly in one file in Vue.js. Key rule to remember: Enable <script setup> in all Vue 3 components.",
            "practice": "How do you isolate CSS to one .vue file?",
            "solution": "<style scoped>"
          }
        ],
        "practicalTask": {
          "title": "Single-File Components (.vue) Mini-Task",
          "goal": "Practice Single-File Components (.vue) in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Single-File Components (.vue) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<template><p class=\"hi\">Hello Vue!</p></template>\n<style scoped>.hi { color: #0284c7; }</style>",
          "expected": "Applies .hi blue style strictly to this component only."
        },
        "quiz": [
          {
            "q": "In Vue.js (Single-File Components (.vue)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Enable <script setup> in all Vue 3 components.",
              "Putting multiple unrelated components in one giant file.",
              "Skip testing edge cases and assume defaults handle Single-File Components (.vue)",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Enable <script setup> in all Vue 3 components."
          }
        ]
      },
      {
        "title": "3. Reactive State: ref() vs reactive()",
        "summary": "Track primitives and objects reactively with ref() and reactive().",
        "lessons": [
          {
            "title": "Reactive State: ref() vs reactive()",
            "overview": "Track primitives and objects reactively with ref() and reactive().",
            "why": "Mastering Reactive State: ref() vs reactive() lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Track primitives and objects reactively with ref() and reactive().",
              "Study the standard syntax pattern (`import { ref } from 'vue';`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`count becomes 1 and updates the DOM automatically.`).",
              "Avoid common pitfalls (Destructuring a reactive() object (breaks reactivity unless using toRefs)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "import { ref } from 'vue';",
            "examples": [
              {
                "title": "Reactive State: ref() vs reactive() — Simple Example",
                "lang": "Vue.js",
                "code": "import { ref } from 'vue';\nconst count = ref(0);\ncount.value++;",
                "output": "count becomes 1 and updates the DOM automatically.",
                "lineByLine": [
                  "Line 1 (`import { ref } from 'vue';`): Loads the required module, header, or library namespace needed for this example.",
                  "Line 2 (`const count = ref(0);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`count.value++;`): Executes a core Vue.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: ref() works consistently for primitives, arrays, and objects."
                ]
              }
            ],
            "useCases": [
              "Applying Reactive State: ref() vs reactive() in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Destructuring a reactive() object (breaks reactivity unless using toRefs). Fix: Prefer ref() consistently to avoid reactive destructuring traps."
            ],
            "bestPractices": [
              "Prefer ref() consistently to avoid reactive destructuring traps."
            ],
            "recap": "Reactive State: ref() vs reactive() lets you track primitives and objects reactively with ref() and reactive() in Vue.js. Key rule to remember: Prefer ref() consistently to avoid reactive destructuring traps.",
            "practice": "Create a reactive string ref initialized to 'Vue'.",
            "solution": "const name = ref('Vue');"
          }
        ],
        "practicalTask": {
          "title": "Reactive State: ref() vs reactive() Mini-Task",
          "goal": "Practice Reactive State: ref() vs reactive() in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Reactive State: ref() vs reactive() behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "import { ref } from 'vue';\nconst count = ref(0);\ncount.value++;",
          "expected": "count becomes 1 and updates the DOM automatically."
        },
        "quiz": [
          {
            "q": "In Vue.js (Reactive State: ref() vs reactive()), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer ref() consistently to avoid reactive destructuring traps.",
              "Destructuring a reactive() object (breaks reactivity unless using toRefs).",
              "Skip testing edge cases and assume defaults handle Reactive State: ref() vs reactive()",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer ref() consistently to avoid reactive destructuring traps."
          }
        ]
      },
      {
        "title": "4. Template Directives (v-bind, v-on, v-show)",
        "summary": "Bind attributes with :prop, events with @click, and visibility with v-show.",
        "lessons": [
          {
            "title": "Template Directives (v-bind, v-on, v-show)",
            "overview": "Bind attributes with :prop, events with @click, and visibility with v-show.",
            "why": "Mastering Template Directives (v-bind, v-on, v-show) lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Bind attributes with :prop, events with @click, and visibility with v-show.",
              "Study the standard syntax pattern (`<button :disabled=\"busy\" @click=\"submit\">Send</button>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Binds disabled attribute dynamically and calls submit on click.`).",
              "Avoid common pitfalls (Using v-if on elements toggled 20 times a second (prefer v-show for frequent toggles)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<button :disabled=\"busy\" @click=\"submit\">Send</button>",
            "examples": [
              {
                "title": "Template Directives (v-bind, v-on, v-show) — Simple Example",
                "lang": "Vue.js",
                "code": "<button :disabled=\"busy\" @click=\"submit\">Send</button>",
                "output": "Binds disabled attribute dynamically and calls submit on click.",
                "lineByLine": [
                  "Line 1 (`<button :disabled=\"busy\" @click=\"submit\">Send</button>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: ':' and '@' shorthand keep templates concise."
                ]
              }
            ],
            "useCases": [
              "Applying Template Directives (v-bind, v-on, v-show) in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using v-if on elements toggled 20 times a second (prefer v-show for frequent toggles). Fix: Use v-if for lazy mounting and v-show for frequent toggles."
            ],
            "bestPractices": [
              "Use v-if for lazy mounting and v-show for frequent toggles."
            ],
            "recap": "Template Directives (v-bind, v-on, v-show) lets you bind attributes with :prop, events with @click, and visibility with v-show in Vue.js. Key rule to remember: Use v-if for lazy mounting and v-show for frequent toggles.",
            "practice": "Shorthand for v-on:submit.prevent?",
            "solution": "@submit.prevent"
          }
        ],
        "practicalTask": {
          "title": "Template Directives (v-bind, v-on, v-show) Mini-Task",
          "goal": "Practice Template Directives (v-bind, v-on, v-show) in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Template Directives (v-bind, v-on, v-show) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<button :disabled=\"busy\" @click=\"submit\">Send</button>",
          "expected": "Binds disabled attribute dynamically and calls submit on click."
        },
        "quiz": [
          {
            "q": "In Vue.js (Template Directives (v-bind, v-on, v-show)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use v-if for lazy mounting and v-show for frequent toggles.",
              "Using v-if on elements toggled 20 times a second (prefer v-show for frequent toggles).",
              "Skip testing edge cases and assume defaults handle Template Directives (v-bind, v-on, v-show)",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use v-if for lazy mounting and v-show for frequent toggles."
          }
        ]
      },
      {
        "title": "5. Two-Way Binding with v-model",
        "summary": "Sync form inputs, checkboxes, and modifiers cleanly.",
        "lessons": [
          {
            "title": "Two-Way Binding with v-model",
            "overview": "Sync form inputs, checkboxes, and modifiers cleanly.",
            "why": "Mastering Two-Way Binding with v-model lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Sync form inputs, checkboxes, and modifiers cleanly.",
              "Study the standard syntax pattern (`<input v-model.trim=\"username\" placeholder=\"Username\" />`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Automatically trims whitespace and updates username.value.`).",
              "Avoid common pitfalls (Forgetting .number on numeric inputs (v-model yields strings by default)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<input v-model.trim=\"username\" placeholder=\"Username\" />",
            "examples": [
              {
                "title": "Two-Way Binding with v-model — Simple Example",
                "lang": "Vue.js",
                "code": "<input v-model.trim=\"username\" placeholder=\"Username\" />",
                "output": "Automatically trims whitespace and updates username.value.",
                "lineByLine": [
                  "Line 1 (`<input v-model.trim=\"username\" placeholder=\"Username\" />`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Modifiers like .trim and .number clean input with zero boilerplate."
                ]
              }
            ],
            "useCases": [
              "Applying Two-Way Binding with v-model in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting .number on numeric inputs (v-model yields strings by default). Fix: Use v-model.trim on text inputs."
            ],
            "bestPractices": [
              "Use v-model.trim on text inputs."
            ],
            "recap": "Two-Way Binding with v-model lets you sync form inputs, checkboxes, and modifiers cleanly in Vue.js. Key rule to remember: Use v-model.trim on text inputs.",
            "practice": "Bind checkbox boolean state cleanly.",
            "solution": "<input type=\"checkbox\" v-model=\"agreed\" />"
          }
        ],
        "practicalTask": {
          "title": "Two-Way Binding with v-model Mini-Task",
          "goal": "Practice Two-Way Binding with v-model in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Two-Way Binding with v-model behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<input v-model.trim=\"username\" placeholder=\"Username\" />",
          "expected": "Automatically trims whitespace and updates username.value."
        },
        "quiz": [
          {
            "q": "In Vue.js (Two-Way Binding with v-model), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use v-model.trim on text inputs.",
              "Forgetting .number on numeric inputs (v-model yields strings by default).",
              "Skip testing edge cases and assume defaults handle Two-Way Binding with v-model",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use v-model.trim on text inputs."
          }
        ]
      },
      {
        "title": "6. Computed Properties & Watchers",
        "summary": "Cache derived state with computed() and react to side effects with watch().",
        "lessons": [
          {
            "title": "Computed Properties & Watchers",
            "overview": "Cache derived state with computed() and react to side effects with watch().",
            "why": "Mastering Computed Properties & Watchers lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Cache derived state with computed() and react to side effects with watch().",
              "Study the standard syntax pattern (`const full = computed(() => `${first.value} ${last.value}`);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Recomputes only when first or last changes.`).",
              "Avoid common pitfalls (Mutating external state inside a computed() getter), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const full = computed(() => `${first.value} ${last.value}`);",
            "examples": [
              {
                "title": "Computed Properties & Watchers — Simple Example",
                "lang": "Vue.js",
                "code": "const full = computed(() => `${first.value} ${last.value}`);",
                "output": "Recomputes only when first or last changes.",
                "lineByLine": [
                  "Line 1 (`const full = computed(() => `${first.value} ${last.value}`);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: computed() caches results; watch() handles async fetches/localStorage."
                ]
              }
            ],
            "useCases": [
              "Applying Computed Properties & Watchers in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Mutating external state inside a computed() getter. Fix: Keep computed() pure; use watch() or watchEffect() for side effects."
            ],
            "bestPractices": [
              "Keep computed() pure; use watch() or watchEffect() for side effects."
            ],
            "recap": "Computed Properties & Watchers lets you cache derived state with computed() and react to side effects with watch() in Vue.js. Key rule to remember: Keep computed() pure; use watch() or watchEffect() for side effects.",
            "practice": "Watch count changes cleanly.",
            "solution": "watch(count, (val) => console.log('New:', val));"
          }
        ],
        "practicalTask": {
          "title": "Computed Properties & Watchers Mini-Task",
          "goal": "Practice Computed Properties & Watchers in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Computed Properties & Watchers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const full = computed(() => `${first.value} ${last.value}`);",
          "expected": "Recomputes only when first or last changes."
        },
        "quiz": [
          {
            "q": "In Vue.js (Computed Properties & Watchers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep computed() pure; use watch() or watchEffect() for side effects.",
              "Mutating external state inside a computed() getter.",
              "Skip testing edge cases and assume defaults handle Computed Properties & Watchers",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep computed() pure; use watch() or watchEffect() for side effects."
          }
        ]
      },
      {
        "title": "7. Conditional & List Rendering (v-if, v-for)",
        "summary": "Render dynamic lists with unique :key bindings.",
        "lessons": [
          {
            "title": "Conditional & List Rendering (v-if, v-for)",
            "overview": "Render dynamic lists with unique :key bindings.",
            "why": "Mastering Conditional & List Rendering (v-if, v-for) lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Render dynamic lists with unique :key bindings.",
              "Study the standard syntax pattern (`<li v-for=\"c in courses\" :key=\"c.id\">{{ c.title }}</li>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders each course tracked efficiently by c.id.`).",
              "Avoid common pitfalls (Using v-if and v-for on the exact same element (v-if runs first in Vue 3!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<li v-for=\"c in courses\" :key=\"c.id\">{{ c.title }}</li>",
            "examples": [
              {
                "title": "Conditional & List Rendering (v-if, v-for) — Simple Example",
                "lang": "Vue.js",
                "code": "<li v-for=\"c in courses\" :key=\"c.id\">{{ c.title }}</li>",
                "output": "Renders each course tracked efficiently by c.id.",
                "lineByLine": [
                  "Line 1 (`<li v-for=\"c in courses\" :key=\"c.id\">{{ c.title }}</li>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Prevents DOM state mix-ups when sorting or filtering lists."
                ]
              }
            ],
            "useCases": [
              "Applying Conditional & List Rendering (v-if, v-for) in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using v-if and v-for on the exact same element (v-if runs first in Vue 3!). Fix: Wrap v-for inside <template> when filtering conditionally, or use a computed list."
            ],
            "bestPractices": [
              "Wrap v-for inside <template> when filtering conditionally, or use a computed list."
            ],
            "recap": "Conditional & List Rendering (v-if, v-for) lets you render dynamic lists with unique :key bindings in Vue.js. Key rule to remember: Wrap v-for inside <template> when filtering conditionally, or use a computed list.",
            "practice": "Render an empty state with v-else.",
            "solution": "<p v-if=\"list.length\">Items</p><p v-else>Empty</p>"
          }
        ],
        "practicalTask": {
          "title": "Conditional & List Rendering (v-if, v-for) Mini-Task",
          "goal": "Practice Conditional & List Rendering (v-if, v-for) in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Conditional & List Rendering (v-if, v-for) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<li v-for=\"c in courses\" :key=\"c.id\">{{ c.title }}</li>",
          "expected": "Renders each course tracked efficiently by c.id."
        },
        "quiz": [
          {
            "q": "In Vue.js (Conditional & List Rendering (v-if, v-for)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Wrap v-for inside <template> when filtering conditionally, or use a computed list.",
              "Using v-if and v-for on the exact same element (v-if runs first in Vue 3!).",
              "Skip testing edge cases and assume defaults handle Conditional & List Rendering (v-if, v-for)",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Wrap v-for inside <template> when filtering conditionally, or use a computed list."
          }
        ]
      },
      {
        "title": "8. Props & Custom Events (defineProps / defineEmits)",
        "summary": "Pass typed props down and emit events upward cleanly.",
        "lessons": [
          {
            "title": "Props & Custom Events (defineProps / defineEmits)",
            "overview": "Pass typed props down and emit events upward cleanly.",
            "why": "Mastering Props & Custom Events (defineProps / defineEmits) lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Pass typed props down and emit events upward cleanly.",
              "Study the standard syntax pattern (`const props = defineProps({ title: String });`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Parent receives @select event when child calls emit('select', id).`).",
              "Avoid common pitfalls (Mutating props.title directly inside the child), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const props = defineProps({ title: String });",
            "examples": [
              {
                "title": "Props & Custom Events (defineProps / defineEmits) — Simple Example",
                "lang": "Vue.js",
                "code": "const props = defineProps({ title: String });\nconst emit = defineEmits(['select']);",
                "output": "Parent receives @select event when child calls emit('select', id).",
                "lineByLine": [
                  "Line 1 (`const props = defineProps({ title: String });`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`const emit = defineEmits(['select']);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Key takeaway: Clear one-way data flow makes debugging simple."
                ]
              }
            ],
            "useCases": [
              "Applying Props & Custom Events (defineProps / defineEmits) in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Mutating props.title directly inside the child. Fix: Emit an event to the parent when a child needs data changed."
            ],
            "bestPractices": [
              "Emit an event to the parent when a child needs data changed."
            ],
            "recap": "Props & Custom Events (defineProps / defineEmits) lets you pass typed props down and emit events upward cleanly in Vue.js. Key rule to remember: Emit an event to the parent when a child needs data changed.",
            "practice": "Emit 'save' event with payload.",
            "solution": "emit('save', data);"
          }
        ],
        "practicalTask": {
          "title": "Props & Custom Events (defineProps / defineEmits) Mini-Task",
          "goal": "Practice Props & Custom Events (defineProps / defineEmits) in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Props & Custom Events (defineProps / defineEmits) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const props = defineProps({ title: String });\nconst emit = defineEmits(['select']);",
          "expected": "Parent receives @select event when child calls emit('select', id)."
        },
        "quiz": [
          {
            "q": "In Vue.js (Props & Custom Events (defineProps / defineEmits)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Emit an event to the parent when a child needs data changed.",
              "Mutating props.title directly inside the child.",
              "Skip testing edge cases and assume defaults handle Props & Custom Events (defineProps / defineEmits)",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Emit an event to the parent when a child needs data changed."
          }
        ]
      },
      {
        "title": "9. Slots & Reusable Layout Components",
        "summary": "Compose flexible cards and modals with default and named slots.",
        "lessons": [
          {
            "title": "Slots & Reusable Layout Components",
            "overview": "Compose flexible cards and modals with default and named slots.",
            "why": "Mastering Slots & Reusable Layout Components lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Compose flexible cards and modals with default and named slots.",
              "Study the standard syntax pattern (`<div class=\"card\"><slot name=\"header\" /><slot /></div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Renders parent-provided header and body markup cleanly.`).",
              "Avoid common pitfalls (Over-complicating wrapper components with 15 string props), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"card\"><slot name=\"header\" /><slot /></div>",
            "examples": [
              {
                "title": "Slots & Reusable Layout Components — Simple Example",
                "lang": "Vue.js",
                "code": "<div class=\"card\"><slot name=\"header\" /><slot /></div>",
                "output": "Renders parent-provided header and body markup cleanly.",
                "lineByLine": [
                  "Line 1 (`<div class=\"card\"><slot name=\"header\" /><slot /></div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Eliminates rigid prop explosion on UI wrapper components."
                ]
              }
            ],
            "useCases": [
              "Applying Slots & Reusable Layout Components in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Over-complicating wrapper components with 15 string props. Fix: Use #header shorthand for named slots."
            ],
            "bestPractices": [
              "Use #header shorthand for named slots."
            ],
            "recap": "Slots & Reusable Layout Components lets you compose flexible cards and modals with default and named slots in Vue.js. Key rule to remember: Use #header shorthand for named slots.",
            "practice": "Pass content into a named slot 'footer'.",
            "solution": "<template #footer>Footer text</template>"
          }
        ],
        "practicalTask": {
          "title": "Slots & Reusable Layout Components Mini-Task",
          "goal": "Practice Slots & Reusable Layout Components in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Slots & Reusable Layout Components behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"card\"><slot name=\"header\" /><slot /></div>",
          "expected": "Renders parent-provided header and body markup cleanly."
        },
        "quiz": [
          {
            "q": "In Vue.js (Slots & Reusable Layout Components), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use #header shorthand for named slots.",
              "Over-complicating wrapper components with 15 string props.",
              "Skip testing edge cases and assume defaults handle Slots & Reusable Layout Components",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use #header shorthand for named slots."
          }
        ]
      },
      {
        "title": "10. Lifecycle Hooks (onMounted, onUnmounted)",
        "summary": "Run setup fetches and cleanup timers safely.",
        "lessons": [
          {
            "title": "Lifecycle Hooks (onMounted, onUnmounted)",
            "overview": "Run setup fetches and cleanup timers safely.",
            "why": "Mastering Lifecycle Hooks (onMounted, onUnmounted) lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Run setup fetches and cleanup timers safely.",
              "Study the standard syntax pattern (`onMounted(() => console.log('Mounted!'));`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Logs once DOM mounts and cleans up interval on leave.`).",
              "Avoid common pitfalls (Calling onMounted inside an async callback after await), then try the Practice Exercise below before moving on."
            ],
            "syntax": "onMounted(() => console.log('Mounted!'));",
            "examples": [
              {
                "title": "Lifecycle Hooks (onMounted, onUnmounted) — Simple Example",
                "lang": "Vue.js",
                "code": "onMounted(() => console.log('Mounted!'));\nonUnmounted(() => clearInterval(timer));",
                "output": "Logs once DOM mounts and cleans up interval on leave.",
                "lineByLine": [
                  "Line 1 (`onMounted(() => console.log('Mounted!'));`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Line 2 (`onUnmounted(() => clearInterval(timer));`): Executes a core Vue.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Prevents background timers from leaking memory."
                ]
              }
            ],
            "useCases": [
              "Applying Lifecycle Hooks (onMounted, onUnmounted) in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Calling onMounted inside an async callback after await. Fix: Register all lifecycle hooks synchronously inside <script setup>."
            ],
            "bestPractices": [
              "Register all lifecycle hooks synchronously inside <script setup>."
            ],
            "recap": "Lifecycle Hooks (onMounted, onUnmounted) lets you run setup fetches and cleanup timers safely in Vue.js. Key rule to remember: Register all lifecycle hooks synchronously inside <script setup>.",
            "practice": "Which hook runs right before a component is removed?",
            "solution": "onUnmounted"
          }
        ],
        "practicalTask": {
          "title": "Lifecycle Hooks (onMounted, onUnmounted) Mini-Task",
          "goal": "Practice Lifecycle Hooks (onMounted, onUnmounted) in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Lifecycle Hooks (onMounted, onUnmounted) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "onMounted(() => console.log('Mounted!'));\nonUnmounted(() => clearInterval(timer));",
          "expected": "Logs once DOM mounts and cleans up interval on leave."
        },
        "quiz": [
          {
            "q": "In Vue.js (Lifecycle Hooks (onMounted, onUnmounted)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Register all lifecycle hooks synchronously inside <script setup>.",
              "Calling onMounted inside an async callback after await.",
              "Skip testing edge cases and assume defaults handle Lifecycle Hooks (onMounted, onUnmounted)",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Register all lifecycle hooks synchronously inside <script setup>."
          }
        ]
      },
      {
        "title": "11. Composables (use* Reusable Logic)",
        "summary": "Share reactive state and logic cleanly across components.",
        "lessons": [
          {
            "title": "Composables (use* Reusable Logic)",
            "overview": "Share reactive state and logic cleanly across components.",
            "why": "Mastering Composables (use* Reusable Logic) lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Share reactive state and logic cleanly across components.",
              "Study the standard syntax pattern (`export function useCounter() {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Any component imports useCounter() with isolated state.`).",
              "Avoid common pitfalls (Forgetting to return reactive refs from the composable), then try the Practice Exercise below before moving on."
            ],
            "syntax": "export function useCounter() {",
            "examples": [
              {
                "title": "Composables (use* Reusable Logic) — Simple Example",
                "lang": "Vue.js",
                "code": "export function useCounter() {\n  const n = ref(0);\n  return { n, inc: () => n.value++ };\n}",
                "output": "Any component imports useCounter() with isolated state.",
                "lineByLine": [
                  "Line 1 (`export function useCounter() {`): Executes a core Vue.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const n = ref(0);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return { n, inc: () => n.value++ };`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`}`): Executes a core Vue.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Replaces legacy Vue 2 mixins without naming collisions."
                ]
              }
            ],
            "useCases": [
              "Applying Composables (use* Reusable Logic) in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting to return reactive refs from the composable. Fix: Name composables useFeature.js inside src/composables/."
            ],
            "bestPractices": [
              "Name composables useFeature.js inside src/composables/."
            ],
            "recap": "Composables (use* Reusable Logic) lets you share reactive state and logic cleanly across components in Vue.js. Key rule to remember: Name composables useFeature.js inside src/composables/.",
            "practice": "Create a useOnline() composable signature.",
            "solution": "export function useOnline() { const online = ref(true); return { online }; }"
          }
        ],
        "practicalTask": {
          "title": "Composables (use* Reusable Logic) Mini-Task",
          "goal": "Practice Composables (use* Reusable Logic) in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Composables (use* Reusable Logic) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "export function useCounter() {\n  const n = ref(0);\n  return { n, inc: () => n.value++ };\n}",
          "expected": "Any component imports useCounter() with isolated state."
        },
        "quiz": [
          {
            "q": "In Vue.js (Composables (use* Reusable Logic)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Name composables useFeature.js inside src/composables/.",
              "Forgetting to return reactive refs from the composable.",
              "Skip testing edge cases and assume defaults handle Composables (use* Reusable Logic)",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Name composables useFeature.js inside src/composables/."
          }
        ]
      },
      {
        "title": "12. Vue Router Navigation",
        "summary": "Build multi-page SPAs with RouterLink, RouterView, and route params.",
        "lessons": [
          {
            "title": "Vue Router Navigation",
            "overview": "Build multi-page SPAs with RouterLink, RouterView, and route params.",
            "why": "Mastering Vue Router Navigation lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Build multi-page SPAs with RouterLink, RouterView, and route params.",
              "Study the standard syntax pattern (`<RouterLink to=\"/courses/vue\">Open Vue</RouterLink>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Switches view immediately without reloading the page.`).",
              "Avoid common pitfalls (Reloading with window.location.href instead of router.push()), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<RouterLink to=\"/courses/vue\">Open Vue</RouterLink>",
            "examples": [
              {
                "title": "Vue Router Navigation — Simple Example",
                "lang": "Vue.js",
                "code": "<RouterLink to=\"/courses/vue\">Open Vue</RouterLink>",
                "output": "Switches view immediately without reloading the page.",
                "lineByLine": [
                  "Line 1 (`<RouterLink to=\"/courses/vue\">Open Vue</RouterLink>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Supports lazy-loaded route components cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Vue Router Navigation in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Reloading with window.location.href instead of router.push()."
            ],
            "bestPractices": [
              "Lazy-load routes with () => import('./views/Course.vue')."
            ],
            "recap": "Vue Router Navigation lets you build multi-page spas with routerlink, routerview, and route params in Vue.js. Key rule to remember: Lazy-load routes with () => import('./views/Course.vue').",
            "practice": "Navigate programmatically with useRouter().",
            "solution": "const router = useRouter(); router.push('/projects');"
          }
        ],
        "practicalTask": {
          "title": "Vue Router Navigation Mini-Task",
          "goal": "Practice Vue Router Navigation in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Vue Router Navigation behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<RouterLink to=\"/courses/vue\">Open Vue</RouterLink>",
          "expected": "Switches view immediately without reloading the page."
        },
        "quiz": [
          {
            "q": "In Vue.js (Vue Router Navigation), which practice should you follow to avoid common mistakes?",
            "options": [
              "Lazy-load routes with () => import('./views/Course.vue').",
              "Reloading with window.location.href instead of router.push().",
              "Skip testing edge cases and assume defaults handle Vue Router Navigation",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Lazy-load routes with () => import('./views/Course.vue')."
          }
        ]
      },
      {
        "title": "13. State Management with Pinia",
        "summary": "Manage shared app-wide stores cleanly using Pinia.",
        "lessons": [
          {
            "title": "State Management with Pinia",
            "overview": "Manage shared app-wide stores cleanly using Pinia.",
            "why": "Mastering State Management with Pinia lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Manage shared app-wide stores cleanly using Pinia.",
              "Study the standard syntax pattern (`export const useCart = defineStore('cart', () => {`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shares reactive items store across unrelated pages with DevTools support.`).",
              "Avoid common pitfalls (Putting single-component UI toggles into a global Pinia store), then try the Practice Exercise below before moving on."
            ],
            "syntax": "export const useCart = defineStore('cart', () => {",
            "examples": [
              {
                "title": "State Management with Pinia — Simple Example",
                "lang": "Vue.js",
                "code": "export const useCart = defineStore('cart', () => {\n  const items = ref([]);\n  return { items };\n});",
                "output": "Shares reactive items store across unrelated pages with DevTools support.",
                "lineByLine": [
                  "Line 1 (`export const useCart = defineStore('cart', () => {`): Executes a core Vue.js step combining the syntax pattern shown above with concrete values.",
                  "Line 2 (`const items = ref([]);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 3 (`return { items };`): Sends the computed result back cleanly to the caller.",
                  "Line 4 (`});`): Executes a core Vue.js step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Setup-style Pinia stores feel identical to composables."
                ]
              }
            ],
            "useCases": [
              "Applying State Management with Pinia in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Putting single-component UI toggles into a global Pinia store. Fix: Keep local state local; use Pinia for auth, cart, or shared progress."
            ],
            "bestPractices": [
              "Keep local state local; use Pinia for auth, cart, or shared progress."
            ],
            "recap": "State Management with Pinia lets you manage shared app-wide stores cleanly using pinia in Vue.js. Key rule to remember: Keep local state local; use Pinia for auth, cart, or shared progress.",
            "practice": "Define a getter inside a setup Pinia store.",
            "solution": "const count = computed(() => items.value.length);"
          }
        ],
        "practicalTask": {
          "title": "State Management with Pinia Mini-Task",
          "goal": "Practice State Management with Pinia in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how State Management with Pinia behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "export const useCart = defineStore('cart', () => {\n  const items = ref([]);\n  return { items };\n});",
          "expected": "Shares reactive items store across unrelated pages with DevTools support."
        },
        "quiz": [
          {
            "q": "In Vue.js (State Management with Pinia), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep local state local; use Pinia for auth, cart, or shared progress.",
              "Putting single-component UI toggles into a global Pinia store.",
              "Skip testing edge cases and assume defaults handle State Management with Pinia",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep local state local; use Pinia for auth, cart, or shared progress."
          }
        ]
      },
      {
        "title": "14. Fetching Data & Error/Loading States",
        "summary": "Handle async API calls gracefully with loading and error refs.",
        "lessons": [
          {
            "title": "Fetching Data & Error/Loading States",
            "overview": "Handle async API calls gracefully with loading and error refs.",
            "why": "Mastering Fetching Data & Error/Loading States lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Handle async API calls gracefully with loading and error refs.",
              "Study the standard syntax pattern (`const loading = ref(true);`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Guarantees loading spinner stops even if the request fails.`).",
              "Avoid common pitfalls (Ignoring !res.ok on fetch() responses), then try the Practice Exercise below before moving on."
            ],
            "syntax": "const loading = ref(true);",
            "examples": [
              {
                "title": "Fetching Data & Error/Loading States — Simple Example",
                "lang": "Vue.js",
                "code": "const loading = ref(true);\ntry { data.value = await fetch('/api').then(r => r.json()); } finally { loading.value = false; }",
                "output": "Guarantees loading spinner stops even if the request fails.",
                "lineByLine": [
                  "Line 1 (`const loading = ref(true);`): Declares the binding or reusable function cleanly before executing the logic below.",
                  "Line 2 (`try { data.value = await fetch('/api').then(r => r.json()); } finally { loading.value = false; }`): Controls execution flow by checking a condition, iterating items, or handling errors safely.",
                  "Key takeaway: Clean UX shows skeleton/retry instead of blank screens."
                ]
              }
            ],
            "useCases": [
              "Applying Fetching Data & Error/Loading States in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Ignoring !res.ok on fetch() responses. Fix: Wrap reusable fetch logic in a useFetch composable."
            ],
            "bestPractices": [
              "Wrap reusable fetch logic in a useFetch composable."
            ],
            "recap": "Fetching Data & Error/Loading States lets you handle async api calls gracefully with loading and error refs in Vue.js. Key rule to remember: Wrap reusable fetch logic in a useFetch composable.",
            "practice": "Check HTTP status before parsing JSON.",
            "solution": "if (!res.ok) throw new Error(res.statusText);"
          }
        ],
        "practicalTask": {
          "title": "Fetching Data & Error/Loading States Mini-Task",
          "goal": "Practice Fetching Data & Error/Loading States in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Fetching Data & Error/Loading States behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "const loading = ref(true);\ntry { data.value = await fetch('/api').then(r => r.json()); } finally { loading.value = false; }",
          "expected": "Guarantees loading spinner stops even if the request fails."
        },
        "quiz": [
          {
            "q": "In Vue.js (Fetching Data & Error/Loading States), which practice should you follow to avoid common mistakes?",
            "options": [
              "Wrap reusable fetch logic in a useFetch composable.",
              "Ignoring !res.ok on fetch() responses.",
              "Skip testing edge cases and assume defaults handle Fetching Data & Error/Loading States",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Wrap reusable fetch logic in a useFetch composable."
          }
        ]
      },
      {
        "title": "15. Transitions & Dynamic Classes",
        "summary": "Animate enter/leave elements smoothly with <Transition> and :class.",
        "lessons": [
          {
            "title": "Transitions & Dynamic Classes",
            "overview": "Animate enter/leave elements smoothly with <Transition> and :class.",
            "why": "Mastering Transitions & Dynamic Classes lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Animate enter/leave elements smoothly with <Transition> and :class.",
              "Study the standard syntax pattern (`<div :class=\"{ active: isOpen }\">Panel</div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Toggles .active class reactively whenever isOpen flips.`).",
              "Avoid common pitfalls (Hardcoding string concatenation for conditional classes), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div :class=\"{ active: isOpen }\">Panel</div>",
            "examples": [
              {
                "title": "Transitions & Dynamic Classes — Simple Example",
                "lang": "Vue.js",
                "code": "<div :class=\"{ active: isOpen }\">Panel</div>",
                "output": "Toggles .active class reactively whenever isOpen flips.",
                "lineByLine": [
                  "Line 1 (`<div :class=\"{ active: isOpen }\">Panel</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Object syntax :class makes multi-state styling super clean."
                ]
              }
            ],
            "useCases": [
              "Applying Transitions & Dynamic Classes in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Hardcoding string concatenation for conditional classes. Fix: Pair <Transition name=\"fade\"> with .fade-enter-active CSS."
            ],
            "bestPractices": [
              "Pair <Transition name=\"fade\"> with .fade-enter-active CSS."
            ],
            "recap": "Transitions & Dynamic Classes lets you animate enter/leave elements smoothly with <transition> and :class in Vue.js. Key rule to remember: Pair <Transition name=\"fade\"> with .fade-enter-active CSS.",
            "practice": "Bind conditional 'error' class when hasError is true.",
            "solution": ":class=\"{ error: hasError }\""
          }
        ],
        "practicalTask": {
          "title": "Transitions & Dynamic Classes Mini-Task",
          "goal": "Practice Transitions & Dynamic Classes in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Transitions & Dynamic Classes behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div :class=\"{ active: isOpen }\">Panel</div>",
          "expected": "Toggles .active class reactively whenever isOpen flips."
        },
        "quiz": [
          {
            "q": "In Vue.js (Transitions & Dynamic Classes), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pair <Transition name=\"fade\"> with .fade-enter-active CSS.",
              "Hardcoding string concatenation for conditional classes.",
              "Skip testing edge cases and assume defaults handle Transitions & Dynamic Classes",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pair <Transition name=\"fade\"> with .fade-enter-active CSS."
          }
        ]
      },
      {
        "title": "16. Testing & Production Build (Vite)",
        "summary": "Test components with Vitest and bundle with vite build.",
        "lessons": [
          {
            "title": "Testing & Production Build (Vite)",
            "overview": "Test components with Vitest and bundle with vite build.",
            "why": "Mastering Testing & Production Build (Vite) lets you write clean, bug-free Vue.js applications.",
            "steps": [
              "Start with the core goal: Test components with Vitest and bundle with vite build.",
              "Study the standard syntax pattern (`// npm run build -> outputs optimized dist/ folder`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Produces minified tree-shaken CSS/JS assets.`).",
              "Avoid common pitfalls (Shipping unbuilt src/ files directly), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// npm run build -> outputs optimized dist/ folder",
            "examples": [
              {
                "title": "Testing & Production Build (Vite) — Simple Example",
                "lang": "Vue.js",
                "code": "// npm run build -> outputs optimized dist/ folder\nconsole.log('Ready for static deploy');",
                "output": "Produces minified tree-shaken CSS/JS assets.",
                "lineByLine": [
                  "Line 1 (Comment): npm run build -> outputs optimized dist/ folder",
                  "Line 2 (`console.log('Ready for static deploy');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Test core composables and components with Vitest + Vue Test Utils."
                ]
              }
            ],
            "useCases": [
              "Applying Testing & Production Build (Vite) in day-to-day Vue.js development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Shipping unbuilt src/ files directly. Fix: Verify dist/ locally with npm run preview."
            ],
            "bestPractices": [
              "Verify dist/ locally with npm run preview."
            ],
            "recap": "Testing & Production Build (Vite) lets you test components with vitest and bundle with vite build in Vue.js. Key rule to remember: Verify dist/ locally with npm run preview.",
            "practice": "Command to preview built Vite production bundle?",
            "solution": "npm run preview"
          }
        ],
        "practicalTask": {
          "title": "Testing & Production Build (Vite) Mini-Task",
          "goal": "Practice Testing & Production Build (Vite) in Vue.js using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Testing & Production Build (Vite) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// npm run build -> outputs optimized dist/ folder\nconsole.log('Ready for static deploy');",
          "expected": "Produces minified tree-shaken CSS/JS assets."
        },
        "quiz": [
          {
            "q": "In Vue.js (Testing & Production Build (Vite)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Verify dist/ locally with npm run preview.",
              "Shipping unbuilt src/ files directly.",
              "Skip testing edge cases and assume defaults handle Testing & Production Build (Vite)",
              "Copy code blindly without checking Vue.js output or types"
            ],
            "answer": 0,
            "explain": "Correct! Verify dist/ locally with npm run preview."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Vue 3 Study Planner",
        "difficulty": "Intermediate",
        "description": "Create a Vue 3 planner using Single-File Components, v-model forms, computed progress stats, and LocalStorage watchEffect.",
        "skills": [
          "Vue 3 Composition API",
          "Directives",
          "watchEffect"
        ],
        "requirements": [
          "Add, toggle, and delete study tasks.",
          "Display % completed via computed()."
        ],
        "setup": "npm create vue@latest",
        "plan": [
          "Create TaskList component.",
          "Persist tasks using watchEffect(() => localStorage.setItem(...))."
        ],
        "starterCode": "const pct = computed(() => tasks.value.length ? Math.round(done.value / tasks.value.length * 100) : 0);",
        "explanation": "computed() caches results until underlying reactive dependencies change.",
        "expectedResult": "Smooth reactive study tracker.",
        "extensions": [
          "Add Pinia state store and Vue Router."
        ]
      }
    ]
  },
  "tailwind": {
    "id": "tailwind",
    "title": "Tailwind CSS",
    "category": "Frontend Development",
    "difficulty": "Beginner",
    "intro": "Tailwind CSS is a utility-first CSS framework that lets you design responsive, consistent interfaces directly in markup without leaving HTML.",
    "prerequisites": [
      "Basic HTML and CSS box model knowledge"
    ],
    "outcomes": [
      "Style layouts rapidly using spacing, typography, flex, and grid utilities",
      "Build mobile-first responsive designs with sm:, md:, lg: prefixes",
      "Support dark mode cleanly using dark: variants"
    ],
    "modules": [
      {
        "title": "1. Utility-First Styling & Responsive Prefixes",
        "summary": "Compose spacing, grids, hover, and dark mode utilities.",
        "lessons": [
          {
            "title": "Spacing, Flex/Grid & Responsive Prefixes",
            "overview": "Tailwind provides single-purpose classes like p-6 (padding 1.5rem), rounded-xl, flex, and md:grid-cols-3.",
            "why": "You never invent arbitrary class names or fight dead CSS files—styles stay co-located with components.",
            "steps": [
              "Compose layout with flex, items-center, justify-between, gap-4.",
              "Prefix utilities with md: or lg: for larger breakpoints (mobile-first).",
              "Add hover: and dark: prefixes for states and dark mode."
            ],
            "syntax": "<div class=\"grid grid-cols-1 md:grid-cols-3 gap-6 p-6\">...</div>",
            "examples": [
              {
                "title": "Responsive Course Card in Tailwind",
                "lang": "HTML",
                "code": "<article class=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-500 dark:border-slate-800 dark:bg-slate-900\">\n  <span class=\"inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700\">Beginner</span>\n  <h3 class=\"mt-3 text-lg font-bold text-slate-900 dark:text-white\">Tailwind CSS</h3>\n  <p class=\"mt-2 text-sm text-slate-600 dark:text-slate-300\">Style modern responsive interfaces fast.</p>\n</article>",
                "output": "Renders a polished card with smooth hover lift and automatic dark-mode palette.",
                "lineByLine": [
                  "Line 1 (`<article class=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-500 dark:border-slate-800 dark:bg-slate-900\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<span class=\"inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700\">Beginner</span>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<h3 class=\"mt-3 text-lg font-bold text-slate-900 dark:text-white\">Tailwind CSS</h3>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`<p class=\"mt-2 text-sm text-slate-600 dark:text-slate-300\">Style modern responsive interfaces fast.</p>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 5 (`</article>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Unprefixed classes apply to mobile first; hover: and dark: apply conditionally."
                ]
              }
            ],
            "useCases": [
              "Applying Spacing, Flex/Grid & Responsive Prefixes in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Building dynamic class strings like `bg-${color}-500` which Tailwind's purge scanner cannot detect. Fix: Always write complete class names statically so Tailwind includes them in the final CSS build."
            ],
            "bestPractices": [
              "Always write complete class names statically so Tailwind includes them in the final CSS build."
            ],
            "recap": "Tailwind utilities compose responsive, dark-mode-ready UIs without leaving your markup.",
            "practice": "Write Tailwind classes for a centered button with sky-600 background, white bold text, and rounded-lg corners.",
            "solution": "class=\"rounded-lg bg-sky-600 px-5 py-2.5 font-semibold text-white hover:bg-sky-700\""
          }
        ],
        "practicalTask": {
          "title": "Utility-First Styling & Responsive Prefixes Mini-Task",
          "goal": "Practice Utility-First Styling & Responsive Prefixes in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Spacing, Flex/Grid & Responsive Prefixes behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<article class=\"rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-sky-500 dark:border-slate-800 dark:bg-slate-900\">\n  <span class=\"inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700\">Beginner</span>\n  <h3 class=\"mt-3 text-lg font-bold text-slate-900 dark:text-white\">Tailwind CSS</h3>\n  <p class=\"mt-2 text-sm text-slate-600 dark:text-slate-300\">Style modern responsive interfaces fast.</p>\n</article>",
          "expected": "Renders a polished card with smooth hover lift and automatic dark-mode palette."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Utility-First Styling & Responsive Prefixes), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always write complete class names statically so Tailwind includes them in the final CSS build.",
              "Building dynamic class strings like `bg-${color}-500` which Tailwind's purge scanner cannot detect.",
              "Skip testing edge cases and assume defaults handle Utility-First Styling & Responsive Prefixes",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always write complete class names statically so Tailwind includes them in the final CSS build."
          }
        ]
      },
      {
        "title": "2. Setup, JIT Engine & Mental Model",
        "summary": "Understand how Tailwind scans files and emits only the CSS classes you actually use.",
        "lessons": [
          {
            "title": "Setup, JIT Engine & Mental Model",
            "overview": "Understand how Tailwind scans files and emits only the CSS classes you actually use.",
            "why": "Mastering Setup, JIT Engine & Mental Model lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Understand how Tailwind scans files and emits only the CSS classes you actually use.",
              "Study the standard syntax pattern (`<div class=\"p-6 bg-white rounded-xl shadow\">Ready</div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Generates tiny CSS containing only p-6, bg-white, rounded-xl, shadow.`).",
              "Avoid common pitfalls (Writing dynamic template strings like `text-${color}-500` (purged at build!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"p-6 bg-white rounded-xl shadow\">Ready</div>",
            "examples": [
              {
                "title": "Setup, JIT Engine & Mental Model — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<div class=\"p-6 bg-white rounded-xl shadow\">Ready</div>",
                "output": "Generates tiny CSS containing only p-6, bg-white, rounded-xl, shadow.",
                "lineByLine": [
                  "Line 1 (`<div class=\"p-6 bg-white rounded-xl shadow\">Ready</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Production builds stay ~10KB even on large apps."
                ]
              }
            ],
            "useCases": [
              "Applying Setup, JIT Engine & Mental Model in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Writing dynamic template strings like `text-${color}-500` (purged at build!). Fix: Always map variants to complete static class strings."
            ],
            "bestPractices": [
              "Always map variants to complete static class strings."
            ],
            "recap": "Setup, JIT Engine & Mental Model lets you understand how tailwind scans files and emits only the css classes you actually use in Tailwind CSS. Key rule to remember: Always map variants to complete static class strings.",
            "practice": "Why must class names never be concatenated dynamically?",
            "solution": "Tailwind scans source text statically to detect used classes."
          }
        ],
        "practicalTask": {
          "title": "Setup, JIT Engine & Mental Model Mini-Task",
          "goal": "Practice Setup, JIT Engine & Mental Model in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Setup, JIT Engine & Mental Model behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"p-6 bg-white rounded-xl shadow\">Ready</div>",
          "expected": "Generates tiny CSS containing only p-6, bg-white, rounded-xl, shadow."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Setup, JIT Engine & Mental Model), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always map variants to complete static class strings.",
              "Writing dynamic template strings like `text-${color}-500` (purged at build!).",
              "Skip testing edge cases and assume defaults handle Setup, JIT Engine & Mental Model",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always map variants to complete static class strings."
          }
        ]
      },
      {
        "title": "3. Spacing Scale: Padding, Margin & Gap",
        "summary": "Use consistent rem spacing utilities (p-4, px-6, mt-4, space-y-4).",
        "lessons": [
          {
            "title": "Spacing Scale: Padding, Margin & Gap",
            "overview": "Use consistent rem spacing utilities (p-4, px-6, mt-4, space-y-4).",
            "why": "Mastering Spacing Scale: Padding, Margin & Gap lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Use consistent rem spacing utilities (p-4, px-6, mt-4, space-y-4).",
              "Study the standard syntax pattern (`<div class=\"p-6 space-y-3\"><h2>Title</h2><p>Body</p></div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Adds 1.5rem padding and 0.75rem vertical gap between children.`).",
              "Avoid common pitfalls (Mixing arbitrary p-[13px] everywhere instead of standard scale), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"p-6 space-y-3\"><h2>Title</h2><p>Body</p></div>",
            "examples": [
              {
                "title": "Spacing Scale: Padding, Margin & Gap — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<div class=\"p-6 space-y-3\"><h2>Title</h2><p>Body</p></div>",
                "output": "Adds 1.5rem padding and 0.75rem vertical gap between children.",
                "lineByLine": [
                  "Line 1 (`<div class=\"p-6 space-y-3\"><h2>Title</h2><p>Body</p></div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Uniform numeric scale (4 = 1rem) keeps UI rhythm consistent."
                ]
              }
            ],
            "useCases": [
              "Applying Spacing Scale: Padding, Margin & Gap in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Mixing arbitrary p-[13px] everywhere instead of standard scale."
            ],
            "bestPractices": [
              "Prefer gap-* on flex/grid containers over margin on children."
            ],
            "recap": "Spacing Scale: Padding, Margin & Gap lets you use consistent rem spacing utilities (p-4, px-6, mt-4, space-y-4) in Tailwind CSS. Key rule to remember: Prefer gap-* on flex/grid containers over margin on children.",
            "practice": "Add horizontal padding 1.5rem and vertical 0.75rem.",
            "solution": "class=\"px-6 py-3\""
          }
        ],
        "practicalTask": {
          "title": "Spacing Scale: Padding, Margin & Gap Mini-Task",
          "goal": "Practice Spacing Scale: Padding, Margin & Gap in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Spacing Scale: Padding, Margin & Gap behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"p-6 space-y-3\"><h2>Title</h2><p>Body</p></div>",
          "expected": "Adds 1.5rem padding and 0.75rem vertical gap between children."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Spacing Scale: Padding, Margin & Gap), which practice should you follow to avoid common mistakes?",
            "options": [
              "Prefer gap-* on flex/grid containers over margin on children.",
              "Mixing arbitrary p-[13px] everywhere instead of standard scale.",
              "Skip testing edge cases and assume defaults handle Spacing Scale: Padding, Margin & Gap",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Prefer gap-* on flex/grid containers over margin on children."
          }
        ]
      },
      {
        "title": "4. Typography & Text Utilities",
        "summary": "Style font size, weight, tracking, leading, and truncation cleanly.",
        "lessons": [
          {
            "title": "Typography & Text Utilities",
            "overview": "Style font size, weight, tracking, leading, and truncation cleanly.",
            "why": "Mastering Typography & Text Utilities lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Style font size, weight, tracking, leading, and truncation cleanly.",
              "Study the standard syntax pattern (`<h1 class=\"text-3xl font-extrabold tracking-tight text-slate-900\">Techspace</h1>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Bold, crisp tight-tracked headline.`).",
              "Avoid common pitfalls (Overusing text-xs for readable body copy), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<h1 class=\"text-3xl font-extrabold tracking-tight text-slate-900\">Techspace</h1>",
            "examples": [
              {
                "title": "Typography & Text Utilities — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<h1 class=\"text-3xl font-extrabold tracking-tight text-slate-900\">Techspace</h1>",
                "output": "Bold, crisp tight-tracked headline.",
                "lineByLine": [
                  "Line 1 (`<h1 class=\"text-3xl font-extrabold tracking-tight text-slate-900\">Techspace</h1>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Adjusts font-size and sensible line-height together."
                ]
              }
            ],
            "useCases": [
              "Applying Typography & Text Utilities in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Overusing text-xs for readable body copy. Fix: Use max-w-prose for comfortable 65ch paragraph widths."
            ],
            "bestPractices": [
              "Use max-w-prose for comfortable 65ch paragraph widths."
            ],
            "recap": "Typography & Text Utilities lets you style font size, weight, tracking, leading, and truncation cleanly in Tailwind CSS. Key rule to remember: Use max-w-prose for comfortable 65ch paragraph widths.",
            "practice": "Truncate overflowing single-line text with ellipsis.",
            "solution": "class=\"truncate\""
          }
        ],
        "practicalTask": {
          "title": "Typography & Text Utilities Mini-Task",
          "goal": "Practice Typography & Text Utilities in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Typography & Text Utilities behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<h1 class=\"text-3xl font-extrabold tracking-tight text-slate-900\">Techspace</h1>",
          "expected": "Bold, crisp tight-tracked headline."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Typography & Text Utilities), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use max-w-prose for comfortable 65ch paragraph widths.",
              "Overusing text-xs for readable body copy.",
              "Skip testing edge cases and assume defaults handle Typography & Text Utilities",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use max-w-prose for comfortable 65ch paragraph widths."
          }
        ]
      },
      {
        "title": "5. Colors, Opacity & Gradients",
        "summary": "Apply semantic palette shades (50–950), slash opacity, and bg-gradient-to-r.",
        "lessons": [
          {
            "title": "Colors, Opacity & Gradients",
            "overview": "Apply semantic palette shades (50–950), slash opacity, and bg-gradient-to-r.",
            "why": "Mastering Colors, Opacity & Gradients lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Apply semantic palette shades (50–950), slash opacity, and bg-gradient-to-r.",
              "Study the standard syntax pattern (`<div class=\"bg-gradient-to-r from-sky-500 to-indigo-600 text-white p-4\">Banner</div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Horizontal sky-to-indigo gradient banner with white text.`).",
              "Avoid common pitfalls (Low-contrast text-slate-400 on white backgrounds), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"bg-gradient-to-r from-sky-500 to-indigo-600 text-white p-4\">Banner</div>",
            "examples": [
              {
                "title": "Colors, Opacity & Gradients — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<div class=\"bg-gradient-to-r from-sky-500 to-indigo-600 text-white p-4\">Banner</div>",
                "output": "Horizontal sky-to-indigo gradient banner with white text.",
                "lineByLine": [
                  "Line 1 (`<div class=\"bg-gradient-to-r from-sky-500 to-indigo-600 text-white p-4\">Banner</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: bg-sky-500/15 creates 15% soft tint badges easily."
                ]
              }
            ],
            "useCases": [
              "Applying Colors, Opacity & Gradients in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Low-contrast text-slate-400 on white backgrounds. Fix: Use /opacity modifier (bg-black/50) instead of separate opacity-50 (which fades child text too!)."
            ],
            "bestPractices": [
              "Use /opacity modifier (bg-black/50) instead of separate opacity-50 (which fades child text too!)."
            ],
            "recap": "Colors, Opacity & Gradients lets you apply semantic palette shades (50–950), slash opacity, and bg-gradient-to-r in Tailwind CSS. Key rule to remember: Use /opacity modifier (bg-black/50) instead of separate opacity-50 (which fades child text too!).",
            "practice": "Create a soft 10% sky-blue badge background.",
            "solution": "class=\"bg-sky-500/10 text-sky-600\""
          }
        ],
        "practicalTask": {
          "title": "Colors, Opacity & Gradients Mini-Task",
          "goal": "Practice Colors, Opacity & Gradients in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Colors, Opacity & Gradients behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"bg-gradient-to-r from-sky-500 to-indigo-600 text-white p-4\">Banner</div>",
          "expected": "Horizontal sky-to-indigo gradient banner with white text."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Colors, Opacity & Gradients), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use /opacity modifier (bg-black/50) instead of separate opacity-50 (which fades child text too!).",
              "Low-contrast text-slate-400 on white backgrounds.",
              "Skip testing edge cases and assume defaults handle Colors, Opacity & Gradients",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use /opacity modifier (bg-black/50) instead of separate opacity-50 (which fades child text too!)."
          }
        ]
      },
      {
        "title": "6. Flexbox Alignment & Navbars",
        "summary": "Build navbars, centered hero actions, and toolbars with flex.",
        "lessons": [
          {
            "title": "Flexbox Alignment & Navbars",
            "overview": "Build navbars, centered hero actions, and toolbars with flex.",
            "why": "Mastering Flexbox Alignment & Navbars lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Build navbars, centered hero actions, and toolbars with flex.",
              "Study the standard syntax pattern (`<nav class=\"flex items-center justify-between gap-4 px-6 py-4\">Logo + Links</nav>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Aligns logo and links on opposite sides vertically centered.`).",
              "Avoid common pitfalls (Using flex without gap, forcing manual mr-4 classes), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<nav class=\"flex items-center justify-between gap-4 px-6 py-4\">Logo + Links</nav>",
            "examples": [
              {
                "title": "Flexbox Alignment & Navbars — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<nav class=\"flex items-center justify-between gap-4 px-6 py-4\">Logo + Links</nav>",
                "output": "Aligns logo and links on opposite sides vertically centered.",
                "lineByLine": [
                  "Line 1 (`<nav class=\"flex items-center justify-between gap-4 px-6 py-4\">Logo + Links</nav>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: flex-wrap handles narrow viewports gracefully."
                ]
              }
            ],
            "useCases": [
              "Applying Flexbox Alignment & Navbars in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using flex without gap, forcing manual mr-4 classes. Fix: Combine flex-1 and min-w-0 when text needs truncation inside flex."
            ],
            "bestPractices": [
              "Combine flex-1 and min-w-0 when text needs truncation inside flex."
            ],
            "recap": "Flexbox Alignment & Navbars lets you build navbars, centered hero actions, and toolbars with flex in Tailwind CSS. Key rule to remember: Combine flex-1 and min-w-0 when text needs truncation inside flex.",
            "practice": "Center an item both horizontally and vertically.",
            "solution": "class=\"flex items-center justify-center\""
          }
        ],
        "practicalTask": {
          "title": "Flexbox Alignment & Navbars Mini-Task",
          "goal": "Practice Flexbox Alignment & Navbars in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Flexbox Alignment & Navbars behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<nav class=\"flex items-center justify-between gap-4 px-6 py-4\">Logo + Links</nav>",
          "expected": "Aligns logo and links on opposite sides vertically centered."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Flexbox Alignment & Navbars), which practice should you follow to avoid common mistakes?",
            "options": [
              "Combine flex-1 and min-w-0 when text needs truncation inside flex.",
              "Using flex without gap, forcing manual mr-4 classes.",
              "Skip testing edge cases and assume defaults handle Flexbox Alignment & Navbars",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Combine flex-1 and min-w-0 when text needs truncation inside flex."
          }
        ]
      },
      {
        "title": "7. CSS Grid & Auto-Responsive Cards",
        "summary": "Lay out 1-to-4 column responsive grids cleanly.",
        "lessons": [
          {
            "title": "CSS Grid & Auto-Responsive Cards",
            "overview": "Lay out 1-to-4 column responsive grids cleanly.",
            "why": "Mastering CSS Grid & Auto-Responsive Cards lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Lay out 1-to-4 column responsive grids cleanly.",
              "Study the standard syntax pattern (`<div class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6\">...</div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1 column on phones, 2 on tablets, 4 on desktops.`).",
              "Avoid common pitfalls (Forgetting grid-cols-1 before md:grid-cols-3), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6\">...</div>",
            "examples": [
              {
                "title": "CSS Grid & Auto-Responsive Cards — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<div class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6\">...</div>",
                "output": "1 column on phones, 2 on tablets, 4 on desktops.",
                "lineByLine": [
                  "Line 1 (`<div class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6\">...</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Clean mobile-first grid scaling in one class string."
                ]
              }
            ],
            "useCases": [
              "Applying CSS Grid & Auto-Responsive Cards in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting grid-cols-1 before md:grid-cols-3. Fix: Use col-span-2 for featured wide dashboard cards."
            ],
            "bestPractices": [
              "Use col-span-2 for featured wide dashboard cards."
            ],
            "recap": "CSS Grid & Auto-Responsive Cards lets you lay out 1-to-4 column responsive grids cleanly in Tailwind CSS. Key rule to remember: Use col-span-2 for featured wide dashboard cards.",
            "practice": "Make a card span 2 columns on md screens.",
            "solution": "class=\"md:col-span-2\""
          }
        ],
        "practicalTask": {
          "title": "CSS Grid & Auto-Responsive Cards Mini-Task",
          "goal": "Practice CSS Grid & Auto-Responsive Cards in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how CSS Grid & Auto-Responsive Cards behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6\">...</div>",
          "expected": "1 column on phones, 2 on tablets, 4 on desktops."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (CSS Grid & Auto-Responsive Cards), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use col-span-2 for featured wide dashboard cards.",
              "Forgetting grid-cols-1 before md:grid-cols-3.",
              "Skip testing edge cases and assume defaults handle CSS Grid & Auto-Responsive Cards",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use col-span-2 for featured wide dashboard cards."
          }
        ]
      },
      {
        "title": "8. Borders, Rings & Shadows",
        "summary": "Polish cards and focus states with border, rounded-*, ring-*, and shadow-*.",
        "lessons": [
          {
            "title": "Borders, Rings & Shadows",
            "overview": "Polish cards and focus states with border, rounded-*, ring-*, and shadow-*.",
            "why": "Mastering Borders, Rings & Shadows lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Polish cards and focus states with border, rounded-*, ring-*, and shadow-*.",
              "Study the standard syntax pattern (`<button class=\"rounded-lg border border-slate-200 shadow-sm focus:ring-2 focus:ring-sky-500\">Save</button>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Crisp card button with accessible blue focus ring.`).",
              "Avoid common pitfalls (Using outline-none without focus:ring-*), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<button class=\"rounded-lg border border-slate-200 shadow-sm focus:ring-2 focus:ring-sky-500\">Save</button>",
            "examples": [
              {
                "title": "Borders, Rings & Shadows — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<button class=\"rounded-lg border border-slate-200 shadow-sm focus:ring-2 focus:ring-sky-500\">Save</button>",
                "output": "Crisp card button with accessible blue focus ring.",
                "lineByLine": [
                  "Line 1 (`<button class=\"rounded-lg border border-slate-200 shadow-sm focus:ring-2 focus:ring-sky-500\">Save</button>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: ring-* uses box-shadow so it works cleanly with rounded corners."
                ]
              }
            ],
            "useCases": [
              "Applying Borders, Rings & Shadows in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using outline-none without focus:ring-*. Fix: Use divide-y divide-slate-200 for clean stacked lists."
            ],
            "bestPractices": [
              "Use divide-y divide-slate-200 for clean stacked lists."
            ],
            "recap": "Borders, Rings & Shadows lets you polish cards and focus states with border, rounded-*, ring-*, and shadow-* in Tailwind CSS. Key rule to remember: Use divide-y divide-slate-200 for clean stacked lists.",
            "practice": "Add subtle dividers between vertical list items.",
            "solution": "class=\"divide-y divide-slate-200\""
          }
        ],
        "practicalTask": {
          "title": "Borders, Rings & Shadows Mini-Task",
          "goal": "Practice Borders, Rings & Shadows in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Borders, Rings & Shadows behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<button class=\"rounded-lg border border-slate-200 shadow-sm focus:ring-2 focus:ring-sky-500\">Save</button>",
          "expected": "Crisp card button with accessible blue focus ring."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Borders, Rings & Shadows), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use divide-y divide-slate-200 for clean stacked lists.",
              "Using outline-none without focus:ring-*.",
              "Skip testing edge cases and assume defaults handle Borders, Rings & Shadows",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use divide-y divide-slate-200 for clean stacked lists."
          }
        ]
      },
      {
        "title": "9. Hover, Focus & Group-Hover States",
        "summary": "Animate parent-child interactions cleanly using group and group-hover:.",
        "lessons": [
          {
            "title": "Hover, Focus & Group-Hover States",
            "overview": "Animate parent-child interactions cleanly using group and group-hover:.",
            "why": "Mastering Hover, Focus & Group-Hover States lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Animate parent-child interactions cleanly using group and group-hover:.",
              "Study the standard syntax pattern (`<a class=\"group block p-4\"><h3 class=\"group-hover:text-sky-600\">Course</h3></a>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Hovering anywhere on the card highlights the heading.`).",
              "Avoid common pitfalls (Writing custom CSS rules just to color a child icon on card hover), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<a class=\"group block p-4\"><h3 class=\"group-hover:text-sky-600\">Course</h3></a>",
            "examples": [
              {
                "title": "Hover, Focus & Group-Hover States — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<a class=\"group block p-4\"><h3 class=\"group-hover:text-sky-600\">Course</h3></a>",
                "output": "Hovering anywhere on the card highlights the heading.",
                "lineByLine": [
                  "Line 1 (`<a class=\"group block p-4\"><h3 class=\"group-hover:text-sky-600\">Course</h3></a>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: group-* and peer-* handle complex CSS states without JS."
                ]
              }
            ],
            "useCases": [
              "Applying Hover, Focus & Group-Hover States in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Writing custom CSS rules just to color a child icon on card hover. Fix: Add transition duration-200 for smooth state shifts."
            ],
            "bestPractices": [
              "Add transition duration-200 for smooth state shifts."
            ],
            "recap": "Hover, Focus & Group-Hover States lets you animate parent-child interactions cleanly using group and group-hover: in Tailwind CSS. Key rule to remember: Add transition duration-200 for smooth state shifts.",
            "practice": "Highlight an input sibling hint using peer.",
            "solution": "<input class=\"peer\" /><span class=\"peer-focus:text-sky-600\">Hint</span>"
          }
        ],
        "practicalTask": {
          "title": "Hover, Focus & Group-Hover States Mini-Task",
          "goal": "Practice Hover, Focus & Group-Hover States in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Hover, Focus & Group-Hover States behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<a class=\"group block p-4\"><h3 class=\"group-hover:text-sky-600\">Course</h3></a>",
          "expected": "Hovering anywhere on the card highlights the heading."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Hover, Focus & Group-Hover States), which practice should you follow to avoid common mistakes?",
            "options": [
              "Add transition duration-200 for smooth state shifts.",
              "Writing custom CSS rules just to color a child icon on card hover.",
              "Skip testing edge cases and assume defaults handle Hover, Focus & Group-Hover States",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Add transition duration-200 for smooth state shifts."
          }
        ]
      },
      {
        "title": "10. Mobile-First Responsive Breakpoints",
        "summary": "Target sm (640px), md (768px), lg (1024px), and xl (1280px).",
        "lessons": [
          {
            "title": "Mobile-First Responsive Breakpoints",
            "overview": "Target sm (640px), md (768px), lg (1024px), and xl (1280px).",
            "why": "Mastering Mobile-First Responsive Breakpoints lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Target sm (640px), md (768px), lg (1024px), and xl (1280px).",
              "Study the standard syntax pattern (`<div class=\"flex flex-col md:flex-row gap-4\">...</div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Stacks vertically on mobile, switches side-by-side at 768px+.`).",
              "Avoid common pitfalls (Writing sm:block thinking sm means 'small phones only' (it means >=640px!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"flex flex-col md:flex-row gap-4\">...</div>",
            "examples": [
              {
                "title": "Mobile-First Responsive Breakpoints — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<div class=\"flex flex-col md:flex-row gap-4\">...</div>",
                "output": "Stacks vertically on mobile, switches side-by-side at 768px+.",
                "lineByLine": [
                  "Line 1 (`<div class=\"flex flex-col md:flex-row gap-4\">...</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Mobile-first means unprefixed classes apply to phones by default."
                ]
              }
            ],
            "useCases": [
              "Applying Mobile-First Responsive Breakpoints in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Writing sm:block thinking sm means 'small phones only' (it means >=640px!). Fix: Design mobile layout first, then layer md: and lg:."
            ],
            "bestPractices": [
              "Design mobile layout first, then layer md: and lg:."
            ],
            "recap": "Mobile-First Responsive Breakpoints lets you target sm (640px), md (768px), lg (1024px), and xl (1280px) in Tailwind CSS. Key rule to remember: Design mobile layout first, then layer md: and lg:.",
            "practice": "Hide an element on mobile and show at lg (1024px+).",
            "solution": "class=\"hidden lg:block\""
          }
        ],
        "practicalTask": {
          "title": "Mobile-First Responsive Breakpoints Mini-Task",
          "goal": "Practice Mobile-First Responsive Breakpoints in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Mobile-First Responsive Breakpoints behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"flex flex-col md:flex-row gap-4\">...</div>",
          "expected": "Stacks vertically on mobile, switches side-by-side at 768px+."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Mobile-First Responsive Breakpoints), which practice should you follow to avoid common mistakes?",
            "options": [
              "Design mobile layout first, then layer md: and lg:.",
              "Writing sm:block thinking sm means 'small phones only' (it means >=640px!).",
              "Skip testing edge cases and assume defaults handle Mobile-First Responsive Breakpoints",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Design mobile layout first, then layer md: and lg:."
          }
        ]
      },
      {
        "title": "11. Dark Mode Variants (dark:)",
        "summary": "Support seamless dark themes with dark: utilities.",
        "lessons": [
          {
            "title": "Dark Mode Variants (dark:)",
            "overview": "Support seamless dark themes with dark: utilities.",
            "why": "Mastering Dark Mode Variants (dark:) lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Support seamless dark themes with dark: utilities.",
              "Study the standard syntax pattern (`<div class=\"bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 p-6\">Card</div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Automatically switches surface and text colors in dark mode.`).",
              "Avoid common pitfalls (Changing background to dark without updating text and border colors), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 p-6\">Card</div>",
            "examples": [
              {
                "title": "Dark Mode Variants (dark:) — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<div class=\"bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 p-6\">Card</div>",
                "output": "Automatically switches surface and text colors in dark mode.",
                "lineByLine": [
                  "Line 1 (`<div class=\"bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 p-6\">Card</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Pair border-slate-200 with dark:border-slate-800."
                ]
              }
            ],
            "useCases": [
              "Applying Dark Mode Variants (dark:) in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Changing background to dark without updating text and border colors. Fix: Configure darkMode: 'class' (or @custom-variant dark) for manual toggles."
            ],
            "bestPractices": [
              "Configure darkMode: 'class' (or @custom-variant dark) for manual toggles."
            ],
            "recap": "Dark Mode Variants (dark:) lets you support seamless dark themes with dark: utilities in Tailwind CSS. Key rule to remember: Configure darkMode: 'class' (or @custom-variant dark) for manual toggles.",
            "practice": "Make a badge dark-mode aware.",
            "solution": "class=\"bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300\""
          }
        ],
        "practicalTask": {
          "title": "Dark Mode Variants (dark:) Mini-Task",
          "goal": "Practice Dark Mode Variants (dark:) in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Dark Mode Variants (dark:) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100 p-6\">Card</div>",
          "expected": "Automatically switches surface and text colors in dark mode."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Dark Mode Variants (dark:)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Configure darkMode: 'class' (or @custom-variant dark) for manual toggles.",
              "Changing background to dark without updating text and border colors.",
              "Skip testing edge cases and assume defaults handle Dark Mode Variants (dark:)",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Configure darkMode: 'class' (or @custom-variant dark) for manual toggles."
          }
        ]
      },
      {
        "title": "12. Forms & Input Styling",
        "summary": "Build clean accessible form controls with focus-visible rings.",
        "lessons": [
          {
            "title": "Forms & Input Styling",
            "overview": "Build clean accessible form controls with focus-visible rings.",
            "why": "Mastering Forms & Input Styling lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Build clean accessible form controls with focus-visible rings.",
              "Study the standard syntax pattern (`<input type=\"email\" class=\"w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30\" />`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Consistent accessible text field.`).",
              "Avoid common pitfalls (Leaving browser default tiny inputs unstyled), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<input type=\"email\" class=\"w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30\" />",
            "examples": [
              {
                "title": "Forms & Input Styling — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<input type=\"email\" class=\"w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30\" />",
                "output": "Consistent accessible text field.",
                "lineByLine": [
                  "Line 1 (`<input type=\"email\" class=\"w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30\" />`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Matches button heights cleanly across browsers."
                ]
              }
            ],
            "useCases": [
              "Applying Forms & Input Styling in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Leaving browser default tiny inputs unstyled. Fix: Check @tailwindcss/forms plugin for normalized checkboxes/selects."
            ],
            "bestPractices": [
              "Check @tailwindcss/forms plugin for normalized checkboxes/selects."
            ],
            "recap": "Forms & Input Styling lets you build clean accessible form controls with focus-visible rings in Tailwind CSS. Key rule to remember: Check @tailwindcss/forms plugin for normalized checkboxes/selects.",
            "practice": "Make a submit button full width on mobile and auto on sm+.",
            "solution": "class=\"w-full sm:w-auto\""
          }
        ],
        "practicalTask": {
          "title": "Forms & Input Styling Mini-Task",
          "goal": "Practice Forms & Input Styling in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Forms & Input Styling behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<input type=\"email\" class=\"w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30\" />",
          "expected": "Consistent accessible text field."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Forms & Input Styling), which practice should you follow to avoid common mistakes?",
            "options": [
              "Check @tailwindcss/forms plugin for normalized checkboxes/selects.",
              "Leaving browser default tiny inputs unstyled.",
              "Skip testing edge cases and assume defaults handle Forms & Input Styling",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Check @tailwindcss/forms plugin for normalized checkboxes/selects."
          }
        ]
      },
      {
        "title": "13. Positioning, Sticky Headers & Overlays",
        "summary": "Build sticky navbars and modal backdrops cleanly.",
        "lessons": [
          {
            "title": "Positioning, Sticky Headers & Overlays",
            "overview": "Build sticky navbars and modal backdrops cleanly.",
            "why": "Mastering Positioning, Sticky Headers & Overlays lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Build sticky navbars and modal backdrops cleanly.",
              "Study the standard syntax pattern (`<header class=\"sticky top-0 z-50 bg-white/80 backdrop-blur border-b\">Nav</header>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Frosted sticky navigation bar.`).",
              "Avoid common pitfalls (Forgetting z-index on sticky headers over relative cards), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<header class=\"sticky top-0 z-50 bg-white/80 backdrop-blur border-b\">Nav</header>",
            "examples": [
              {
                "title": "Positioning, Sticky Headers & Overlays — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<header class=\"sticky top-0 z-50 bg-white/80 backdrop-blur border-b\">Nav</header>",
                "output": "Frosted sticky navigation bar.",
                "lineByLine": [
                  "Line 1 (`<header class=\"sticky top-0 z-50 bg-white/80 backdrop-blur border-b\">Nav</header>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: inset-0 covers full viewport for modal backdrops cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Positioning, Sticky Headers & Overlays in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting z-index on sticky headers over relative cards. Fix: Combine fixed inset-0 bg-slate-950/60 backdrop-blur-sm for modals."
            ],
            "bestPractices": [
              "Combine fixed inset-0 bg-slate-950/60 backdrop-blur-sm for modals."
            ],
            "recap": "Positioning, Sticky Headers & Overlays lets you build sticky navbars and modal backdrops cleanly in Tailwind CSS. Key rule to remember: Combine fixed inset-0 bg-slate-950/60 backdrop-blur-sm for modals.",
            "practice": "Center a modal inside fixed inset-0.",
            "solution": "class=\"fixed inset-0 flex items-center justify-center\""
          }
        ],
        "practicalTask": {
          "title": "Positioning, Sticky Headers & Overlays Mini-Task",
          "goal": "Practice Positioning, Sticky Headers & Overlays in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Positioning, Sticky Headers & Overlays behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<header class=\"sticky top-0 z-50 bg-white/80 backdrop-blur border-b\">Nav</header>",
          "expected": "Frosted sticky navigation bar."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Positioning, Sticky Headers & Overlays), which practice should you follow to avoid common mistakes?",
            "options": [
              "Combine fixed inset-0 bg-slate-950/60 backdrop-blur-sm for modals.",
              "Forgetting z-index on sticky headers over relative cards.",
              "Skip testing edge cases and assume defaults handle Positioning, Sticky Headers & Overlays",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Combine fixed inset-0 bg-slate-950/60 backdrop-blur-sm for modals."
          }
        ]
      },
      {
        "title": "14. Container, Max-Width & Aspect Ratios",
        "summary": "Center page content cleanly with max-w-7xl mx-auto and aspect-video.",
        "lessons": [
          {
            "title": "Container, Max-Width & Aspect Ratios",
            "overview": "Center page content cleanly with max-w-7xl mx-auto and aspect-video.",
            "why": "Mastering Container, Max-Width & Aspect Ratios lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Center page content cleanly with max-w-7xl mx-auto and aspect-video.",
              "Study the standard syntax pattern (`<div class=\"mx-auto max-w-6xl px-4 sm:px-6 lg:px-8\">Content</div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Centered responsive page container with comfortable side gutters.`).",
              "Avoid common pitfalls (Letting text span 100% of an ultrawide 2560px monitor), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"mx-auto max-w-6xl px-4 sm:px-6 lg:px-8\">Content</div>",
            "examples": [
              {
                "title": "Container, Max-Width & Aspect Ratios — Simple Example",
                "lang": "Tailwind CSS",
                "code": "<div class=\"mx-auto max-w-6xl px-4 sm:px-6 lg:px-8\">Content</div>",
                "output": "Centered responsive page container with comfortable side gutters.",
                "lineByLine": [
                  "Line 1 (`<div class=\"mx-auto max-w-6xl px-4 sm:px-6 lg:px-8\">Content</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: aspect-video locks 16:9 media boxes before video/images load."
                ]
              }
            ],
            "useCases": [
              "Applying Container, Max-Width & Aspect Ratios in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Letting text span 100% of an ultrawide 2560px monitor. Fix: Always wrap page sections in a centered max-w-* container."
            ],
            "bestPractices": [
              "Always wrap page sections in a centered max-w-* container."
            ],
            "recap": "Container, Max-Width & Aspect Ratios lets you center page content cleanly with max-w-7xl mx-auto and aspect-video in Tailwind CSS. Key rule to remember: Always wrap page sections in a centered max-w-* container.",
            "practice": "Force a thumbnail to stay 16:9.",
            "solution": "class=\"aspect-video object-cover\""
          }
        ],
        "practicalTask": {
          "title": "Container, Max-Width & Aspect Ratios Mini-Task",
          "goal": "Practice Container, Max-Width & Aspect Ratios in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Container, Max-Width & Aspect Ratios behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"mx-auto max-w-6xl px-4 sm:px-6 lg:px-8\">Content</div>",
          "expected": "Centered responsive page container with comfortable side gutters."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Container, Max-Width & Aspect Ratios), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always wrap page sections in a centered max-w-* container.",
              "Letting text span 100% of an ultrawide 2560px monitor.",
              "Skip testing edge cases and assume defaults handle Container, Max-Width & Aspect Ratios",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always wrap page sections in a centered max-w-* container."
          }
        ]
      },
      {
        "title": "15. Customization & Theme Variables",
        "summary": "Extend fonts, brand colors, and custom animations cleanly.",
        "lessons": [
          {
            "title": "Customization & Theme Variables",
            "overview": "Extend fonts, brand colors, and custom animations cleanly.",
            "why": "Mastering Customization & Theme Variables lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Extend fonts, brand colors, and custom animations cleanly.",
              "Study the standard syntax pattern (`// In Tailwind v4 @theme { --color-brand: #0284c7; }`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Enables custom bg-brand and text-brand utilities everywhere.`).",
              "Avoid common pitfalls (Overusing arbitrary hexes bg-[#123456] in 40 files), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// In Tailwind v4 @theme { --color-brand: #0284c7; }",
            "examples": [
              {
                "title": "Customization & Theme Variables — Simple Example",
                "lang": "Tailwind CSS",
                "code": "// In Tailwind v4 @theme { --color-brand: #0284c7; }\n// Usage: class=\"bg-brand text-white\"",
                "output": "Enables custom bg-brand and text-brand utilities everywhere.",
                "lineByLine": [
                  "Line 1 (Comment): In Tailwind v4 @theme { --color-brand: #0284c7; }",
                  "Line 2 (Comment): Usage: class=\"bg-brand text-white\"",
                  "Key takeaway: Keeps brand palette consistent across teams."
                ]
              }
            ],
            "useCases": [
              "Applying Customization & Theme Variables in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Overusing arbitrary hexes bg-[#123456] in 40 files. Fix: Define brand colors once in theme config."
            ],
            "bestPractices": [
              "Define brand colors once in theme config."
            ],
            "recap": "Customization & Theme Variables lets you extend fonts, brand colors, and custom animations cleanly in Tailwind CSS. Key rule to remember: Define brand colors once in theme config.",
            "practice": "Use an arbitrary width only as a one-off.",
            "solution": "class=\"w-[340px]\""
          }
        ],
        "practicalTask": {
          "title": "Customization & Theme Variables Mini-Task",
          "goal": "Practice Customization & Theme Variables in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Customization & Theme Variables behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// In Tailwind v4 @theme { --color-brand: #0284c7; }\n// Usage: class=\"bg-brand text-white\"",
          "expected": "Enables custom bg-brand and text-brand utilities everywhere."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Customization & Theme Variables), which practice should you follow to avoid common mistakes?",
            "options": [
              "Define brand colors once in theme config.",
              "Overusing arbitrary hexes bg-[#123456] in 40 files.",
              "Skip testing edge cases and assume defaults handle Customization & Theme Variables",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Define brand colors once in theme config."
          }
        ]
      },
      {
        "title": "16. Component Extraction & Clean Markup",
        "summary": "Keep templates readable by extracting React/Vue components—not giant @apply files.",
        "lessons": [
          {
            "title": "Component Extraction & Clean Markup",
            "overview": "Keep templates readable by extracting React/Vue components—not giant @apply files.",
            "why": "Mastering Component Extraction & Clean Markup lets you write clean, bug-free Tailwind CSS applications.",
            "steps": [
              "Start with the core goal: Keep templates readable by extracting React/Vue components—not giant @apply files.",
              "Study the standard syntax pattern (`// Extract <Card> component instead of repeating 15 utilities 20 times`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Single source of truth for card styling.`).",
              "Avoid common pitfalls (Overusing @apply to recreate traditional CSS stylesheets), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// Extract <Card> component instead of repeating 15 utilities 20 times",
            "examples": [
              {
                "title": "Component Extraction & Clean Markup — Simple Example",
                "lang": "Tailwind CSS",
                "code": "// Extract <Card> component instead of repeating 15 utilities 20 times\nconsole.log('Clean reusable component markup');",
                "output": "Single source of truth for card styling.",
                "lineByLine": [
                  "Line 1 (Comment): Extract <Card> component instead of repeating 15 utilities 20 times",
                  "Line 2 (`console.log('Clean reusable component markup');`): Prints/logs the evaluated result directly to output so you can verify behavior immediately.",
                  "Key takeaway: Extracting UI components keeps JSX/HTML concise without fighting CSS specificity."
                ]
              }
            ],
            "useCases": [
              "Applying Component Extraction & Clean Markup in day-to-day Tailwind CSS development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Overusing @apply to recreate traditional CSS stylesheets. Fix: Use prettier-plugin-tailwindcss to sort utility classes automatically."
            ],
            "bestPractices": [
              "Use prettier-plugin-tailwindcss to sort utility classes automatically."
            ],
            "recap": "Component Extraction & Clean Markup lets you keep templates readable by extracting react/vue components—not giant @apply files in Tailwind CSS. Key rule to remember: Use prettier-plugin-tailwindcss to sort utility classes automatically.",
            "practice": "What is the recommended way to reuse a 10-class Tailwind button?",
            "solution": "Extract a reusable HTML/React/Vue <Button> component."
          }
        ],
        "practicalTask": {
          "title": "Component Extraction & Clean Markup Mini-Task",
          "goal": "Practice Component Extraction & Clean Markup in Tailwind CSS using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Component Extraction & Clean Markup behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// Extract <Card> component instead of repeating 15 utilities 20 times\nconsole.log('Clean reusable component markup');",
          "expected": "Single source of truth for card styling."
        },
        "quiz": [
          {
            "q": "In Tailwind CSS (Component Extraction & Clean Markup), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use prettier-plugin-tailwindcss to sort utility classes automatically.",
              "Overusing @apply to recreate traditional CSS stylesheets.",
              "Skip testing edge cases and assume defaults handle Component Extraction & Clean Markup",
              "Copy code blindly without checking Tailwind CSS output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use prettier-plugin-tailwindcss to sort utility classes automatically."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "SaaS Landing Page with Tailwind",
        "difficulty": "Beginner",
        "description": "Design a responsive SaaS homepage with navbar, feature grid, pricing tiers, and dark-mode variants.",
        "skills": [
          "Utility Classes",
          "Responsive Breakpoints",
          "Dark Mode"
        ],
        "requirements": [
          "Mobile-first 1 -> 3 column feature grid.",
          "Consistent spacing scale."
        ],
        "setup": "Include Tailwind Play CDN or Vite + Tailwind v4.",
        "plan": [
          "Build sticky header.",
          "Create hero + 3-column pricing grid.",
          "Add dark: utilities across cards."
        ],
        "starterCode": "<section class=\"mx-auto max-w-6xl px-4 py-16 grid gap-6 md:grid-cols-3\"></section>",
        "explanation": "Consistent numeric spacing scales (p-4, p-6, gap-6) keep visual rhythm uniform.",
        "expectedResult": "Production-quality landing page built rapidly.",
        "extensions": [
          "Extract reusable React/Vue card components."
        ]
      }
    ]
  },
  "bootstrap": {
    "id": "bootstrap",
    "title": "Bootstrap",
    "category": "Frontend Development",
    "difficulty": "Beginner",
    "intro": "Bootstrap provides a battle-tested 12-column responsive grid and pre-styled accessible UI components (navbars, modals, cards, alerts).",
    "prerequisites": [
      "Basic HTML and CSS"
    ],
    "outcomes": [
      "Lay out responsive pages with container, row, and col-* classes",
      "Use built-in Bootstrap components (Navbar, Card, Modal, Forms)",
      "Customize spacing and colors using utility classes"
    ],
    "modules": [
      {
        "title": "1. 12-Column Grid & Components",
        "summary": "Use container, row, col-*, and card components.",
        "lessons": [
          {
            "title": "Container, Row, Columns & Cards",
            "overview": "Bootstrap divides every row into 12 virtual columns so col-md-4 creates three equal columns on medium+ viewports.",
            "why": "Teams use Bootstrap to ship consistent internal dashboards and college/hackathon portals quickly.",
            "steps": [
              "Wrap grids in .container > .row.",
              "Assign column widths like col-12 col-md-6 col-lg-4.",
              "Combine with g-4 for consistent grid gutters."
            ],
            "syntax": "<div class=\"container\"><div class=\"row g-4\"><div class=\"col-md-4\">Card</div></div></div>",
            "examples": [
              {
                "title": "Responsive 3-Card Row",
                "lang": "HTML",
                "code": "<div class=\"container py-4\">\n  <div class=\"row g-3\">\n    <div class=\"col-12 col-md-4\">\n      <div class=\"card p-3 h-100\">\n        <h5 class=\"card-title\">Course 1</h5>\n        <p class=\"card-text\">Learn Bootstrap Grid.</p>\n      </div>\n    </div>\n  </div>\n</div>",
                "output": "Displays 1 column on phones and 3 equal-height cards per row on tablets/desktops.",
                "lineByLine": [
                  "Line 1 (`<div class=\"container py-4\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<div class=\"row g-3\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<div class=\"col-12 col-md-4\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`<div class=\"card p-3 h-100\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 5 (`<h5 class=\"card-title\">Course 1</h5>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 6 (`<p class=\"card-text\">Learn Bootstrap Grid.</p>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: h-100 stretches cards in the same row to equal height."
                ]
              }
            ],
            "useCases": [
              "Applying Container, Row, Columns & Cards in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Placing .col-* directly inside .container without a .row wrapper. Fix: Include Bootstrap's bundle JS only when using interactive dropdowns/modals."
            ],
            "bestPractices": [
              "Include Bootstrap's bundle JS only when using interactive dropdowns/modals."
            ],
            "recap": "Bootstrap's container -> row -> col-12/col-md-* hierarchy handles responsive grids cleanly.",
            "practice": "Create a 2-column desktop / 1-column mobile layout using Bootstrap grid classes.",
            "solution": "<div class=\"row g-3\"><div class=\"col-12 col-md-6\">Left</div><div class=\"col-12 col-md-6\">Right</div></div>"
          }
        ],
        "practicalTask": {
          "title": "12-Column Grid & Components Mini-Task",
          "goal": "Practice 12-Column Grid & Components in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Container, Row, Columns & Cards behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"container py-4\">\n  <div class=\"row g-3\">\n    <div class=\"col-12 col-md-4\">\n      <div class=\"card p-3 h-100\">\n        <h5 class=\"card-title\">Course 1</h5>\n        <p class=\"card-text\">Learn Bootstrap Grid.</p>\n      </div>\n    </div>\n  </div>\n</div>",
          "expected": "Displays 1 column on phones and 3 equal-height cards per row on tablets/desktops."
        },
        "quiz": [
          {
            "q": "In Bootstrap (12-Column Grid & Components), which practice should you follow to avoid common mistakes?",
            "options": [
              "Include Bootstrap's bundle JS only when using interactive dropdowns/modals.",
              "Placing .col-* directly inside .container without a .row wrapper.",
              "Skip testing edge cases and assume defaults handle 12-Column Grid & Components",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Include Bootstrap's bundle JS only when using interactive dropdowns/modals."
          }
        ]
      },
      {
        "title": "2. Setup & Reboot Defaults",
        "summary": "Include Bootstrap 5 CSS/JS via CDN or npm and understand Reboot CSS.",
        "lessons": [
          {
            "title": "Setup & Reboot Defaults",
            "overview": "Include Bootstrap 5 CSS/JS via CDN or npm and understand Reboot CSS.",
            "why": "Mastering Setup & Reboot Defaults lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Include Bootstrap 5 CSS/JS via CDN or npm and understand Reboot CSS.",
              "Study the standard syntax pattern (`<link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Applies border-box sizing and clean typography defaults automatically.`).",
              "Avoid common pitfalls (Loading Bootstrap 4 docs examples on Bootstrap 5 (attributes changed to data-bs-*!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\">",
            "examples": [
              {
                "title": "Setup & Reboot Defaults — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\">",
                "output": "Applies border-box sizing and clean typography defaults automatically.",
                "lineByLine": [
                  "Line 1 (`<link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Zero setup time to prototype clean UIs."
                ]
              }
            ],
            "useCases": [
              "Applying Setup & Reboot Defaults in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Loading Bootstrap 4 docs examples on Bootstrap 5 (attributes changed to data-bs-*!). Fix: In Bootstrap 5, always use data-bs-toggle / data-bs-target."
            ],
            "bestPractices": [
              "In Bootstrap 5, always use data-bs-toggle / data-bs-target."
            ],
            "recap": "Setup & Reboot Defaults lets you include bootstrap 5 css/js via cdn or npm and understand reboot css in Bootstrap. Key rule to remember: In Bootstrap 5, always use data-bs-toggle / data-bs-target.",
            "practice": "Which prefix do Bootstrap 5 JS attributes use?",
            "solution": "data-bs-*"
          }
        ],
        "practicalTask": {
          "title": "Setup & Reboot Defaults Mini-Task",
          "goal": "Practice Setup & Reboot Defaults in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Setup & Reboot Defaults behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\">",
          "expected": "Applies border-box sizing and clean typography defaults automatically."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Setup & Reboot Defaults), which practice should you follow to avoid common mistakes?",
            "options": [
              "In Bootstrap 5, always use data-bs-toggle / data-bs-target.",
              "Loading Bootstrap 4 docs examples on Bootstrap 5 (attributes changed to data-bs-*!).",
              "Skip testing edge cases and assume defaults handle Setup & Reboot Defaults",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! In Bootstrap 5, always use data-bs-toggle / data-bs-target."
          }
        ]
      },
      {
        "title": "3. Containers & Breakpoints",
        "summary": "Wrap layouts in .container, .container-md, or .container-fluid.",
        "lessons": [
          {
            "title": "Containers & Breakpoints",
            "overview": "Wrap layouts in .container, .container-md, or .container-fluid.",
            "why": "Mastering Containers & Breakpoints lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Wrap layouts in .container, .container-md, or .container-fluid.",
              "Study the standard syntax pattern (`<div class=\"container-lg py-4\">Centered content</div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Full width below lg, centered max-width container at 992px+.`).",
              "Avoid common pitfalls (Nesting .container inside another .container), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"container-lg py-4\">Centered content</div>",
            "examples": [
              {
                "title": "Containers & Breakpoints — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<div class=\"container-lg py-4\">Centered content</div>",
                "output": "Full width below lg, centered max-width container at 992px+.",
                "lineByLine": [
                  "Line 1 (`<div class=\"container-lg py-4\">Centered content</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Matches standard desktop reading widths."
                ]
              }
            ],
            "useCases": [
              "Applying Containers & Breakpoints in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Nesting .container inside another .container. Fix: Use .container-fluid for full-bleed dashboards."
            ],
            "bestPractices": [
              "Use .container-fluid for full-bleed dashboards."
            ],
            "recap": "Containers & Breakpoints lets you wrap layouts in .container, .container-md, or .container-fluid in Bootstrap. Key rule to remember: Use .container-fluid for full-bleed dashboards.",
            "practice": "Make a full-width edge-to-edge container.",
            "solution": "<div class=\"container-fluid\">...</div>"
          }
        ],
        "practicalTask": {
          "title": "Containers & Breakpoints Mini-Task",
          "goal": "Practice Containers & Breakpoints in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Containers & Breakpoints behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"container-lg py-4\">Centered content</div>",
          "expected": "Full width below lg, centered max-width container at 992px+."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Containers & Breakpoints), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use .container-fluid for full-bleed dashboards.",
              "Nesting .container inside another .container.",
              "Skip testing edge cases and assume defaults handle Containers & Breakpoints",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use .container-fluid for full-bleed dashboards."
          }
        ]
      },
      {
        "title": "4. Responsive Rows, Columns & Gutters",
        "summary": "Build multi-device grids with row-cols-* and g-4 gutters.",
        "lessons": [
          {
            "title": "Responsive Rows, Columns & Gutters",
            "overview": "Build multi-device grids with row-cols-* and g-4 gutters.",
            "why": "Mastering Responsive Rows, Columns & Gutters lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Build multi-device grids with row-cols-* and g-4 gutters.",
              "Study the standard syntax pattern (`<div class=\"row row-cols-1 row-cols-md-3 g-4\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`1 card per row on mobile, 3 equal cards per row on tablets/desktops.`).",
              "Avoid common pitfalls (Putting margins directly on .col elements instead of g-* gutters), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"row row-cols-1 row-cols-md-3 g-4\">",
            "examples": [
              {
                "title": "Responsive Rows, Columns & Gutters — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<div class=\"row row-cols-1 row-cols-md-3 g-4\">\n  <div class=\"col\">Card 1</div>\n  <div class=\"col\">Card 2</div>\n</div>",
                "output": "1 card per row on mobile, 3 equal cards per row on tablets/desktops.",
                "lineByLine": [
                  "Line 1 (`<div class=\"row row-cols-1 row-cols-md-3 g-4\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<div class=\"col\">Card 1</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<div class=\"col\">Card 2</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: row-cols-* avoids repeating col-12 col-md-4 on every child."
                ]
              }
            ],
            "useCases": [
              "Applying Responsive Rows, Columns & Gutters in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Putting margins directly on .col elements instead of g-* gutters."
            ],
            "bestPractices": [
              "Use gy-4 and gx-3 when vertical and horizontal spacing differ."
            ],
            "recap": "Responsive Rows, Columns & Gutters lets you build multi-device grids with row-cols-* and g-4 gutters in Bootstrap. Key rule to remember: Use gy-4 and gx-3 when vertical and horizontal spacing differ.",
            "practice": "Set 4 cards per row on lg screens with gap 3.",
            "solution": "<div class=\"row row-cols-1 row-cols-lg-4 g-3\">"
          }
        ],
        "practicalTask": {
          "title": "Responsive Rows, Columns & Gutters Mini-Task",
          "goal": "Practice Responsive Rows, Columns & Gutters in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Responsive Rows, Columns & Gutters behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"row row-cols-1 row-cols-md-3 g-4\">\n  <div class=\"col\">Card 1</div>\n  <div class=\"col\">Card 2</div>\n</div>",
          "expected": "1 card per row on mobile, 3 equal cards per row on tablets/desktops."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Responsive Rows, Columns & Gutters), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use gy-4 and gx-3 when vertical and horizontal spacing differ.",
              "Putting margins directly on .col elements instead of g-* gutters.",
              "Skip testing edge cases and assume defaults handle Responsive Rows, Columns & Gutters",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use gy-4 and gx-3 when vertical and horizontal spacing differ."
          }
        ]
      },
      {
        "title": "5. Flex & Alignment Utilities",
        "summary": "Align items using d-flex, justify-content-between, align-items-center.",
        "lessons": [
          {
            "title": "Flex & Alignment Utilities",
            "overview": "Align items using d-flex, justify-content-between, align-items-center.",
            "why": "Mastering Flex & Alignment Utilities lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Align items using d-flex, justify-content-between, align-items-center.",
              "Study the standard syntax pattern (`<div class=\"d-flex justify-content-between align-items-center gap-2\"><span>Title</span><button class=\"btn btn-primary\">Go</button></div>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Pushes title left and button right, vertically centered.`).",
              "Avoid common pitfalls (Forgetting Bootstrap 5 renamed ml/mr to ms/me (start/end for RTL support)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"d-flex justify-content-between align-items-center gap-2\"><span>Title</span><button class=\"btn btn-primary\">Go</button></div>",
            "examples": [
              {
                "title": "Flex & Alignment Utilities — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<div class=\"d-flex justify-content-between align-items-center gap-2\"><span>Title</span><button class=\"btn btn-primary\">Go</button></div>",
                "output": "Pushes title left and button right, vertically centered.",
                "lineByLine": [
                  "Line 1 (`<div class=\"d-flex justify-content-between align-items-center gap-2\"><span>Title</span><button class=\"btn btn-primary\">Go</button></div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Saves writing custom CSS flex rules."
                ]
              }
            ],
            "useCases": [
              "Applying Flex & Alignment Utilities in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting Bootstrap 5 renamed ml/mr to ms/me (start/end for RTL support). Fix: Use ms-auto / me-auto instead of ml-auto / mr-auto."
            ],
            "bestPractices": [
              "Use ms-auto / me-auto instead of ml-auto / mr-auto."
            ],
            "recap": "Flex & Alignment Utilities lets you align items using d-flex, justify-content-between, align-items-center in Bootstrap. Key rule to remember: Use ms-auto / me-auto instead of ml-auto / mr-auto.",
            "practice": "Center items horizontally with Bootstrap Flex.",
            "solution": "class=\"d-flex justify-content-center\""
          }
        ],
        "practicalTask": {
          "title": "Flex & Alignment Utilities Mini-Task",
          "goal": "Practice Flex & Alignment Utilities in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Flex & Alignment Utilities behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"d-flex justify-content-between align-items-center gap-2\"><span>Title</span><button class=\"btn btn-primary\">Go</button></div>",
          "expected": "Pushes title left and button right, vertically centered."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Flex & Alignment Utilities), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use ms-auto / me-auto instead of ml-auto / mr-auto.",
              "Forgetting Bootstrap 5 renamed ml/mr to ms/me (start/end for RTL support).",
              "Skip testing edge cases and assume defaults handle Flex & Alignment Utilities",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use ms-auto / me-auto instead of ml-auto / mr-auto."
          }
        ]
      },
      {
        "title": "6. Spacing & Display Utilities",
        "summary": "Adjust margin/padding (m-*, p-*, mt-3, py-5) and responsive visibility.",
        "lessons": [
          {
            "title": "Spacing & Display Utilities",
            "overview": "Adjust margin/padding (m-*, p-*, mt-3, py-5) and responsive visibility.",
            "why": "Mastering Spacing & Display Utilities lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Adjust margin/padding (m-*, p-*, mt-3, py-5) and responsive visibility.",
              "Study the standard syntax pattern (`<section class=\"py-5 px-3 mb-4 bg-body-tertiary rounded-3\">Section</section>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Clean padded rounded section adapting to theme.`).",
              "Avoid common pitfalls (Using p-10 (Bootstrap scale runs 0 to 5 + auto)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<section class=\"py-5 px-3 mb-4 bg-body-tertiary rounded-3\">Section</section>",
            "examples": [
              {
                "title": "Spacing & Display Utilities — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<section class=\"py-5 px-3 mb-4 bg-body-tertiary rounded-3\">Section</section>",
                "output": "Clean padded rounded section adapting to theme.",
                "lineByLine": [
                  "Line 1 (`<section class=\"py-5 px-3 mb-4 bg-body-tertiary rounded-3\">Section</section>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Scale 0–5 keeps spacing uniform."
                ]
              }
            ],
            "useCases": [
              "Applying Spacing & Display Utilities in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using p-10 (Bootstrap scale runs 0 to 5 + auto). Fix: Use d-none d-md-block to show elements only on tablets+."
            ],
            "bestPractices": [
              "Use d-none d-md-block to show elements only on tablets+."
            ],
            "recap": "Spacing & Display Utilities lets you adjust margin/padding (m-*, p-*, mt-3, py-5) and responsive visibility in Bootstrap. Key rule to remember: Use d-none d-md-block to show elements only on tablets+.",
            "practice": "Add top margin level 4 and bottom padding level 3.",
            "solution": "class=\"mt-4 pb-3\""
          }
        ],
        "practicalTask": {
          "title": "Spacing & Display Utilities Mini-Task",
          "goal": "Practice Spacing & Display Utilities in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Spacing & Display Utilities behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<section class=\"py-5 px-3 mb-4 bg-body-tertiary rounded-3\">Section</section>",
          "expected": "Clean padded rounded section adapting to theme."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Spacing & Display Utilities), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use d-none d-md-block to show elements only on tablets+.",
              "Using p-10 (Bootstrap scale runs 0 to 5 + auto).",
              "Skip testing edge cases and assume defaults handle Spacing & Display Utilities",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use d-none d-md-block to show elements only on tablets+."
          }
        ]
      },
      {
        "title": "7. Typography, Colors & Badges",
        "summary": "Style headings, muted text, and pill badges consistently.",
        "lessons": [
          {
            "title": "Typography, Colors & Badges",
            "overview": "Style headings, muted text, and pill badges consistently.",
            "why": "Mastering Typography, Colors & Badges lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Style headings, muted text, and pill badges consistently.",
              "Study the standard syntax pattern (`<span class=\"badge rounded-pill text-bg-primary\">New</span>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Accessible rounded blue pill badge with high-contrast text.`).",
              "Avoid common pitfalls (Combining bg-warning with white text manually), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<span class=\"badge rounded-pill text-bg-primary\">New</span>",
            "examples": [
              {
                "title": "Typography, Colors & Badges — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<span class=\"badge rounded-pill text-bg-primary\">New</span>",
                "output": "Accessible rounded blue pill badge with high-contrast text.",
                "lineByLine": [
                  "Line 1 (`<span class=\"badge rounded-pill text-bg-primary\">New</span>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: text-bg-* automatically picks dark or light text for contrast!"
                ]
              }
            ],
            "useCases": [
              "Applying Typography, Colors & Badges in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Combining bg-warning with white text manually. Fix: Use text-bg-success, text-bg-warning, text-bg-danger for automatic contrast."
            ],
            "bestPractices": [
              "Use text-bg-success, text-bg-warning, text-bg-danger for automatic contrast."
            ],
            "recap": "Typography, Colors & Badges lets you style headings, muted text, and pill badges consistently in Bootstrap. Key rule to remember: Use text-bg-success, text-bg-warning, text-bg-danger for automatic contrast.",
            "practice": "Create a muted secondary paragraph.",
            "solution": "<p class=\"text-body-secondary\">Details</p>"
          }
        ],
        "practicalTask": {
          "title": "Typography, Colors & Badges Mini-Task",
          "goal": "Practice Typography, Colors & Badges in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Typography, Colors & Badges behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<span class=\"badge rounded-pill text-bg-primary\">New</span>",
          "expected": "Accessible rounded blue pill badge with high-contrast text."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Typography, Colors & Badges), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use text-bg-success, text-bg-warning, text-bg-danger for automatic contrast.",
              "Combining bg-warning with white text manually.",
              "Skip testing edge cases and assume defaults handle Typography, Colors & Badges",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use text-bg-success, text-bg-warning, text-bg-danger for automatic contrast."
          }
        ]
      },
      {
        "title": "8. Buttons & Button Groups",
        "summary": "Use .btn variants, outline buttons, sizes, and .btn-group.",
        "lessons": [
          {
            "title": "Buttons & Button Groups",
            "overview": "Use .btn variants, outline buttons, sizes, and .btn-group.",
            "why": "Mastering Buttons & Button Groups lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Use .btn variants, outline buttons, sizes, and .btn-group.",
              "Study the standard syntax pattern (`<button type=\"button\" class=\"btn btn-outline-primary btn-sm\">Explore</button>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Clean outlined primary small button.`).",
              "Avoid common pitfalls (Using <a class=\"btn\"> without role=\"button\" when triggering JS actions), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<button type=\"button\" class=\"btn btn-outline-primary btn-sm\">Explore</button>",
            "examples": [
              {
                "title": "Buttons & Button Groups — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<button type=\"button\" class=\"btn btn-outline-primary btn-sm\">Explore</button>",
                "output": "Clean outlined primary small button.",
                "lineByLine": [
                  "Line 1 (`<button type=\"button\" class=\"btn btn-outline-primary btn-sm\">Explore</button>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Consistent hover, active, and disabled states."
                ]
              }
            ],
            "useCases": [
              "Applying Buttons & Button Groups in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using <a class=\"btn\"> without role=\"button\" when triggering JS actions. Fix: Use <button type=\"button\"> for actions and <a class=\"btn\"> for navigation."
            ],
            "bestPractices": [
              "Use <button type=\"button\"> for actions and <a class=\"btn\"> for navigation."
            ],
            "recap": "Buttons & Button Groups lets you use .btn variants, outline buttons, sizes, and .btn-group in Bootstrap. Key rule to remember: Use <button type=\"button\"> for actions and <a class=\"btn\"> for navigation.",
            "practice": "Group two buttons together cleanly.",
            "solution": "<div class=\"btn-group\"><button class=\"btn btn-primary\">A</button><button class=\"btn btn-primary\">B</button></div>"
          }
        ],
        "practicalTask": {
          "title": "Buttons & Button Groups Mini-Task",
          "goal": "Practice Buttons & Button Groups in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Buttons & Button Groups behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<button type=\"button\" class=\"btn btn-outline-primary btn-sm\">Explore</button>",
          "expected": "Clean outlined primary small button."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Buttons & Button Groups), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use <button type=\"button\"> for actions and <a class=\"btn\"> for navigation.",
              "Using <a class=\"btn\"> without role=\"button\" when triggering JS actions.",
              "Skip testing edge cases and assume defaults handle Buttons & Button Groups",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use <button type=\"button\"> for actions and <a class=\"btn\"> for navigation."
          }
        ]
      },
      {
        "title": "9. Responsive Navbars",
        "summary": "Build collapsing mobile navigation bars with navbar-expand-lg.",
        "lessons": [
          {
            "title": "Responsive Navbars",
            "overview": "Build collapsing mobile navigation bars with navbar-expand-lg.",
            "why": "Mastering Responsive Navbars lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Build collapsing mobile navigation bars with navbar-expand-lg.",
              "Study the standard syntax pattern (`<nav class=\"navbar navbar-expand-lg bg-body-tertiary\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Horizontal menu on desktop, hamburger collapse on mobile.`).",
              "Avoid common pitfalls (Forgetting Bootstrap JS bundle when clicking navbar-toggler), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<nav class=\"navbar navbar-expand-lg bg-body-tertiary\">",
            "examples": [
              {
                "title": "Responsive Navbars — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<nav class=\"navbar navbar-expand-lg bg-body-tertiary\">\n  <div class=\"container\">\n    <a class=\"navbar-brand fw-bold\" href=\"#\">Techspace</a>\n  </div>\n</nav>",
                "output": "Horizontal menu on desktop, hamburger collapse on mobile.",
                "lineByLine": [
                  "Line 1 (`<nav class=\"navbar navbar-expand-lg bg-body-tertiary\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<div class=\"container\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<a class=\"navbar-brand fw-bold\" href=\"#\">Techspace</a>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 5 (`</nav>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Includes accessible aria attributes out of the box."
                ]
              }
            ],
            "useCases": [
              "Applying Responsive Navbars in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Forgetting Bootstrap JS bundle when clicking navbar-toggler. Fix: Pair navbar with sticky-top for persistent navigation."
            ],
            "bestPractices": [
              "Pair navbar with sticky-top for persistent navigation."
            ],
            "recap": "Responsive Navbars lets you build collapsing mobile navigation bars with navbar-expand-lg in Bootstrap. Key rule to remember: Pair navbar with sticky-top for persistent navigation.",
            "practice": "Make a navbar stay pinned at top.",
            "solution": "<nav class=\"navbar sticky-top ...\">"
          }
        ],
        "practicalTask": {
          "title": "Responsive Navbars Mini-Task",
          "goal": "Practice Responsive Navbars in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Responsive Navbars behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<nav class=\"navbar navbar-expand-lg bg-body-tertiary\">\n  <div class=\"container\">\n    <a class=\"navbar-brand fw-bold\" href=\"#\">Techspace</a>\n  </div>\n</nav>",
          "expected": "Horizontal menu on desktop, hamburger collapse on mobile."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Responsive Navbars), which practice should you follow to avoid common mistakes?",
            "options": [
              "Pair navbar with sticky-top for persistent navigation.",
              "Forgetting Bootstrap JS bundle when clicking navbar-toggler.",
              "Skip testing edge cases and assume defaults handle Responsive Navbars",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Pair navbar with sticky-top for persistent navigation."
          }
        ]
      },
      {
        "title": "10. Cards & List Groups",
        "summary": "Compose course cards, headers, footers, and clean stacked lists.",
        "lessons": [
          {
            "title": "Cards & List Groups",
            "overview": "Compose course cards, headers, footers, and clean stacked lists.",
            "why": "Mastering Cards & List Groups lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Compose course cards, headers, footers, and clean stacked lists.",
              "Study the standard syntax pattern (`<div class=\"card h-100 shadow-sm\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Equal-height card filling its grid cell cleanly.`).",
              "Avoid common pitfalls (Placing text directly inside .card without .card-body padding), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"card h-100 shadow-sm\">",
            "examples": [
              {
                "title": "Cards & List Groups — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<div class=\"card h-100 shadow-sm\">\n  <div class=\"card-body\"><h5 class=\"card-title\">Python</h5></div>\n</div>",
                "output": "Equal-height card filling its grid cell cleanly.",
                "lineByLine": [
                  "Line 1 (`<div class=\"card h-100 shadow-sm\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<div class=\"card-body\"><h5 class=\"card-title\">Python</h5></div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: h-100 prevents jagged uneven bottom edges in multi-card rows."
                ]
              }
            ],
            "useCases": [
              "Applying Cards & List Groups in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Placing text directly inside .card without .card-body padding. Fix: Put shared footer buttons inside .card-footer."
            ],
            "bestPractices": [
              "Put shared footer buttons inside .card-footer."
            ],
            "recap": "Cards & List Groups lets you compose course cards, headers, footers, and clean stacked lists in Bootstrap. Key rule to remember: Put shared footer buttons inside .card-footer.",
            "practice": "Make all cards in a row stretch to matching height.",
            "solution": "class=\"card h-100\""
          }
        ],
        "practicalTask": {
          "title": "Cards & List Groups Mini-Task",
          "goal": "Practice Cards & List Groups in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Cards & List Groups behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"card h-100 shadow-sm\">\n  <div class=\"card-body\"><h5 class=\"card-title\">Python</h5></div>\n</div>",
          "expected": "Equal-height card filling its grid cell cleanly."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Cards & List Groups), which practice should you follow to avoid common mistakes?",
            "options": [
              "Put shared footer buttons inside .card-footer.",
              "Placing text directly inside .card without .card-body padding.",
              "Skip testing edge cases and assume defaults handle Cards & List Groups",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Put shared footer buttons inside .card-footer."
          }
        ]
      },
      {
        "title": "11. Forms & Validation Feedback",
        "summary": "Style inputs with form-label, form-control, and .was-validated.",
        "lessons": [
          {
            "title": "Forms & Validation Feedback",
            "overview": "Style inputs with form-label, form-control, and .was-validated.",
            "why": "Mastering Forms & Validation Feedback lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Style inputs with form-label, form-control, and .was-validated.",
              "Study the standard syntax pattern (`<div class=\"mb-3\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Shows red border + helpful message when invalid after validation.`).",
              "Avoid common pitfalls (Using .form-group (removed in Bootstrap 5; use .mb-3!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"mb-3\">",
            "examples": [
              {
                "title": "Forms & Validation Feedback — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<div class=\"mb-3\">\n  <label for=\"em\" class=\"form-label\">Email</label>\n  <input type=\"email\" class=\"form-control\" id=\"em\" required>\n  <div class=\"invalid-feedback\">Enter a valid email.</div>\n</div>",
                "output": "Shows red border + helpful message when invalid after validation.",
                "lineByLine": [
                  "Line 1 (`<div class=\"mb-3\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<label for=\"em\" class=\"form-label\">Email</label>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`<input type=\"email\" class=\"form-control\" id=\"em\" required>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 4 (`<div class=\"invalid-feedback\">Enter a valid email.</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 5 (`</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: form-floating creates sleek floating-label inputs cleanly."
                ]
              }
            ],
            "useCases": [
              "Applying Forms & Validation Feedback in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Using .form-group (removed in Bootstrap 5; use .mb-3!)."
            ],
            "bestPractices": [
              "Always associate <label class=\"form-label\" for=\"...\">."
            ],
            "recap": "Forms & Validation Feedback lets you style inputs with form-label, form-control, and .was-validated in Bootstrap. Key rule to remember: Always associate <label class=\"form-label\" for=\"...\">.",
            "practice": "Style a <select> dropdown in Bootstrap 5.",
            "solution": "<select class=\"form-select\">...</select>"
          }
        ],
        "practicalTask": {
          "title": "Forms & Validation Feedback Mini-Task",
          "goal": "Practice Forms & Validation Feedback in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Forms & Validation Feedback behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"mb-3\">\n  <label for=\"em\" class=\"form-label\">Email</label>\n  <input type=\"email\" class=\"form-control\" id=\"em\" required>\n  <div class=\"invalid-feedback\">Enter a valid email.</div>\n</div>",
          "expected": "Shows red border + helpful message when invalid after validation."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Forms & Validation Feedback), which practice should you follow to avoid common mistakes?",
            "options": [
              "Always associate <label class=\"form-label\" for=\"...\">.",
              "Using .form-group (removed in Bootstrap 5; use .mb-3!).",
              "Skip testing edge cases and assume defaults handle Forms & Validation Feedback",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Always associate <label class=\"form-label\" for=\"...\">."
          }
        ]
      },
      {
        "title": "12. Modals, Offcanvas & Toasts",
        "summary": "Show dialogs, slide-out drawers, and notification toasts via data-bs-*.",
        "lessons": [
          {
            "title": "Modals, Offcanvas & Toasts",
            "overview": "Show dialogs, slide-out drawers, and notification toasts via data-bs-*.",
            "why": "Mastering Modals, Offcanvas & Toasts lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Show dialogs, slide-out drawers, and notification toasts via data-bs-*.",
              "Study the standard syntax pattern (`<button class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs-target=\"#infoModal\">Open</button>`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Opens #infoModal cleanly with Escape-key and backdrop close.`).",
              "Avoid common pitfalls (Placing a modal inside a parent with transform/overflow:hidden (clips backdrop)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<button class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs-target=\"#infoModal\">Open</button>",
            "examples": [
              {
                "title": "Modals, Offcanvas & Toasts — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<button class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs-target=\"#infoModal\">Open</button>",
                "output": "Opens #infoModal cleanly with Escape-key and backdrop close.",
                "lineByLine": [
                  "Line 1 (`<button class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs-target=\"#infoModal\">Open</button>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Zero custom modal JS required."
                ]
              }
            ],
            "useCases": [
              "Applying Modals, Offcanvas & Toasts in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Placing a modal inside a parent with transform/overflow:hidden (clips backdrop). Fix: Keep modal markup as a direct child of <body>."
            ],
            "bestPractices": [
              "Keep modal markup as a direct child of <body>."
            ],
            "recap": "Modals, Offcanvas & Toasts lets you show dialogs, slide-out drawers, and notification toasts via data-bs-* in Bootstrap. Key rule to remember: Keep modal markup as a direct child of <body>.",
            "practice": "Open an Offcanvas drawer via button attribute.",
            "solution": "data-bs-toggle=\"offcanvas\" data-bs-target=\"#menu\""
          }
        ],
        "practicalTask": {
          "title": "Modals, Offcanvas & Toasts Mini-Task",
          "goal": "Practice Modals, Offcanvas & Toasts in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Modals, Offcanvas & Toasts behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<button class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs-target=\"#infoModal\">Open</button>",
          "expected": "Opens #infoModal cleanly with Escape-key and backdrop close."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Modals, Offcanvas & Toasts), which practice should you follow to avoid common mistakes?",
            "options": [
              "Keep modal markup as a direct child of <body>.",
              "Placing a modal inside a parent with transform/overflow:hidden (clips backdrop).",
              "Skip testing edge cases and assume defaults handle Modals, Offcanvas & Toasts",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Keep modal markup as a direct child of <body>."
          }
        ]
      },
      {
        "title": "13. Accordions & Tabs",
        "summary": "Organize FAQs and module outlines with .accordion and .nav-tabs.",
        "lessons": [
          {
            "title": "Accordions & Tabs",
            "overview": "Organize FAQs and module outlines with .accordion and .nav-tabs.",
            "why": "Mastering Accordions & Tabs lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Organize FAQs and module outlines with .accordion and .nav-tabs.",
              "Study the standard syntax pattern (`<div class=\"accordion\" id=\"faq\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Smooth accessible collapsible panel.`).",
              "Avoid common pitfalls (Duplicate IDs on multiple accordion items), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"accordion\" id=\"faq\">",
            "examples": [
              {
                "title": "Accordions & Tabs — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<div class=\"accordion\" id=\"faq\">\n  <div class=\"accordion-item\"><h2 class=\"accordion-header\"><button class=\"accordion-button\" data-bs-toggle=\"collapse\" data-bs-target=\"#c1\">Topic 1</button></h2></div>\n</div>",
                "output": "Smooth accessible collapsible panel.",
                "lineByLine": [
                  "Line 1 (`<div class=\"accordion\" id=\"faq\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<div class=\"accordion-item\"><h2 class=\"accordion-header\"><button class=\"accordion-button\" data-bs-toggle=\"collapse\" data-bs-target=\"#c1\">Topic 1</button></h2></div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: data-bs-parent makes items behave like an exclusive accordion."
                ]
              }
            ],
            "useCases": [
              "Applying Accordions & Tabs in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Duplicate IDs on multiple accordion items. Fix: Give each collapse panel a unique id like #c1, #c2."
            ],
            "bestPractices": [
              "Give each collapse panel a unique id like #c1, #c2."
            ],
            "recap": "Accordions & Tabs lets you organize faqs and module outlines with .accordion and .nav-tabs in Bootstrap. Key rule to remember: Give each collapse panel a unique id like #c1, #c2.",
            "practice": "Make an accordion panel start collapsed.",
            "solution": "Add class=\"accordion-button collapsed\" and omit .show on .accordion-collapse"
          }
        ],
        "practicalTask": {
          "title": "Accordions & Tabs Mini-Task",
          "goal": "Practice Accordions & Tabs in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Accordions & Tabs behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"accordion\" id=\"faq\">\n  <div class=\"accordion-item\"><h2 class=\"accordion-header\"><button class=\"accordion-button\" data-bs-toggle=\"collapse\" data-bs-target=\"#c1\">Topic 1</button></h2></div>\n</div>",
          "expected": "Smooth accessible collapsible panel."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Accordions & Tabs), which practice should you follow to avoid common mistakes?",
            "options": [
              "Give each collapse panel a unique id like #c1, #c2.",
              "Duplicate IDs on multiple accordion items.",
              "Skip testing edge cases and assume defaults handle Accordions & Tabs",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Give each collapse panel a unique id like #c1, #c2."
          }
        ]
      },
      {
        "title": "14. Tables & Responsive Wrappers",
        "summary": "Prevent wide tables from breaking mobile pages using .table-responsive.",
        "lessons": [
          {
            "title": "Tables & Responsive Wrappers",
            "overview": "Prevent wide tables from breaking mobile pages using .table-responsive.",
            "why": "Mastering Tables & Responsive Wrappers lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Prevent wide tables from breaking mobile pages using .table-responsive.",
              "Study the standard syntax pattern (`<div class=\"table-responsive\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Striped hoverable table that scrolls cleanly inside mobile viewports.`).",
              "Avoid common pitfalls (Putting wide 8-column tables without .table-responsive), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<div class=\"table-responsive\">",
            "examples": [
              {
                "title": "Tables & Responsive Wrappers — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<div class=\"table-responsive\">\n  <table class=\"table table-striped table-hover\">...</table>\n</div>",
                "output": "Striped hoverable table that scrolls cleanly inside mobile viewports.",
                "lineByLine": [
                  "Line 1 (`<div class=\"table-responsive\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 2 (`<table class=\"table table-striped table-hover\">...</table>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Line 3 (`</div>`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Prevents horizontal page overflow on phones."
                ]
              }
            ],
            "useCases": [
              "Applying Tables & Responsive Wrappers in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Putting wide 8-column tables without .table-responsive. Fix: Use .align-middle on cells with buttons/badges."
            ],
            "bestPractices": [
              "Use .align-middle on cells with buttons/badges."
            ],
            "recap": "Tables & Responsive Wrappers lets you prevent wide tables from breaking mobile pages using .table-responsive in Bootstrap. Key rule to remember: Use .align-middle on cells with buttons/badges.",
            "practice": "Add bordered styling to a Bootstrap table.",
            "solution": "<table class=\"table table-bordered\">"
          }
        ],
        "practicalTask": {
          "title": "Tables & Responsive Wrappers Mini-Task",
          "goal": "Practice Tables & Responsive Wrappers in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Tables & Responsive Wrappers behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<div class=\"table-responsive\">\n  <table class=\"table table-striped table-hover\">...</table>\n</div>",
          "expected": "Striped hoverable table that scrolls cleanly inside mobile viewports."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Tables & Responsive Wrappers), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use .align-middle on cells with buttons/badges.",
              "Putting wide 8-column tables without .table-responsive.",
              "Skip testing edge cases and assume defaults handle Tables & Responsive Wrappers",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use .align-middle on cells with buttons/badges."
          }
        ]
      },
      {
        "title": "15. Dark Mode Support (data-bs-theme)",
        "summary": "Toggle built-in Bootstrap 5.3 dark mode cleanly.",
        "lessons": [
          {
            "title": "Dark Mode Support (data-bs-theme)",
            "overview": "Toggle built-in Bootstrap 5.3 dark mode cleanly.",
            "why": "Mastering Dark Mode Support (data-bs-theme) lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Toggle built-in Bootstrap 5.3 dark mode cleanly.",
              "Study the standard syntax pattern (`<html lang=\"en\" data-bs-theme=\"dark\">`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Automatically switches all cards, navbars, modals, and inputs to dark palette.`).",
              "Avoid common pitfalls (Hardcoding bg-white and text-dark instead of bg-body and text-body), then try the Practice Exercise below before moving on."
            ],
            "syntax": "<html lang=\"en\" data-bs-theme=\"dark\">",
            "examples": [
              {
                "title": "Dark Mode Support (data-bs-theme) — Simple Example",
                "lang": "Bootstrap 5",
                "code": "<html lang=\"en\" data-bs-theme=\"dark\">",
                "output": "Automatically switches all cards, navbars, modals, and inputs to dark palette.",
                "lineByLine": [
                  "Line 1 (`<html lang=\"en\" data-bs-theme=\"dark\">`): Defines markup structure/attributes rendered visually or processed by the browser DOM.",
                  "Key takeaway: Built natively into Bootstrap 5.3+ without custom overrides."
                ]
              }
            ],
            "useCases": [
              "Applying Dark Mode Support (data-bs-theme) in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Hardcoding bg-white and text-dark instead of bg-body and text-body."
            ],
            "bestPractices": [
              "Use semantic bg-body and bg-body-tertiary so themes adapt automatically."
            ],
            "recap": "Dark Mode Support (data-bs-theme) lets you toggle built-in bootstrap 5.3 dark mode cleanly in Bootstrap. Key rule to remember: Use semantic bg-body and bg-body-tertiary so themes adapt automatically.",
            "practice": "Switch a single card to dark theme.",
            "solution": "<div class=\"card\" data-bs-theme=\"dark\">"
          }
        ],
        "practicalTask": {
          "title": "Dark Mode Support (data-bs-theme) Mini-Task",
          "goal": "Practice Dark Mode Support (data-bs-theme) in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Dark Mode Support (data-bs-theme) behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "<html lang=\"en\" data-bs-theme=\"dark\">",
          "expected": "Automatically switches all cards, navbars, modals, and inputs to dark palette."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Dark Mode Support (data-bs-theme)), which practice should you follow to avoid common mistakes?",
            "options": [
              "Use semantic bg-body and bg-body-tertiary so themes adapt automatically.",
              "Hardcoding bg-white and text-dark instead of bg-body and text-body.",
              "Skip testing edge cases and assume defaults handle Dark Mode Support (data-bs-theme)",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Use semantic bg-body and bg-body-tertiary so themes adapt automatically."
          }
        ]
      },
      {
        "title": "16. Customizing Bootstrap with Sass",
        "summary": "Override $primary, $border-radius, and import only needed modules.",
        "lessons": [
          {
            "title": "Customizing Bootstrap with Sass",
            "overview": "Override $primary, $border-radius, and import only needed modules.",
            "why": "Mastering Customizing Bootstrap with Sass lets you write clean, bug-free Bootstrap 5 applications.",
            "steps": [
              "Start with the core goal: Override $primary, $border-radius, and import only needed modules.",
              "Study the standard syntax pattern (`// custom.scss`) and notice each keyword or symbol involved.",
              "Trace the example code line by line and compare it directly against the expected output (`Rebrands every Bootstrap button, badge, and link to #0284c7.`).",
              "Avoid common pitfalls (Editing compiled bootstrap.css directly (breaks upgrades!)), then try the Practice Exercise below before moving on."
            ],
            "syntax": "// custom.scss",
            "examples": [
              {
                "title": "Customizing Bootstrap with Sass — Simple Example",
                "lang": "Bootstrap 5",
                "code": "// custom.scss\n$primary: #0284c7;\n$border-radius: 0.75rem;\n@import \"bootstrap/scss/bootstrap\";",
                "output": "Rebrands every Bootstrap button, badge, and link to #0284c7.",
                "lineByLine": [
                  "Line 1 (Comment): custom.scss",
                  "Line 2 (`$primary: #0284c7;`): Executes a core Bootstrap 5 step combining the syntax pattern shown above with concrete values.",
                  "Line 3 (`$border-radius: 0.75rem;`): Executes a core Bootstrap 5 step combining the syntax pattern shown above with concrete values.",
                  "Line 4 (`@import \"bootstrap/scss/bootstrap\";`): Executes a core Bootstrap 5 step combining the syntax pattern shown above with concrete values.",
                  "Key takeaway: Imports can omit unused components to shrink CSS size."
                ]
              }
            ],
            "useCases": [
              "Applying Customizing Bootstrap with Sass in day-to-day Bootstrap development",
              "Building responsive web interfaces that work cleanly across mobile, tablet, and desktop viewports",
              "Structuring reusable UI components, predictable state updates, and accessible semantic markup"
            ],
            "commonErrors": [
              "Editing compiled bootstrap.css directly (breaks upgrades!). Fix: Override Sass variables BEFORE importing bootstrap.scss."
            ],
            "bestPractices": [
              "Override Sass variables BEFORE importing bootstrap.scss."
            ],
            "recap": "Customizing Bootstrap with Sass lets you override $primary, $border-radius, and import only needed modules in Bootstrap. Key rule to remember: Override Sass variables BEFORE importing bootstrap.scss.",
            "practice": "Change Bootstrap's primary brand color in Sass.",
            "solution": "$primary: #6366f1;"
          }
        ],
        "practicalTask": {
          "title": "Customizing Bootstrap with Sass Mini-Task",
          "goal": "Practice Customizing Bootstrap with Sass in Bootstrap 5 using a clean small example.",
          "steps": [
            "Read the lesson overview and trace how Customizing Bootstrap with Sass behaves line by line.",
            "Type or paste the starter snippet into your editor / Techspace Playground.",
            "Change one input, condition, or label and verify the new result matches expectations."
          ],
          "starter": "// custom.scss\n$primary: #0284c7;\n$border-radius: 0.75rem;\n@import \"bootstrap/scss/bootstrap\";",
          "expected": "Rebrands every Bootstrap button, badge, and link to #0284c7."
        },
        "quiz": [
          {
            "q": "In Bootstrap (Customizing Bootstrap with Sass), which practice should you follow to avoid common mistakes?",
            "options": [
              "Override Sass variables BEFORE importing bootstrap.scss.",
              "Editing compiled bootstrap.css directly (breaks upgrades!).",
              "Skip testing edge cases and assume defaults handle Customizing Bootstrap with Sass",
              "Copy code blindly without checking Bootstrap output or types"
            ],
            "answer": 0,
            "explain": "Correct! Override Sass variables BEFORE importing bootstrap.scss."
          }
        ]
      }
    ],
    "projects": [
      {
        "title": "Student Event Portal with Bootstrap 5",
        "difficulty": "Beginner",
        "description": "Create an event schedule and registration portal using Bootstrap Navbar, Cards, Accordion, and Modal.",
        "skills": [
          "12-Column Grid",
          "Bootstrap Components",
          "Form Validation"
        ],
        "requirements": [
          "Collapsible mobile navbar.",
          "3-column card grid on desktop."
        ],
        "setup": "Link Bootstrap 5 CSS and JS bundle CDN in HTML.",
        "plan": [
          "Add responsive navbar.",
          "Render event cards in row g-4.",
          "Attach modal registration form."
        ],
        "starterCode": "<div class=\"container py-5\"><div class=\"row g-4\"></div></div>",
        "explanation": "Utility classes like py-5 and g-4 reduce custom CSS overhead.",
        "expectedResult": "Polished responsive event site.",
        "extensions": [
          "Customize $primary via Sass."
        ]
      }
    ]
  }
});
