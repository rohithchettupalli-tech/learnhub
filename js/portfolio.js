/* =========================================================
   TECHSPACE PORTFOLIO & ATS-GRADE PROFESSIONAL RESUME BUILDER
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { Store, escapeHtml, showToast } = window.Techspace;
    const techs = window.TECHSPACE_TECHS || [];
    const root = document.getElementById("portfolioRoot");
    const templateSelect = document.getElementById("resumeTemplateSelect");

    function getResumeState() {
        const state = Store.get();
        const r = Object.assign({
            templateStyle: "modern",
            headline: state.profile.targetRole || "Full-Stack Developer",
            email: "",
            location: "",
            github: "",
            linkedin: "",
            website: "",
            summary: state.profile.bio || "",
            education: [],
            experience: [],
            customProjects: [],
            certifications: [],
            customSkills: ""
        }, state.resume || {});
        return { state, r };
    }

    function render() {
        const { state, r } = getResumeState();
        if (templateSelect && r.templateStyle) {
            templateSelect.value = r.templateStyle;
        }

        const totalDone = Store.getTotalCompletedCount();
        const streak = Store.getStreak();
        const badges = Store.getBadges().filter(b => b.unlocked);

        const activeTechs = state.enrolledCourses.map(cid => {
            const tech = techs.find(t => t.id === cid) || { id: cid, name: cid, category: "Course" };
            const prog = Store.getCourseProgress(cid);
            return { tech, prog };
        });

        const customSkillList = (r.customSkills || "")
            .split(",")
            .map(s => s.trim())
            .filter(Boolean);

        const verifiedSkillNames = activeTechs.map(x => `${x.tech.name} (${x.prog.pct}%)`);
        const savedBuilds = (state.playgroundProjects || []).map(p => ({
            title: p.name,
            techs: (p.langName || p.mode || "web").toUpperCase(),
            desc: `Built and tested an interactive ${(p.langName || p.mode || "web")} project inside the Techspace Coding Playground.`,
            link: "playground.html"
        }));
        const allProjects = [...(r.customProjects || []), ...savedBuilds];
        const sheetClass = r.templateStyle === "classic" ? "resume-sheet template-classic" : "resume-sheet template-modern";

        root.innerHTML = `
            <div class="resume-layout">
                <!-- Left: Resume Editor Panel (hidden when printing) -->
                <aside class="card no-print" aria-label="Edit Resume Details">
                    <div class="flex-between">
                        <h2 class="card-title">Edit Resume Details</h2>
                        <span class="badge badge-neutral">Auto-Saved Locally</span>
                    </div>

                    <form id="resumeMetaForm" class="resume-form-group">
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Full Name</span>
                            <input type="text" id="resName" class="input" style="width:100%;" value="${escapeHtml(state.profile.name)}" placeholder="e.g., Rohith Chettupalli">
                        </label>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Headline / Target Role</span>
                            <input type="text" id="resHeadline" class="input" style="width:100%;" value="${escapeHtml(r.headline)}" placeholder="e.g., Full-Stack Developer | B.Tech CSE">
                        </label>
                        <div class="flex-gap">
                            <label style="flex:1;">
                                <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Email</span>
                                <input type="email" id="resEmail" class="input" style="width:100%;" value="${escapeHtml(r.email)}" placeholder="teamtechspace2026@gmail.com">
                            </label>
                            <label style="flex:1;">
                                <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Location</span>
                                <input type="text" id="resLocation" class="input" style="width:100%;" value="${escapeHtml(r.location)}" placeholder="Guntur, India">
                            </label>
                        </div>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">GitHub URL</span>
                            <input type="url" id="resGithub" class="input" style="width:100%;" value="${escapeHtml(r.github)}" placeholder="https://github.com/username">
                        </label>
                        <div class="flex-gap">
                            <label style="flex:1;">
                                <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">LinkedIn URL</span>
                                <input type="url" id="resLinkedin" class="input" style="width:100%;" value="${escapeHtml(r.linkedin)}" placeholder="https://linkedin.com/in/username">
                            </label>
                            <label style="flex:1;">
                                <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Website / Portfolio</span>
                                <input type="url" id="resWebsite" class="input" style="width:100%;" value="${escapeHtml(r.website)}" placeholder="https://yoursite.dev">
                            </label>
                        </div>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Professional Summary</span>
                            <textarea id="resSummary" class="textarea" rows="3" style="width:100%;" placeholder="2-3 concise lines highlighting technical strengths and measurable outcomes...">${escapeHtml(r.summary)}</textarea>
                        </label>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Technical Skills (comma-separated)</span>
                            <input type="text" id="resSkills" class="input" style="width:100%;" value="${escapeHtml(r.customSkills)}" placeholder="Python 3, JavaScript, React, Node.js, SQL, Docker">
                        </label>
                        <button type="submit" class="btn btn-primary btn-sm">Save Header &amp; Summary</button>
                    </form>

                    <hr style="border:none; border-top:1px solid var(--border); margin:12px 0;">

                    <!-- Add Experience -->
                    <form id="addExpForm" class="resume-form-group">
                        <strong style="font-size:0.9rem;">Add Experience / Internship</strong>
                        <input type="text" id="expRole" class="input" placeholder="Role (e.g., Full-Stack Intern)" required>
                        <input type="text" id="expOrg" class="input" placeholder="Organization / Company" required>
                        <input type="text" id="expDuration" class="input" placeholder="May 2026 – Jul 2026" required>
                        <textarea id="expNotes" class="textarea" rows="2" placeholder="Action bullets (1 per line): Built..., Improved... by 35%"></textarea>
                        <button type="submit" class="btn btn-secondary btn-sm">+ Add Experience</button>
                    </form>

                    <hr style="border:none; border-top:1px solid var(--border); margin:12px 0;">

                    <!-- Add Project -->
                    <form id="addProjForm" class="resume-form-group">
                        <strong style="font-size:0.9rem;">Add Featured Project</strong>
                        <input type="text" id="projTitle" class="input" placeholder="Project Title" required>
                        <input type="text" id="projTechs" class="input" placeholder="Tech Stack (React, FastAPI, PostgreSQL)" required>
                        <textarea id="projDesc" class="textarea" rows="2" placeholder="What you built, problem solved, and measurable result..." required></textarea>
                        <input type="url" id="projLink" class="input" placeholder="GitHub / Live URL (optional)">
                        <button type="submit" class="btn btn-secondary btn-sm">+ Add Project</button>
                    </form>

                    <hr style="border:none; border-top:1px solid var(--border); margin:12px 0;">

                    <!-- Add Education -->
                    <form id="addEduForm" class="resume-form-group">
                        <strong style="font-size:0.9rem;">Add Education</strong>
                        <input type="text" id="eduDegree" class="input" placeholder="Degree (e.g., B.Tech Computer Science)" required>
                        <input type="text" id="eduSchool" class="input" placeholder="Institution / University" required>
                        <div class="flex-gap">
                            <input type="text" id="eduYears" class="input" style="flex:1;" placeholder="2023 – 2027" required>
                            <input type="text" id="eduGrade" class="input" style="flex:1;" placeholder="CGPA: 8.8/10">
                        </div>
                        <button type="submit" class="btn btn-secondary btn-sm">+ Add Education</button>
                    </form>

                    <hr style="border:none; border-top:1px solid var(--border); margin:12px 0;">

                    <!-- Add Certification / Achievement -->
                    <form id="addCertForm" class="resume-form-group">
                        <strong style="font-size:0.9rem;">Add Certification / Achievement</strong>
                        <input type="text" id="certTitle" class="input" placeholder="e.g., AWS Cloud Practitioner / Hackathon Finalist" required>
                        <input type="text" id="certIssuer" class="input" placeholder="Issuer & Year (e.g., Amazon Web Services · 2026)" required>
                        <button type="submit" class="btn btn-secondary btn-sm">+ Add Certification</button>
                    </form>
                </aside>

                <!-- Right: Print-Ready White-Paper Professional Resume Sheet -->
                <article class="${sheetClass}" aria-label="Professional Resume Preview">
                    <header class="resume-header">
                        <h2 class="resume-name">${escapeHtml(state.profile.name || "Your Full Name")}</h2>
                        <div class="resume-headline">${escapeHtml(r.headline || "Software Engineer")}</div>
                        <div class="resume-contacts">
                            ${r.email ? `<span><a href="mailto:${escapeHtml(r.email)}">${escapeHtml(r.email)}</a></span>` : ""}
                            ${r.location ? `<span>${escapeHtml(r.location)}</span>` : ""}
                            ${r.github ? `<span>GitHub: <a href="${escapeHtml(r.github)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.github.replace(/^https?:\/\//, ""))}</a></span>` : ""}
                            ${r.linkedin ? `<span>LinkedIn: <a href="${escapeHtml(r.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.linkedin.replace(/^https?:\/\//, ""))}</a></span>` : ""}
                            ${r.website ? `<span>Portfolio: <a href="${escapeHtml(r.website)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.website.replace(/^https?:\/\//, ""))}</a></span>` : ""}
                            ${!r.email && !r.location && !r.github ? `<span class="resume-muted">Enter your email, location, GitHub, and LinkedIn in the editor panel (left) or click "Fill Sample Template".</span>` : ""}
                        </div>
                    </header>

                    <!-- Professional Summary -->
                    <section class="resume-section">
                        <h3 class="resume-section-title">Professional Summary</h3>
                        <p class="resume-summary-text">
                            ${escapeHtml(r.summary || "Computer Science & Engineering learner focused on building clean, responsive web applications, maintainable REST APIs, and practical AI/data tooling.")}
                        </p>
                    </section>

                    <!-- Technical Skills -->
                    <section class="resume-section">
                        <h3 class="resume-section-title">Technical Skills</h3>
                        ${(customSkillList.length || verifiedSkillNames.length) ? `
                            ${customSkillList.length ? `
                                <div class="resume-skills-row">
                                    <strong>Core Stack:</strong>
                                    ${r.templateStyle === "classic"
                                        ? escapeHtml(customSkillList.join(" • "))
                                        : customSkillList.map(sk => `<span class="resume-skill-pill">${escapeHtml(sk)}</span>`).join("")}
                                </div>
                            ` : ""}
                            ${verifiedSkillNames.length ? `
                                <div class="resume-skills-row">
                                    <strong>Techspace Verified Coursework:</strong> ${escapeHtml(verifiedSkillNames.join(" • "))}
                                </div>
                            ` : ""}
                        ` : `<p class="resume-muted">Add technical skills on the left or complete Techspace course modules to list skills here.</p>`}
                    </section>

                    <!-- Experience & Internships -->
                    ${(r.experience && r.experience.length) ? `
                        <section class="resume-section">
                            <h3 class="resume-section-title">Experience &amp; Leadership</h3>
                            ${r.experience.map((exp, idx) => `
                                <div class="resume-item">
                                    <div class="resume-item-head">
                                        <span class="resume-item-title">${escapeHtml(exp.role)} <span class="resume-item-sub">— ${escapeHtml(exp.org)}</span></span>
                                        <span class="resume-item-meta">${escapeHtml(exp.duration)} <button type="button" class="resume-del-btn no-print del-exp" data-idx="${idx}">Remove</button></span>
                                    </div>
                                    ${exp.bullets && exp.bullets.length ? `<ul>${exp.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
                                </div>
                            `).join("")}
                        </section>
                    ` : ""}

                    <!-- Projects -->
                    <section class="resume-section">
                        <h3 class="resume-section-title">Technical Projects</h3>
                        ${allProjects.length ? allProjects.map((p, idx) => {
                            const isCustom = idx < (r.customProjects || []).length;
                            return `
                                <div class="resume-item">
                                    <div class="resume-item-head">
                                        <span class="resume-item-title">${escapeHtml(p.title)}${p.techs ? ` <span class="resume-item-sub">| ${escapeHtml(p.techs)}</span>` : ""}</span>
                                        <span class="resume-item-meta">
                                            ${p.link ? `<a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer" style="color:#1d4ed8;">Source / Demo &nearr;</a>` : ""}
                                            ${isCustom ? `<button type="button" class="resume-del-btn no-print del-proj" data-idx="${idx}">Remove</button>` : ""}
                                        </span>
                                    </div>
                                    <p>${escapeHtml(p.desc)}</p>
                                </div>
                            `;
                        }).join("") : `<p class="resume-muted">Add featured engineering projects on the left or save interactive builds from the Coding Playground.</p>`}
                    </section>

                    <!-- Education -->
                    <section class="resume-section">
                        <h3 class="resume-section-title">Education</h3>
                        ${(r.education && r.education.length) ? r.education.map((edu, idx) => `
                            <div class="resume-item">
                                <div class="resume-item-head">
                                    <span class="resume-item-title">${escapeHtml(edu.degree)} <span class="resume-item-sub">— ${escapeHtml(edu.school)}</span></span>
                                    <span class="resume-item-meta">${escapeHtml(edu.years)}${edu.grade ? ` · ${escapeHtml(edu.grade)}` : ""} <button type="button" class="resume-del-btn no-print del-edu" data-idx="${idx}">Remove</button></span>
                                </div>
                            </div>
                        `).join("") : `<p class="resume-muted">Add your degree, college/university, and graduation years in the left editor.</p>`}
                    </section>

                    <!-- Certifications & Verified Achievements -->
                    ${((r.certifications && r.certifications.length) || totalDone > 0 || badges.length > 0) ? `
                        <section class="resume-section">
                            <h3 class="resume-section-title">Certifications &amp; Achievements</h3>
                            <ul style="margin:0; padding-left:18px; font-size:0.89rem; color:#1e293b;">
                                ${(r.certifications || []).map((cert, idx) => `
                                    <li><strong>${escapeHtml(cert.title)}</strong> — ${escapeHtml(cert.issuer)} <button type="button" class="resume-del-btn no-print del-cert" data-idx="${idx}">Remove</button></li>
                                `).join("")}
                                ${totalDone > 0 ? `<li>Completed <strong>${totalDone}</strong> hands-on lessons across <strong>${activeTechs.length}</strong> technologies on Techspace (${streak}-day learning streak).</li>` : ""}
                                ${badges.map(b => `<li>Earned Techspace Milestone Badge: <strong>${escapeHtml(b.title)}</strong>.</li>`).join("")}
                            </ul>
                        </section>
                    ` : ""}
                </article>
            </div>
        `;

        document.getElementById("resumeMetaForm").addEventListener("submit", e => {
            e.preventDefault();
            Store.setProfile({ name: document.getElementById("resName").value.trim() });
            Store.setResume({
                headline: document.getElementById("resHeadline").value.trim(),
                email: document.getElementById("resEmail").value.trim(),
                location: document.getElementById("resLocation").value.trim(),
                github: document.getElementById("resGithub").value.trim(),
                linkedin: document.getElementById("resLinkedin").value.trim(),
                website: document.getElementById("resWebsite").value.trim(),
                summary: document.getElementById("resSummary").value.trim(),
                customSkills: document.getElementById("resSkills").value.trim()
            });
            showToast("Resume header & summary saved.");
            render();
        });

        document.getElementById("addExpForm").addEventListener("submit", e => {
            e.preventDefault();
            const list = [...(r.experience || [])];
            const bullets = document.getElementById("expNotes").value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
            list.push({
                role: document.getElementById("expRole").value.trim(),
                org: document.getElementById("expOrg").value.trim(),
                duration: document.getElementById("expDuration").value.trim(),
                bullets
            });
            Store.setResume({ experience: list });
            showToast("Experience entry added.");
            render();
        });

        document.getElementById("addProjForm").addEventListener("submit", e => {
            e.preventDefault();
            const list = [...(r.customProjects || [])];
            list.unshift({
                title: document.getElementById("projTitle").value.trim(),
                techs: document.getElementById("projTechs").value.trim(),
                desc: document.getElementById("projDesc").value.trim(),
                link: document.getElementById("projLink").value.trim()
            });
            Store.setResume({ customProjects: list });
            showToast("Project added to resume.");
            render();
        });

        document.getElementById("addEduForm").addEventListener("submit", e => {
            e.preventDefault();
            const list = [...(r.education || [])];
            list.push({
                degree: document.getElementById("eduDegree").value.trim(),
                school: document.getElementById("eduSchool").value.trim(),
                years: document.getElementById("eduYears").value.trim(),
                grade: document.getElementById("eduGrade").value.trim()
            });
            Store.setResume({ education: list });
            showToast("Education added.");
            render();
        });

        document.getElementById("addCertForm").addEventListener("submit", e => {
            e.preventDefault();
            const list = [...(r.certifications || [])];
            list.push({
                title: document.getElementById("certTitle").value.trim(),
                issuer: document.getElementById("certIssuer").value.trim()
            });
            Store.setResume({ certifications: list });
            showToast("Certification added.");
            render();
        });

        root.querySelectorAll(".del-edu").forEach(b => b.addEventListener("click", () => {
            const list = [...(r.education || [])];
            list.splice(Number(b.dataset.idx), 1);
            Store.setResume({ education: list });
            render();
        }));
        root.querySelectorAll(".del-exp").forEach(b => b.addEventListener("click", () => {
            const list = [...(r.experience || [])];
            list.splice(Number(b.dataset.idx), 1);
            Store.setResume({ experience: list });
            render();
        }));
        root.querySelectorAll(".del-proj").forEach(b => b.addEventListener("click", () => {
            const list = [...(r.customProjects || [])];
            list.splice(Number(b.dataset.idx), 1);
            Store.setResume({ customProjects: list });
            render();
        }));
        root.querySelectorAll(".del-cert").forEach(b => b.addEventListener("click", () => {
            const list = [...(r.certifications || [])];
            list.splice(Number(b.dataset.idx), 1);
            Store.setResume({ certifications: list });
            render();
        }));
    }

    if (templateSelect) {
        templateSelect.addEventListener("change", () => {
            Store.setResume({ templateStyle: templateSelect.value });
            render();
        });
    }

    document.getElementById("loadSampleResumeBtn").addEventListener("click", () => {
        Store.setProfile({ name: "Rohith Chettupalli" });
        Store.setResume({
            headline: "Full-Stack Developer & Computer Science Student",
            email: "teamtechspace2026@gmail.com",
            location: "Guntur, Andhra Pradesh, India",
            github: "https://github.com/rohithchettupalli-tech/TECHSPACE",
            linkedin: "https://linkedin.com/in/rohithchettupalli",
            website: "https://rohithchettupalli-tech.github.io/TECHSPACE/",
            summary: "Computer Science student specializing in accessible full-stack web engineering, RESTful APIs, and AI-assisted EdTech tooling across Python, JavaScript/React, Node.js, SQL, and Docker.",
            customSkills: "Python 3, JavaScript (ES6+), TypeScript, React.js, Node.js, Express, HTML5, CSS3, SQL & PostgreSQL, Git & GitHub, Docker",
            education: [
                { degree: "B.Tech in Computer Science & Engineering", school: "Engineering College, Andhra Pradesh", years: "2023 – 2027", grade: "CGPA: 8.7 / 10" }
            ],
            experience: [
                {
                    role: "Lead Full-Stack Developer",
                    org: "Techspace Learning Platform",
                    duration: "2026 – Present",
                    bullets: [
                        "Architected a 90-technology progressive curriculum engine featuring 15-module structured lessons, interactive quizzes, and persistent learner progress.",
                        "Built a sandboxed multi-language Coding Playground with Web Worker isolation, Pyodide Python WebAssembly execution, and an integrated AI error debugger.",
                        "Implemented a Node.js + Express AI tutor backend with rate-limiting and zero frontend secret exposure."
                    ]
                }
            ],
            customProjects: [
                {
                    title: "Techspace Interactive EdTech Platform",
                    techs: "HTML5, CSS3, JavaScript, Node.js, Pyodide",
                    desc: "Designed and shipped an interactive developer education platform covering 90 technologies, career roadmaps, and ATS resume generation.",
                    link: "https://github.com/rohithchettupalli-tech/TECHSPACE"
                }
            ],
            certifications: [
                { title: "Full-Stack Web Engineering & REST API Architecture", issuer: "Techspace Curriculum Showcase · 2026" }
            ]
        });
        showToast("Loaded customizable sample developer resume.");
        render();
    });

    document.getElementById("clearResumeBtn").addEventListener("click", () => {
        if (!confirm("Clear your custom resume entries? Your course progress stays intact.")) return;
        Store.setResume({
            headline: "", email: "", location: "", github: "", linkedin: "", website: "",
            summary: "", customSkills: "", education: [], experience: [], customProjects: [], certifications: []
        });
        showToast("Cleared custom resume fields.");
        render();
    });

    document.getElementById("printPortfolioBtn").addEventListener("click", () => {
        window.print();
    });

    render();
});
