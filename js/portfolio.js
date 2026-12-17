/* =========================================================
   TECHSPACE PORTFOLIO & PROFESSIONAL RESUME BUILDER
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const { Store, escapeHtml, showToast } = window.Techspace;
    const techs = window.TECHSPACE_TECHS || [];
    const root = document.getElementById("portfolioRoot");

    function getResumeState() {
        const state = Store.get();
        const r = Object.assign({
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
            customSkills: ""
        }, state.resume || {});
        return { state, r };
    }

    function render() {
        const { state, r } = getResumeState();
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
            techs: (p.mode || "web").toUpperCase(),
            desc: `Interactive ${(p.mode || "web").toUpperCase()} build created in Techspace Coding Playground.`,
            link: "playground.html"
        }));
        const allProjects = [...(r.customProjects || []), ...savedBuilds];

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
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Headline / Role</span>
                            <input type="text" id="resHeadline" class="input" style="width:100%;" value="${escapeHtml(r.headline)}" placeholder="e.g., Full-Stack Developer | B.Tech CSE">
                        </label>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Email</span>
                            <input type="email" id="resEmail" class="input" style="width:100%;" value="${escapeHtml(r.email)}" placeholder="you@example.com">
                        </label>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Location</span>
                            <input type="text" id="resLocation" class="input" style="width:100%;" value="${escapeHtml(r.location)}" placeholder="e.g., Guntur, India">
                        </label>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">GitHub URL</span>
                            <input type="url" id="resGithub" class="input" style="width:100%;" value="${escapeHtml(r.github)}" placeholder="https://github.com/username">
                        </label>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">LinkedIn URL</span>
                            <input type="url" id="resLinkedin" class="input" style="width:100%;" value="${escapeHtml(r.linkedin)}" placeholder="https://linkedin.com/in/username">
                        </label>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Professional Summary</span>
                            <textarea id="resSummary" class="textarea" rows="3" style="width:100%;" placeholder="2-3 concise lines about your strengths and engineering focus...">${escapeHtml(r.summary)}</textarea>
                        </label>
                        <label>
                            <span style="display:block; font-size:0.82rem; font-weight:600; margin-bottom:4px;">Additional Skills (comma-separated)</span>
                            <input type="text" id="resSkills" class="input" style="width:100%;" value="${escapeHtml(r.customSkills)}" placeholder="React, Node.js, Git, Docker, SQL">
                        </label>
                        <button type="submit" class="btn btn-primary btn-sm">Save Resume Info</button>
                    </form>

                    <hr style="border:none; border-top:1px solid var(--border); margin:12px 0;">

                    <!-- Add Education -->
                    <form id="addEduForm" class="resume-form-group">
                        <strong style="font-size:0.9rem;">Add Education</strong>
                        <input type="text" id="eduDegree" class="input" placeholder="Degree (e.g., B.Tech Computer Science)" required>
                        <input type="text" id="eduSchool" class="input" placeholder="Institution / University" required>
                        <div class="flex-gap">
                            <input type="text" id="eduYears" class="input" style="flex:1;" placeholder="2023 – 2027" required>
                            <input type="text" id="eduGrade" class="input" style="flex:1;" placeholder="CGPA: 8.8">
                        </div>
                        <button type="submit" class="btn btn-secondary btn-sm">+ Add Education</button>
                    </form>

                    <hr style="border:none; border-top:1px solid var(--border); margin:12px 0;">

                    <!-- Add Experience / Internship -->
                    <form id="addExpForm" class="resume-form-group">
                        <strong style="font-size:0.9rem;">Add Experience / Internship</strong>
                        <input type="text" id="expRole" class="input" placeholder="Role (e.g., Web Dev Intern)" required>
                        <input type="text" id="expOrg" class="input" placeholder="Organization" required>
                        <input type="text" id="expDuration" class="input" placeholder="May 2026 – Jul 2026" required>
                        <textarea id="expNotes" class="textarea" rows="2" placeholder="Key achievements (1 per line)"></textarea>
                        <button type="submit" class="btn btn-secondary btn-sm">+ Add Experience</button>
                    </form>

                    <hr style="border:none; border-top:1px solid var(--border); margin:12px 0;">

                    <!-- Add Custom Project -->
                    <form id="addProjForm" class="resume-form-group">
                        <strong style="font-size:0.9rem;">Add Portfolio Project</strong>
                        <input type="text" id="projTitle" class="input" placeholder="Project Title" required>
                        <input type="text" id="projTechs" class="input" placeholder="Tech Stack (e.g., React, FastAPI, SQL)" required>
                        <textarea id="projDesc" class="textarea" rows="2" placeholder="What you built and measurable impact..." required></textarea>
                        <input type="url" id="projLink" class="input" placeholder="GitHub or Live URL (optional)">
                        <button type="submit" class="btn btn-secondary btn-sm">+ Add Project</button>
                    </form>
                </aside>

                <!-- Right: Printable Professional Resume Sheet -->
                <article class="resume-sheet" aria-label="Professional Resume Preview">
                    <header class="resume-header">
                        <h2 class="resume-name">${escapeHtml(state.profile.name || "Your Name")}</h2>
                        <div class="resume-headline">${escapeHtml(r.headline || "Software Developer")}</div>
                        <div class="resume-contacts">
                            ${r.email ? `<span>&#9993; <a href="mailto:${escapeHtml(r.email)}">${escapeHtml(r.email)}</a></span>` : ""}
                            ${r.location ? `<span>&#128205; ${escapeHtml(r.location)}</span>` : ""}
                            ${r.github ? `<span>GitHub: <a href="${escapeHtml(r.github)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.github.replace(/^https?:\/\//, ""))}</a></span>` : ""}
                            ${r.linkedin ? `<span>LinkedIn: <a href="${escapeHtml(r.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.linkedin.replace(/^https?:\/\//, ""))}</a></span>` : ""}
                            ${!r.email && !r.location && !r.github ? `<span class="text-muted">Add your email, location, and GitHub link in the editor on the left.</span>` : ""}
                        </div>
                    </header>

                    <!-- Summary -->
                    <section class="resume-section">
                        <h3 class="resume-section-title">Professional Summary</h3>
                        <p style="color:var(--text-secondary); font-size:0.95rem;">
                            ${escapeHtml(r.summary || "Motivated software engineering learner building strong fundamentals across programming, full-stack web development, databases, and applied AI through hands-on Techspace curricula and projects.")}
                        </p>
                    </section>

                    <!-- Technical Skills -->
                    <section class="resume-section">
                        <h3 class="resume-section-title">Technical Skills</h3>
                        ${(verifiedSkillNames.length || customSkillList.length) ? `
                            <div class="flex-gap">
                                ${customSkillList.map(sk => `<span class="badge badge-neutral">${escapeHtml(sk)}</span>`).join("")}
                                ${verifiedSkillNames.map(sk => `<span class="badge badge-primary">&#10003; ${escapeHtml(sk)}</span>`).join("")}
                            </div>
                        ` : `<p class="text-muted" style="font-size:0.9rem;">Complete courses on Techspace or add skills in the editor to populate your technical skills.</p>`}
                    </section>

                    <!-- Education -->
                    <section class="resume-section">
                        <h3 class="resume-section-title">Education</h3>
                        ${(r.education && r.education.length) ? r.education.map((edu, idx) => `
                            <div class="resume-item">
                                <div class="resume-item-head">
                                    <span class="resume-item-title">${escapeHtml(edu.degree)} — ${escapeHtml(edu.school)}</span>
                                    <span class="resume-item-meta">${escapeHtml(edu.years)}${edu.grade ? ` · ${escapeHtml(edu.grade)}` : ""} <button type="button" class="btn btn-ghost btn-sm no-print del-edu" data-idx="${idx}" style="padding:2px 6px; color:var(--danger);">Remove</button></span>
                                </div>
                            </div>
                        `).join("") : `<p class="text-muted" style="font-size:0.9rem;">No education entries added yet.</p>`}
                    </section>

                    <!-- Experience -->
                    ${(r.experience && r.experience.length) ? `
                        <section class="resume-section">
                            <h3 class="resume-section-title">Experience &amp; Internships</h3>
                            ${r.experience.map((exp, idx) => `
                                <div class="resume-item">
                                    <div class="resume-item-head">
                                        <span class="resume-item-title">${escapeHtml(exp.role)} · ${escapeHtml(exp.org)}</span>
                                        <span class="resume-item-meta">${escapeHtml(exp.duration)} <button type="button" class="btn btn-ghost btn-sm no-print del-exp" data-idx="${idx}" style="padding:2px 6px; color:var(--danger);">Remove</button></span>
                                    </div>
                                    ${exp.bullets && exp.bullets.length ? `<ul>${exp.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
                                </div>
                            `).join("")}
                        </section>
                    ` : ""}

                    <!-- Projects -->
                    <section class="resume-section">
                        <h3 class="resume-section-title">Projects (${allProjects.length})</h3>
                        ${allProjects.length ? allProjects.map((p, idx) => {
                            const isCustom = idx < (r.customProjects || []).length;
                            return `
                                <div class="resume-item">
                                    <div class="resume-item-head">
                                        <span class="resume-item-title">${escapeHtml(p.title)} ${p.techs ? `<span class="badge badge-neutral" style="margin-left:6px;">${escapeHtml(p.techs)}</span>` : ""}</span>
                                        <span class="resume-item-meta">
                                            ${p.link ? `<a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);">View &nearr;</a>` : ""}
                                            ${isCustom ? `<button type="button" class="btn btn-ghost btn-sm no-print del-proj" data-idx="${idx}" style="padding:2px 6px; color:var(--danger);">Remove</button>` : ""}
                                        </span>
                                    </div>
                                    <p>${escapeHtml(p.desc)}</p>
                                </div>
                            `;
                        }).join("") : `<p class="text-muted" style="font-size:0.9rem;">Add projects in the left panel or save builds in the Coding Playground.</p>`}
                    </section>

                    <!-- Techspace Verified Activity & Achievements -->
                    <section class="resume-section">
                        <h3 class="resume-section-title">Techspace Learning Highlights &amp; Achievements</h3>
                        <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:8px;">
                            Recorded local progress: <strong>${activeTechs.length}</strong> courses started &middot; <strong>${totalDone}</strong> lessons completed &middot; <strong>${streak}</strong>-day streak.
                        </p>
                        ${badges.length ? `
                            <div class="flex-gap">
                                ${badges.map(b => `<span class="badge badge-beginner">&#127942; ${escapeHtml(b.title)}</span>`).join("")}
                            </div>
                        ` : `<p class="text-muted" style="font-size:0.88rem;">Complete lessons on Techspace to earn verified milestone badges.</p>`}
                    </section>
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
                summary: document.getElementById("resSummary").value.trim(),
                customSkills: document.getElementById("resSkills").value.trim()
            });
            showToast("Resume details saved.");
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
            showToast("Experience added.");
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
    }

    document.getElementById("loadSampleResumeBtn").addEventListener("click", () => {
        Store.setProfile({ name: "Rohith Chettupalli" });
        Store.setResume({
            headline: "Full-Stack Developer & Computer Science Student",
            email: "teamtechspace2026@gmail.com",
            location: "Guntur, Andhra Pradesh, India",
            github: "https://github.com/rohithchettupalli-tech/TECHSPACE",
            linkedin: "https://linkedin.com/in/rohithchettupalli",
            summary: "Computer Science student focused on building accessible full-stack web apps, clean REST APIs, and AI-assisted developer tooling with JavaScript, Python, SQL, and Docker.",
            customSkills: "HTML5, CSS3, JavaScript (ES6+), Python 3, React.js, Node.js, Express, SQL, Git & GitHub, Docker",
            education: [{ degree: "B.Tech in Computer Science & Engineering", school: "Engineering College, Andhra Pradesh", years: "2023 – 2027", grade: "CGPA: 8.7" }],
            experience: [{ role: "Software Development Project Lead", org: "Techspace EdTech Platform", duration: "2026 – Present", bullets: ["Designed a progressive 90-technology learning portal with interactive playground and career roadmaps.", "Built a secure Node.js Express AI proxy protecting API keys with rate limiting and CORS."] }],
            customProjects: [{ title: "Techspace Interactive EdTech Platform", techs: "HTML, CSS, JavaScript, Node.js", desc: "Built a modular learning platform with 90 technology courses, Pyodide Python sandbox, and local progress tracking.", link: "https://github.com/rohithchettupalli-tech/TECHSPACE" }]
        });
        showToast("Loaded customizable sample resume template.");
        render();
    });

    document.getElementById("printPortfolioBtn").addEventListener("click", () => window.print());

    render();
});
