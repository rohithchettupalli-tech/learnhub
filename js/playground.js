/* =========================================================
   TECHSPACE INTERACTIVE CODING PLAYGROUND + ALL-LANGUAGE SYNTAX
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { Store, escapeHtml, showToast } = window.Techspace;
    const syntaxLib = window.TECHSPACE_PLAYGROUND_SYNTAX || {};
    const catalog = window.TECHSPACE_TECHS || [];

    const TEMPLATES = {
        starter: {
            html: `<div class="card">\n  <span class="pill">Techspace</span>\n  <h1>Hello, Builder!</h1>\n  <p>Edit HTML, CSS, or JavaScript and watch it update live.</p>\n  <button id="btn">Click Count: 0</button>\n</div>`,
            css: `body {\n  font-family: system-ui, sans-serif;\n  background: #f1f5f9;\n  display: grid;\n  place-items: center;\n  min-height: 90vh;\n  margin: 0;\n}\n.card {\n  background: #ffffff;\n  padding: 28px;\n  border-radius: 16px;\n  box-shadow: 0 10px 25px rgba(15,23,42,0.08);\n  max-width: 360px;\n}\n.pill {\n  background: #e0f2fe; color: #0369a1;\n  padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700;\n}\nbutton {\n  background: #0284c7; color: #fff; border: 0;\n  padding: 10px 16px; border-radius: 8px; font-weight: 700; cursor: pointer;\n}`,
            js: `let count = 0;\nconst btn = document.getElementById('btn');\nbtn.addEventListener('click', () => {\n  count++;\n  btn.textContent = 'Click Count: ' + count;\n  console.log('Clicked:', count);\n});`
        },
        portfolio: {
            html: `<header class="top">\n  <h2>Asha Rao</h2>\n  <nav><a href="#work">Projects</a></nav>\n</header>\n<main id="work" class="grid">\n  <article class="box"><h3>Weather App</h3><p>Async Fetch + TypeScript</p></article>\n  <article class="box"><h3>Task API</h3><p>FastAPI + SQLite</p></article>\n</main>`,
            css: `body{font-family:system-ui,sans-serif;margin:0;padding:24px;background:#0f172a;color:#f8fafc}\n.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}\n.top a{color:#38bdf8;text-decoration:none;font-weight:700}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px}\n.box{background:#1e293b;padding:18px;border-radius:12px;border:1px solid #334155}`,
            js: `console.log('Portfolio preview ready!');`
        },
        kanban: {
            html: `<div class="wrap">\n  <h2>Study Sprint</h2>\n  <input id="taskIn" placeholder="Add a study task..." />\n  <button id="addBtn">Add</button>\n  <ul id="list"></ul>\n</div>`,
            css: `body{font-family:system-ui,sans-serif;padding:24px;background:#f8fafc}\n.wrap{max-width:380px;margin:auto;background:#fff;padding:20px;border-radius:12px;border:1px solid #e2e8f0}\ninput{padding:8px;width:65%;border:1px solid #cbd5e1;border-radius:6px}\nbutton{padding:8px 14px;background:#0284c7;color:#fff;border:0;border-radius:6px;cursor:pointer}\nli{margin:8px 0;cursor:pointer}`,
            js: `const list = document.getElementById('list');\ndocument.getElementById('addBtn').onclick = () => {\n  const v = document.getElementById('taskIn').value.trim();\n  if (!v) return;\n  const li = document.createElement('li');\n  li.textContent = v;\n  li.onclick = () => li.style.textDecoration = 'line-through';\n  list.appendChild(li);\n  document.getElementById('taskIn').value = '';\n};`
        }
    };

    const SINGLE_DEFAULTS = {
        js: syntaxLib.javascript ? syntaxLib.javascript.code : `console.log("Hello, JS!");`,
        py: syntaxLib.python ? syntaxLib.python.code : `print("Hello, Python!")`
    };

    const editor = document.getElementById("codeEditor");
    const previewFrame = document.getElementById("previewFrame");
    const syntaxGuidePane = document.getElementById("syntaxGuidePane");
    const syntaxPaneLangTitle = document.getElementById("syntaxPaneLangTitle");
    const syntaxExpectedBox = document.getElementById("syntaxExpectedBox");
    const openCourseFromPgLink = document.getElementById("openCourseFromPgLink");
    const pgSyntaxRule = document.getElementById("pgSyntaxRule");
    const pgRunCmd = document.getElementById("pgRunCmd");
    const consoleOutput = document.getElementById("consoleOutput");
    const autoRunToggle = document.getElementById("autoRunToggle");
    const templateSelect = document.getElementById("templateSelect");
    const languageSyntaxSelect = document.getElementById("languageSyntaxSelect");
    const webTabButtons = document.getElementById("webTabButtons");
    const singleLangLabel = document.getElementById("singleLangLabel");
    const outputPaneTitle = document.getElementById("outputPaneTitle");
    const aiFixErrorBtn = document.getElementById("aiFixErrorBtn");
    const pgAiAskBtn = document.getElementById("pgAiAskBtn");
    const pgAiQuestion = document.getElementById("pgAiQuestion");
    const pgAiOutput = document.getElementById("pgAiOutput");

    let mode = "web"; // "web" | "js" | "py" | "syntax"
    let activeWebTab = "html";
    let activeLangId = "python";
    let editorInitialized = false;
    let lastError = "";

    let buffers = {
        html: TEMPLATES.starter.html,
        css: TEMPLATES.starter.css,
        js: TEMPLATES.starter.js,
        singleJs: SINGLE_DEFAULTS.js,
        singlePy: SINGLE_DEFAULTS.py,
        syntaxCode: ""
    };

    let worker = null;
    let workerTimer = null;
    let pyodideInstance = null;
    let pyodideLoading = false;

    function populateLanguageSelector() {
        const groups = {};
        catalog.forEach(t => {
            if (!syntaxLib[t.id]) return;
            groups[t.category] = groups[t.category] || [];
            groups[t.category].push(t);
        });
        Object.keys(groups).forEach(cat => {
            const og = document.createElement("optgroup");
            og.label = cat;
            groups[cat].forEach(t => {
                const opt = document.createElement("option");
                opt.value = t.id;
                const rt = syntaxLib[t.id].runtime;
                const badge = rt === "py" ? " [Live Python]" : (rt === "js" ? " [Live JS]" : (rt === "web" ? " [Live Web]" : " [Syntax]"));
                opt.textContent = `${t.name}${badge}`;
                og.appendChild(opt);
            });
            languageSyntaxSelect.appendChild(og);
        });
    }

    function syncBufferFromEditor() {
        if (!editorInitialized) return;
        if (mode === "web") buffers[activeWebTab] = editor.value;
        else if (mode === "js") buffers.singleJs = editor.value;
        else if (mode === "py") buffers.singlePy = editor.value;
        else buffers.syntaxCode = editor.value;
    }

    function loadEditorFromBuffer() {
        if (mode === "web") editor.value = buffers[activeWebTab];
        else if (mode === "js") editor.value = buffers.singleJs;
        else if (mode === "py") editor.value = buffers.singlePy;
        else editor.value = buffers.syntaxCode;
        editorInitialized = true;
    }

    function setErrorState(errText) {
        if (errText) {
            lastError = errText;
            aiFixErrorBtn.classList.add("error-alert-btn");
            aiFixErrorBtn.textContent = "Fix Detected Error";
        } else {
            lastError = "";
            aiFixErrorBtn.classList.remove("error-alert-btn");
            aiFixErrorBtn.innerHTML = "&#10024; AI Debug &amp; Fix";
        }
    }

    function appendLog(msg) {
        if (consoleOutput.textContent === "Console output ready.") consoleOutput.textContent = "";
        consoleOutput.textContent += msg + "\n";
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
        if (/Error|ERR:|Uncaught|Traceback|SyntaxError|TypeError|ReferenceError|NameError|mismatch/i.test(msg)) {
            setErrorState(msg);
        }
    }

    window.addEventListener("message", e => {
        if (e.data && e.data.__techspaceConsole) appendLog(e.data.text);
    });

    function runWebPreview() {
        syncBufferFromEditor();
        setErrorState("");
        consoleOutput.textContent = "";
        const consoleBridge = `<script>
            (function(){
                const send = (t) => parent.postMessage({ __techspaceConsole: true, text: t }, '*');
                ['log','warn','error'].forEach(fn => {
                    const orig = console[fn];
                    console[fn] = (...args) => {
                        send(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
                        orig.apply(console, args);
                    };
                });
                window.onerror = (msg, src, line) => send('Error (line ' + line + '): ' + msg);
            })();
        <\/script>`;
        const safeJs = buffers.js.replace(/<\/script>/gi, "<\\/script>");
        previewFrame.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${buffers.css}</style>${consoleBridge}</head><body>${buffers.html}<script>${safeJs}<\/script></body></html>`;
    }

    function runJsWorker() {
        syncBufferFromEditor();
        setErrorState("");
        consoleOutput.textContent = "";
        if (worker) { worker.terminate(); clearTimeout(workerTimer); }
        const wCode = `
            const send = (...a) => postMessage(a.map(v => typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v)).join(' '));
            const console = { log: send, info: send, warn: send, error: (...a) => send('ERROR:', ...a) };
            onmessage = (e) => {
                try { new Function('console', e.data)(console); }
                catch (err) { send('Runtime Error:', err.name + ': ' + err.message); }
            };
        `;
        worker = new Worker(URL.createObjectURL(new Blob([wCode], { type: "text/javascript" })));
        worker.onmessage = e => appendLog(e.data);
        worker.onerror = e => appendLog("Syntax/Worker Error: " + e.message);
        worker.postMessage(buffers.singleJs);
        workerTimer = setTimeout(() => {
            if (worker) { worker.terminate(); worker = null; appendLog("[Stopped after 3s timeout — check for infinite loops]"); }
        }, 3000);
    }

    async function runPythonSandbox() {
        syncBufferFromEditor();
        setErrorState("");
        consoleOutput.textContent = "";
        if (!pyodideInstance) {
            if (pyodideLoading) return;
            pyodideLoading = true;
            appendLog("Loading Python 3 WebAssembly runtime (Pyodide)...");
            try {
                if (!window.loadPyodide) {
                    await new Promise((res, rej) => {
                        const s = document.createElement("script");
                        s.src = "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js";
                        s.onload = res;
                        s.onerror = () => rej(new Error("Could not load Pyodide CDN (check internet connection)."));
                        document.head.appendChild(s);
                    });
                }
                pyodideInstance = await window.loadPyodide();
                consoleOutput.textContent = "";
            } catch (err) {
                pyodideLoading = false;
                appendLog("Pyodide unavailable offline: " + err.message);
                return;
            }
            pyodideLoading = false;
        }
        try {
            pyodideInstance.setStdout({ batched: msg => appendLog(msg) });
            pyodideInstance.setStderr({ batched: msg => appendLog("ERR: " + msg) });
            await pyodideInstance.runPythonAsync(buffers.singlePy);
            if (!consoleOutput.textContent.trim()) appendLog("(Execution finished with no printed output)");
        } catch (err) {
            appendLog("Python Error:\n" + err.message);
        }
    }

    function runSyntaxCheck() {
        syncBufferFromEditor();
        setErrorState("");
        consoleOutput.textContent = "";
        const entry = syntaxLib[activeLangId] || { name: activeLangId, runCmd: "Run locally", expected: "Syntax looks clean." };
        const code = buffers.syntaxCode;
        const issues = [];

        const pairs = [["(", ")"], ["{", "}"], ["[", "]"]];
        for (const [op, cl] of pairs) {
            const cOp = (code.match(new RegExp("\\" + op, "g")) || []).length;
            const cCl = (code.match(new RegExp("\\" + cl, "g")) || []).length;
            if (cOp !== cCl) issues.push(`Bracket mismatch: found ${cOp} '${op}' vs ${cCl} '${cl}'`);
        }
        if (activeLangId === "json") {
            try { JSON.parse(code); } catch (e) { issues.push("JSON SyntaxError: " + e.message); }
        }

        if (!code.trim()) issues.push("Editor is empty. Reset to restore starter syntax.");

        if (issues.length) {
            issues.forEach(i => appendLog(i));
        } else {
            appendLog(`[${entry.name}] Static syntax check passed (balanced brackets & structure).`);
            appendLog(`Expected Output:\n${entry.expected}`);
            appendLog(`\nRun locally with: ${entry.runCmd}`);
        }
    }

    function runActiveMode() {
        if (mode === "web") runWebPreview();
        else if (mode === "js") runJsWorker();
        else if (mode === "py") runPythonSandbox();
        else runSyntaxCheck();
    }

    function getActiveCodeSnapshot() {
        if (mode === "web") return `HTML:\n${buffers.html}\n\nCSS:\n${buffers.css}\n\nJS:\n${buffers.js}`;
        if (mode === "js") return buffers.singleJs;
        if (mode === "py") return buffers.singlePy;
        return buffers.syntaxCode;
    }

    function buildOfflineDiagnostics() {
        const err = lastError || consoleOutput.textContent.trim();
        const codeSnap = getActiveCodeSnapshot();
        const langName = mode === "syntax" && syntaxLib[activeLangId] ? syntaxLib[activeLangId].name : mode.toUpperCase();
        const notes = [];

        if (/Cannot read properties of null.*addEventListener|null is not an object/i.test(err)) {
            notes.push("• Cause: document.getElementById(...) returned null because the ID in your JS does not match an HTML tag.");
            notes.push("• Fix: Match the HTML id exactly or guard with `if (el) { ... }`.");
        }
        if (/ReferenceError|is not defined/i.test(err)) {
            notes.push("• Cause: A variable or function name is referenced before being declared or has a typo.");
            notes.push("• Fix: Declare it cleanly (`const` / `let` in JS, assign before use in Python) and verify exact spelling.");
        }
        if (/SyntaxError|Unexpected token|Unexpected end|Bracket mismatch/i.test(err)) {
            notes.push("• Cause: Missing closing bracket `)`, `}`, `]`, quote, or statement terminator.");
            notes.push("• Fix: Check the reported line and the line directly above it for unclosed delimiters.");
        }
        if (/IndentationError/i.test(err)) {
            notes.push("• Cause: Inconsistent indentation inside Python blocks.");
            notes.push("• Fix: Indent all block lines evenly with 4 spaces (avoid mixing tabs & spaces).");
        }
        if (/NameError/i.test(err)) {
            notes.push("• Cause: Identifier not defined in current scope, or unquoted string literal.");
            notes.push("• Fix: Define the variable first or wrap text literals in quotes.");
        }

        if (!notes.length) {
            return `Code Check (${langName}): No runtime errors detected.\n\nQuick Tips:\n• Basic syntax rule: ${pgSyntaxRule.textContent}\n• Test edge values directly in the editor and re-run.`;
        }

        return `Playground AI Error Analysis (${langName})\n` +
            (lastError ? `Detected Error: ${lastError.trim()}\n\n` : "\n") +
            notes.join("\n") +
            `\n\nTip: For conversational AI debugging, start server/server.js cleanly.`;
    }

    async function askPlaygroundAi() {
        syncBufferFromEditor();
        const customQ = pgAiQuestion.value.trim();
        const langName = mode === "py" ? "Python" : (mode === "js" ? "JavaScript" : (mode === "web" ? "HTML, CSS & JavaScript" : (syntaxLib[activeLangId]?.name || activeLangId)));
        const prompt = `${customQ || "Please explain any error or syntax issue in this code and show how to fix it."}\n\nConsole/Error:\n${lastError || consoleOutput.textContent}\n\nCode:\n${getActiveCodeSnapshot()}`;

        pgAiAskBtn.disabled = true;
        pgAiAskBtn.textContent = "Analyzing...";
        pgAiOutput.textContent = "Inspecting your code and console output...";

        const endpoint = localStorage.getItem("techspace_ai_endpoint") || "http://localhost:3001/api/ai";
        const shouldTryBackend = !(location.hostname.endsWith("github.io") && endpoint.includes("localhost"));

        if (shouldTryBackend) {
            try {
                const ctrl = new AbortController();
                const timer = setTimeout(() => ctrl.abort(), 1200);
                const res = await fetch(endpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ mode: "error", topic: langName, prompt: prompt.slice(0, 3800), hintFirst: false }),
                    signal: ctrl.signal
                });
                clearTimeout(timer);
                const data = await res.json();
                if (res.ok && data.reply) {
                    pgAiOutput.textContent = data.reply;
                    pgAiAskBtn.disabled = false;
                    pgAiAskBtn.innerHTML = "Analyze &amp; Fix &rarr;";
                    return;
                }
            } catch (_) { /* fallback cleanly */ }
        }

        pgAiOutput.textContent = buildOfflineDiagnostics();
        pgAiAskBtn.disabled = false;
        pgAiAskBtn.innerHTML = "Analyze &amp; Fix &rarr;";
    }

    function updateSyntaxBar(entry) {
        if (!entry) {
            pgSyntaxRule.textContent = "Write HTML structure, CSS styles, and JS DOM behavior—runs live inside an isolated browser iframe.";
            pgRunCmd.textContent = "Runs live in Browser Sandbox";
            return;
        }
        pgSyntaxRule.textContent = entry.rule;
        pgRunCmd.textContent = entry.runCmd;
    }

    function setMode(nextMode, langEntryId, skipSync = false) {
        if (!skipSync) syncBufferFromEditor();
        mode = nextMode;
        if (langEntryId) activeLangId = langEntryId;

        document.getElementById("modeWebBtn").classList.toggle("active", mode === "web");
        document.getElementById("modeJsBtn").classList.toggle("active", mode === "js");
        document.getElementById("modePyBtn").classList.toggle("active", mode === "py");

        webTabButtons.style.display = mode === "web" ? "flex" : "none";
        singleLangLabel.style.display = mode === "web" ? "none" : "inline-flex";
        templateSelect.style.display = mode === "web" ? "inline-block" : "none";
        previewFrame.style.display = mode === "web" ? "block" : "none";
        syntaxGuidePane.style.display = mode === "syntax" ? "flex" : "none";

        const entry = syntaxLib[activeLangId];
        if (mode === "js") {
            singleLangLabel.textContent = "JavaScript (Web Worker)";
            outputPaneTitle.textContent = "Execution Console";
            updateSyntaxBar(syntaxLib.javascript);
        } else if (mode === "py") {
            singleLangLabel.textContent = entry ? `${entry.name} (Python 3)` : "Python 3 (WebAssembly)";
            outputPaneTitle.textContent = "Python 3 Execution Console";
            updateSyntaxBar(entry || syntaxLib.python);
        } else if (mode === "syntax") {
            singleLangLabel.textContent = `${entry ? entry.name : activeLangId} Basic Syntax`;
            outputPaneTitle.textContent = `${entry ? entry.name : activeLangId} Syntax Check & Console`;
            syntaxPaneLangTitle.textContent = `${entry ? entry.name : activeLangId} — Expected Starter Result`;
            syntaxExpectedBox.textContent = entry ? `Expected output: ${entry.expected}` : "";
            openCourseFromPgLink.href = `course.html?id=${encodeURIComponent(activeLangId)}`;
            updateSyntaxBar(entry);
        } else {
            outputPaneTitle.textContent = "Live Preview & Console";
            updateSyntaxBar(null);
        }

        loadEditorFromBuffer();
        setErrorState("");
        if (mode === "web") runWebPreview();
        else if (mode === "syntax") runSyntaxCheck();
        else consoleOutput.textContent = "Press Run to execute code safely in sandbox.";
    }

    function selectCatalogLanguage(id) {
        const entry = syntaxLib[id];
        if (!entry) return;
        syncBufferFromEditor();
        activeLangId = id;
        if (entry.runtime === "web") {
            buffers[id === "css" ? "css" : "html"] = entry.code;
            activeWebTab = id === "css" ? "css" : "html";
            webTabButtons.querySelectorAll("[data-lang-tab]").forEach(b => b.classList.toggle("active", b.dataset.langTab === activeWebTab));
            setMode("web", id, true);
        } else if (entry.runtime === "js") {
            buffers.singleJs = entry.code;
            setMode("js", id, true);
        } else if (entry.runtime === "py") {
            buffers.singlePy = entry.code;
            setMode("py", id, true);
        } else {
            buffers.syntaxCode = entry.code;
            setMode("syntax", id, true);
        }
        showToast(`Loaded ${entry.name} basic syntax!`);
    }

    webTabButtons.querySelectorAll("[data-lang-tab]").forEach(btn => {
        btn.addEventListener("click", () => {
            syncBufferFromEditor();
            activeWebTab = btn.dataset.langTab;
            webTabButtons.querySelectorAll("[data-lang-tab]").forEach(b => b.classList.toggle("active", b === btn));
            loadEditorFromBuffer();
        });
    });

    languageSyntaxSelect.addEventListener("change", () => {
        if (languageSyntaxSelect.value) selectCatalogLanguage(languageSyntaxSelect.value);
    });

    document.getElementById("modeWebBtn").onclick = () => { languageSyntaxSelect.value = ""; setMode("web"); };
    document.getElementById("modeJsBtn").onclick = () => { languageSyntaxSelect.value = "javascript"; selectCatalogLanguage("javascript"); };
    document.getElementById("modePyBtn").onclick = () => { languageSyntaxSelect.value = "python"; selectCatalogLanguage("python"); };

    let debounceTimer = null;
    editor.addEventListener("input", () => {
        syncBufferFromEditor();
        if (mode === "web" && autoRunToggle.checked) {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(runWebPreview, 350);
        }
    });

    templateSelect.addEventListener("change", () => {
        const tpl = TEMPLATES[templateSelect.value] || TEMPLATES.starter;
        buffers.html = tpl.html; buffers.css = tpl.css; buffers.js = tpl.js;
        loadEditorFromBuffer();
        runWebPreview();
    });

    document.getElementById("runCodeBtn").onclick = runActiveMode;
    document.getElementById("clearConsoleBtn").onclick = () => { consoleOutput.textContent = ""; setErrorState(""); };
    aiFixErrorBtn.onclick = () => { askPlaygroundAi(); pgAiOutput.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
    pgAiAskBtn.onclick = askPlaygroundAi;

    document.getElementById("copyCodeBtn").onclick = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(editor.value);
            showToast("Copied current editor code.");
        }
    };

    document.getElementById("resetCodeBtn").onclick = () => {
        if (mode === "web") {
            const tpl = TEMPLATES[templateSelect.value] || TEMPLATES.starter;
            buffers.html = tpl.html; buffers.css = tpl.css; buffers.js = tpl.js;
        } else if (mode === "js") {
            buffers.singleJs = (syntaxLib[activeLangId]?.code) || SINGLE_DEFAULTS.js;
        } else if (mode === "py") {
            buffers.singlePy = (syntaxLib[activeLangId]?.code) || SINGLE_DEFAULTS.py;
        } else if (syntaxLib[activeLangId]) {
            buffers.syntaxCode = syntaxLib[activeLangId].code;
        }
        loadEditorFromBuffer();
        runActiveMode();
        showToast("Code reset to starter syntax.");
    };

    document.getElementById("saveProjBtn").onclick = () => {
        syncBufferFromEditor();
        const langLabel = mode === "syntax" ? (syntaxLib[activeLangId]?.name || activeLangId) : mode.toUpperCase();
        const name = prompt("Name your saved playground project:", `My ${langLabel} Snippet`);
        if (!name || !name.trim()) return;
        Store.savePlaygroundProject({
            id: "pg-" + Date.now(),
            name: name.trim(),
            mode,
            langId: activeLangId,
            langName: langLabel,
            html: buffers.html,
            css: buffers.css,
            js: mode === "js" ? buffers.singleJs : buffers.js,
            py: buffers.singlePy,
            syntaxCode: buffers.syntaxCode,
            updatedAt: new Date().toISOString()
        });
        showToast(`Saved "${name.trim()}" locally!`);
        renderSavedProjects();
    };

    document.getElementById("downloadHtmlBtn").onclick = () => {
        syncBufferFromEditor();
        const fullHtml = `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<title>Techspace Export</title>\n<style>\n${buffers.css}\n</style>\n</head>\n<body>\n${buffers.html}\n<script>\n${buffers.js}\n<\/script>\n</body>\n</html>`;
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([fullHtml], { type: "text/html" }));
        a.download = "techspace-project.html";
        a.click();
    };

    function renderSavedProjects() {
        const list = Store.get().playgroundProjects || [];
        const host = document.getElementById("savedProjectsList");
        if (!list.length) {
            host.innerHTML = `<div class="empty-state" style="grid-column:1/-1; padding:28px;">No saved playground projects yet. Click <strong>Save Project</strong> above to save your work locally.</div>`;
            return;
        }
        host.innerHTML = list.map(p => `
            <article class="card">
                <div class="flex-between">
                    <span class="badge badge-primary">${escapeHtml(p.langName || (p.mode || "web").toUpperCase())}</span>
                    <button type="button" class="btn btn-ghost btn-sm del-pg-btn" data-id="${escapeHtml(p.id)}" style="color:var(--danger);">Delete</button>
                </div>
                <h3 class="card-title">${escapeHtml(p.name)}</h3>
                <span class="text-muted" style="font-size:0.8rem;">Saved ${new Date(p.updatedAt).toLocaleDateString()}</span>
                <div class="card-footer">
                    <button type="button" class="btn btn-secondary btn-sm load-pg-btn" data-id="${escapeHtml(p.id)}">Load in Editor &rarr;</button>
                </div>
            </article>
        `).join("");

        host.querySelectorAll(".load-pg-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const proj = Store.get().playgroundProjects.find(x => x.id === btn.dataset.id);
                if (!proj) return;
                buffers.html = proj.html || buffers.html;
                buffers.css = proj.css || buffers.css;
                if (proj.mode === "js") buffers.singleJs = proj.js || buffers.singleJs;
                else buffers.js = proj.js || buffers.js;
                buffers.singlePy = proj.py || buffers.singlePy;
                buffers.syntaxCode = proj.syntaxCode || buffers.syntaxCode;
                editorInitialized = false;
                setMode(proj.mode || "web", proj.langId);
                showToast(`Loaded "${proj.name}"`);
            });
        });

        host.querySelectorAll(".del-pg-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                Store.deletePlaygroundProject(btn.dataset.id);
                renderSavedProjects();
                showToast("Deleted saved project.");
            });
        });
    }

    populateLanguageSelector();

    const params = new URLSearchParams(location.search);
    const tplParam = params.get("template");
    const modeParam = params.get("mode");
    const langParam = params.get("lang");

    if (tplParam && TEMPLATES[tplParam]) {
        templateSelect.value = tplParam;
        buffers.html = TEMPLATES[tplParam].html;
        buffers.css = TEMPLATES[tplParam].css;
        buffers.js = TEMPLATES[tplParam].js;
    }

    if (langParam && syntaxLib[langParam]) {
        languageSyntaxSelect.value = langParam;
        selectCatalogLanguage(langParam);
    } else if (modeParam === "python") {
        languageSyntaxSelect.value = "python";
        selectCatalogLanguage("python");
    } else if (modeParam === "js") {
        languageSyntaxSelect.value = "javascript";
        selectCatalogLanguage("javascript");
    } else {
        setMode("web");
    }

    renderSavedProjects();
});
