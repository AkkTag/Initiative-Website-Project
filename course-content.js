// =========================================================
// COURSE CONTENT — the lesson reader
// =========================================================
// Builds the unit/lesson navigation from course-data.js, renders lessons
// from lessons/unitN.js, keeps the URL in sync (?lesson=1.3) and drives the
// section tabs, the vocabulary sidebar and the mobile contents drawer.
//
// Globals kept for the other scripts (mascot.js, progress.js, celebrations.js):
//   loadLesson(unitName, lessonIndex)  closeLessonSidebar()
//   window.currentUnit  window.currentLessonName
// Dispatches "lesson:loaded" { unit, lesson, index } and "course:nav-built".

(function () {
    "use strict";

    const LAST_LESSON_KEY = "constarration.lastLesson";
    const MOBILE_QUERY = window.matchMedia("(max-width: 1023px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const esc = window.Site?.escapeHTML || (text => String(text));

    const unitNames = Object.keys(courseData);

    const sidebar = document.getElementById("course-sidebar");
    const unitList = document.getElementById("unit-list");
    const backdrop = document.querySelector(".drawer-backdrop");
    const contentsToggle = document.querySelector(".contents-toggle");
    const sticky = document.querySelector(".lesson-top-sticky");
    const unitTitle = document.getElementById("unit-title");
    const lessonTitle = document.getElementById("lesson-box");
    const lessonBody = document.getElementById("lesson-body");
    const tabs = [...document.querySelectorAll(".lesson-tabs .tab")];
    const pagerPrev = document.querySelector(".pager-prev");
    const pagerNext = document.querySelector(".pager-next");

    // ---------------------------------------------------------
    // URLs: lessons are addressed by their code, e.g. ?lesson=1.3
    // ---------------------------------------------------------

    const lessonCode = name => name.split(" ")[0];

    function lessonHref(unitName, index) {
        const code = lessonCode(courseData[unitName].lessons[index]);
        return `course_content.html?lesson=${encodeURIComponent(code)}`;
    }

    function findLessonByCode(code) {
        if (!code) return null;
        for (const unitName of unitNames) {
            const index = courseData[unitName].lessons.findIndex(name => lessonCode(name) === code);
            if (index !== -1) return { unitName, index };
        }
        return null;
    }

    function readStoredLesson() {
        try { return localStorage.getItem(LAST_LESSON_KEY); } catch (_) { return null; }
    }

    function storeLesson(code) {
        try { localStorage.setItem(LAST_LESSON_KEY, code); } catch (_) { /* storage unavailable */ }
    }

    function neighbour(unitName, index, step) {
        const lessons = courseData[unitName].lessons;
        const target = index + step;
        if (target >= 0 && target < lessons.length) return { unitName, index: target };
        const u = unitNames.indexOf(unitName) + step;
        const otherUnit = unitNames[u];
        if (!otherUnit || !courseData[otherUnit].lessons.length) return null;
        return { unitName: otherUnit, index: step > 0 ? 0 : courseData[otherUnit].lessons.length - 1 };
    }

    // ---------------------------------------------------------
    // Navigation (accordion of units → lessons)
    // ---------------------------------------------------------

    function buildNav() {
        const fragment = document.createDocumentFragment();

        unitNames.forEach((unitName, u) => {
            const unit = courseData[unitName];
            const listId = `unit-${u}-lessons`;

            const group = document.createElement("section");
            group.className = "unit-group";
            group.dataset.unit = unitName;

            group.innerHTML = `
                <h3 class="unit-heading">
                    <button type="button" class="unit" data-unit="${esc(unitName)}" aria-expanded="false" aria-controls="${listId}">
                        <span class="unit-label">
                            <span class="unit-name">${esc(unitName)}</span>
                            <span class="unit-sub">${esc(unit.title)}</span>
                        </span>
                        <span class="unit-count" aria-label="lessons completed"></span>
                        <i class="fas fa-chevron-down unit-chevron" aria-hidden="true"></i>
                        <span class="unit-bar" aria-hidden="true"></span>
                    </button>
                </h3>
                <div class="lesson-list-wrap" id="${listId}" inert>
                    <ul class="lesson-list" role="list">
                        ${unit.lessons.map((lesson, i) => `
                            <li>
                                <a class="lesson" href="${lessonHref(unitName, i)}" data-unit="${esc(unitName)}" data-lesson="${esc(lesson)}" data-index="${i}">
                                    <span class="lesson-name">${esc(lesson)}</span><span class="sr-only lesson-state"></span>
                                </a>
                            </li>`).join("")}
                        <li>
                            <button type="button" class="lesson lesson-unit-test" data-unit="${esc(unitName)}">Unit test</button>
                        </li>
                    </ul>
                </div>`;

            fragment.appendChild(group);
        });

        unitList.replaceChildren(fragment);
        document.dispatchEvent(new CustomEvent("course:nav-built"));
    }

    function setUnitOpen(group, open) {
        if (!group) return;
        group.classList.toggle("is-open", open);
        group.querySelector(".unit").setAttribute("aria-expanded", String(open));
        group.querySelector(".lesson-list-wrap").inert = !open;
    }

    function groupFor(unitName) {
        return [...unitList.querySelectorAll(".unit-group")].find(g => g.dataset.unit === unitName) || null;
    }

    unitList.addEventListener("click", event => {
        const unitButton = event.target.closest(".unit");
        if (unitButton) {
            const group = unitButton.closest(".unit-group");
            setUnitOpen(group, !group.classList.contains("is-open"));
            return;
        }

        const testButton = event.target.closest(".lesson-unit-test");
        if (testButton) {
            if (testButton.classList.contains("is-locked")) {
                const message = testButton.dataset.unit === "Unit 0"
                    ? "This unit does not have a unit test."
                    : "The unit test for this unit is coming soon.";
                window.Site?.toast(message);
                return;
            }
            closeDrawer();
            window.UnitTest?.start(testButton.dataset.unit);
            return;
        }

        const link = event.target.closest("a.lesson");
        if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0) {
            event.preventDefault();
            loadLesson(link.dataset.unit, Number(link.dataset.index));
        }
    });

    function highlightActiveLesson() {
        unitList.querySelectorAll("a.lesson").forEach(link => {
            const active = link.dataset.unit === window.currentUnit && link.dataset.lesson === window.currentLessonName;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
        });
        unitList.querySelectorAll(".unit").forEach(button => {
            button.classList.toggle("active", button.dataset.unit === window.currentUnit);
        });
    }

    function revealActiveInNav() {
        const active = unitList.querySelector("a.lesson.active");
        if (!active) return;
        // Scroll only the sidebar (never the page), and only when the lesson is out of view.
        const top = active.offsetTop;
        const bottom = top + active.offsetHeight;
        if (top >= sidebar.scrollTop && bottom <= sidebar.scrollTop + sidebar.clientHeight) return;
        sidebar.scrollTo({ top: Math.max(0, top - sidebar.clientHeight / 2), behavior: "auto" });
    }

    // ---------------------------------------------------------
    // Mobile drawer
    // ---------------------------------------------------------

    function isDrawerMode() { return MOBILE_QUERY.matches; }

    function openDrawer() {
        if (!isDrawerMode()) return;
        sidebar.classList.add("is-open");
        backdrop.hidden = false;
        requestAnimationFrame(() => backdrop.classList.add("is-visible"));
        document.documentElement.classList.add("drawer-open");
        contentsToggle.setAttribute("aria-expanded", "true");
        revealActiveInNav();
        sidebar.querySelector(".sidebar-close")?.focus({ preventScroll: true });
    }

    function closeDrawer({ restoreFocus = false } = {}) {
        if (!sidebar.classList.contains("is-open")) return;
        sidebar.classList.remove("is-open");
        backdrop.classList.remove("is-visible");
        backdrop.hidden = true;
        document.documentElement.classList.remove("drawer-open");
        contentsToggle.setAttribute("aria-expanded", "false");
        if (restoreFocus) contentsToggle.focus({ preventScroll: true });
    }

    function syncDrawerMode() {
        // In drawer mode the closed sidebar is off-screen, so keep it out of the tab order.
        if (isDrawerMode()) {
            sidebar.inert = !sidebar.classList.contains("is-open");
        } else {
            closeDrawer();
            sidebar.inert = false;
        }
    }

    contentsToggle.addEventListener("click", () => {
        openDrawer();
        sidebar.inert = false;
    });

    document.querySelectorAll("[data-drawer-close]").forEach(el => {
        el.addEventListener("click", () => {
            closeDrawer({ restoreFocus: true });
            syncDrawerMode();
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
            closeDrawer({ restoreFocus: true });
            syncDrawerMode();
        }
    });

    MOBILE_QUERY.addEventListener("change", syncDrawerMode);

    // ---------------------------------------------------------
    // Sticky offset — keeps anchors and the vocab sidebar clear of
    // the pinned header + lesson header, whatever their height.
    // ---------------------------------------------------------

    function updateStickyOffset() {
        const headerPinned = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-sticky-h")) || 0;
        const offset = Math.round(headerPinned + sticky.getBoundingClientRect().height);
        document.documentElement.style.setProperty("--sticky-offset", `${offset}px`);
        return offset;
    }

    if ("ResizeObserver" in window) new ResizeObserver(updateStickyOffset).observe(sticky);
    window.addEventListener("resize", updateStickyOffset);

    // ---------------------------------------------------------
    // Rendering a lesson
    // ---------------------------------------------------------

    function buildVocabSidebar(vocabList) {
        const count = vocabList.length === 1 ? "1 Word" : `${vocabList.length} Words`;
        const header = `
            <div class="vocab-sidebar-header">
                <div class="vocab-sidebar-title-group">
                    <div class="vocab-sidebar-icon" aria-hidden="true"><i class="fas fa-book-bookmark"></i></div>
                    <div>
                        <h2 class="vocab-sidebar-title">Lesson Vocabulary</h2>
                        <span class="vocab-sidebar-subtitle">Key terms covered in this lesson</span>
                    </div>
                </div>
                <span class="vocab-count-badge">${count}</span>
            </div>`;

        if (!vocabList.length) {
            return `
                <aside class="lesson-vocab-sidebar empty" aria-label="Lesson vocabulary">
                    ${header}
                    <div class="vocab-empty-box">
                        <i class="fas fa-book-open" aria-hidden="true"></i>
                        <p>No new vocabulary terms introduced in this lesson.</p>
                    </div>
                </aside>`;
        }

        const cards = vocabList.map(item => `
            <li>
                <button type="button" class="vocab-summary-card" data-vocab-target="${item.id}">
                    <span class="vocab-summary-card-header">
                        <span class="vocab-label">Vocabulary</span>
                        <span class="vocab-jump-hint" aria-hidden="true"><i class="fas fa-location-arrow"></i></span>
                    </span>
                    <span class="vocab-summary-card-body">
                        <span class="vocab-term">${esc(item.term)}:</span>
                        <span class="vocab-summary-def">${esc(item.def)}</span>
                    </span>
                    <span class="sr-only">Jump to this term in the lesson</span>
                </button>
            </li>`).join("");

        return `
            <aside class="lesson-vocab-sidebar" aria-label="Lesson vocabulary">
                ${header}
                <ul class="vocab-cards-list" role="list">${cards}</ul>
            </aside>`;
    }

    function renderLessonContent(content, lessonName) {
        if (!content) {
            lessonBody.innerHTML = `
                <div class="lesson-layout-wrapper">
                    <div class="lesson-main-column">
                        <section id="content" class="lesson-section">
                            <h2>${esc(lessonName)}</h2>
                            <p>Lesson content coming soon.</p>
                        </section>
                    </div>
                </div>`;
            return;
        }

        // Parse once, give every in-lesson vocab box an id, and collect the terms.
        const temp = document.createElement("div");
        temp.innerHTML = content;

        const vocabList = [];
        const seen = new Set();

        temp.querySelectorAll(".vocab-box").forEach((box, idx) => {
            box.id = box.id || `in-lesson-vocab-${idx + 1}`;
            const termEl = box.querySelector(".vocab-term");
            const p = box.querySelector("p");
            if (!termEl || !p) return;

            const term = termEl.textContent.replace(/:\s*$/, "").trim();
            const clone = p.cloneNode(true);
            clone.querySelector(".vocab-term")?.remove();
            const def = clone.textContent.replace(/^\s*:\s*/, "").replace(/\s+/g, " ").trim();
            const key = term.toLowerCase();

            if (term && def && !seen.has(key)) {
                seen.add(key);
                vocabList.push({ id: box.id, term, def });
            }
        });

        // Wide tables and code scroll sideways inside their own box on small screens.
        temp.querySelectorAll("table").forEach(table => {
            const wrap = document.createElement("div");
            wrap.className = "table-scroll";
            wrap.tabIndex = 0;
            wrap.setAttribute("role", "region");
            wrap.setAttribute("aria-label", "Table (scrolls sideways)");
            table.replaceWith(wrap);
            wrap.appendChild(table);
        });
        temp.querySelectorAll("pre").forEach(pre => { pre.tabIndex = 0; });

        lessonBody.innerHTML = `
            <div class="lesson-layout-wrapper">
                <div class="lesson-main-column">${temp.innerHTML}</div>
                ${buildVocabSidebar(vocabList)}
            </div>`;
    }

    lessonBody.addEventListener("click", event => {
        const card = event.target.closest(".vocab-summary-card");
        if (!card) return;
        const target = document.getElementById(card.dataset.vocabTarget);
        if (!target) return;

        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
        target.classList.remove("vocab-highlight-pulse");
        void target.offsetWidth; // restart the animation
        target.classList.add("vocab-highlight-pulse");
        setTimeout(() => target.classList.remove("vocab-highlight-pulse"), 2000);
    });

    function updatePager(unitName, index) {
        [[pagerPrev, neighbour(unitName, index, -1)], [pagerNext, neighbour(unitName, index, 1)]].forEach(([link, target]) => {
            if (!target) { link.hidden = true; return; }
            link.hidden = false;
            link.href = lessonHref(target.unitName, target.index);
            link.dataset.unit = target.unitName;
            link.dataset.index = String(target.index);
            link.querySelector(".pager-name").textContent = courseData[target.unitName].lessons[target.index];
        });
    }

    [pagerPrev, pagerNext].forEach(link => link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        loadLesson(link.dataset.unit, Number(link.dataset.index));
    }));

    /**
     * Show a lesson. Used by the nav, the pager, Starr and the celebrations.
     * opts.history: "push" (default) | "replace" | "none"
     * opts.scroll:  scroll back to the top of the lesson (default true)
     */
    function loadLesson(unitName, lessonIndex, opts = {}) {
        const unit = courseData[unitName];
        const lessonName = unit?.lessons[lessonIndex];
        if (!lessonName) return;

        const { history: mode = "push", scroll = true } = opts;
        const changed = window.currentUnit !== unitName || window.currentLessonName !== lessonName;

        window.currentUnit = unitName;
        window.currentLessonName = lessonName;

        unitTitle.textContent = `${unitName} | ${unit.title}`;
        lessonTitle.textContent = lessonName;
        document.title = `${lessonName} · Constarration`;

        renderLessonContent(lessonContentData[unitName]?.[lessonName], lessonName);
        setActiveTab(tabs[0]);
        updatePager(unitName, lessonIndex);

        // Sidebar: open this unit, highlight this lesson.
        setUnitOpen(groupFor(unitName), true);
        highlightActiveLesson();

        const href = lessonHref(unitName, lessonIndex);
        if (mode === "push" && changed) history.pushState({ unitName, lessonIndex }, "", href);
        else if (mode !== "none") history.replaceState({ unitName, lessonIndex }, "", href);
        storeLesson(lessonCode(lessonName));

        closeDrawer();
        syncDrawerMode();

        if (scroll) {
            const top = document.querySelector(".lesson-content").getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-sticky-h")) || 0);
            if (window.scrollY > top) window.scrollTo({ top, behavior: "auto" });
            lessonBody.focus({ preventScroll: true });
        }

        updateStickyOffset();
        updateActiveTabFromScroll();

        document.dispatchEvent(new CustomEvent("lesson:loaded", {
            detail: { unit: unitName, lesson: lessonName, index: lessonIndex }
        }));
    }

    function closeLessonSidebar() { closeDrawer(); syncDrawerMode(); }

    window.loadLesson = loadLesson;
    window.closeLessonSidebar = closeLessonSidebar;

    window.addEventListener("popstate", event => {
        const target = event.state || findLessonByCode(new URLSearchParams(location.search).get("lesson"));
        if (target) loadLesson(target.unitName, target.lessonIndex ?? target.index, { history: "none" });
    });

    // ---------------------------------------------------------
    // Section tabs + scroll spy
    // ---------------------------------------------------------

    let tabScrollLock = false;
    let tabScrollTimer = null;

    function setActiveTab(tab) {
        tabs.forEach(t => {
            const active = t === tab;
            t.classList.toggle("active", active);
            if (active) t.setAttribute("aria-current", "true");
            else t.removeAttribute("aria-current");
        });
        // Keep the active tab visible in the horizontally scrolling tab bar.
        if (tab && tab.parentElement.scrollWidth > tab.parentElement.clientWidth) {
            const bar = tab.parentElement;
            bar.scrollTo({ left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2, behavior: "auto" });
        }
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", event => {
            event.preventDefault();
            const section = document.getElementById(tab.getAttribute("href").slice(1));
            setActiveTab(tab);
            if (!section) {
                window.Site?.toast("This lesson doesn't have that section.");
                return;
            }
            // Ignore the scroll spy until the smooth scroll has settled.
            tabScrollLock = true;
            clearTimeout(tabScrollTimer);
            tabScrollTimer = setTimeout(() => { tabScrollLock = false; }, 900);
            updateStickyOffset();
            section.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
        });
    });

    function updateActiveTabFromScroll() {
        if (tabScrollLock) return;
        const line = updateStickyOffset() + 40;
        let current = tabs[0];
        tabs.forEach(tab => {
            const section = document.getElementById(tab.getAttribute("href").slice(1));
            if (section && section.getBoundingClientRect().top <= line) current = tab;
        });
        // At the very bottom of the page, the last section is the one being read.
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
            const last = [...tabs].reverse().find(tab => document.getElementById(tab.getAttribute("href").slice(1)));
            if (last && document.getElementById(last.getAttribute("href").slice(1)).getBoundingClientRect().top < window.innerHeight) current = last;
        }
        if (!current.classList.contains("active")) setActiveTab(current);
    }

    let scrollQueued = false;
    window.addEventListener("scroll", () => {
        if (scrollQueued) return;
        scrollQueued = true;
        requestAnimationFrame(() => {
            scrollQueued = false;
            updateActiveTabFromScroll();
        });
        if (tabScrollLock) {
            clearTimeout(tabScrollTimer);
            tabScrollTimer = setTimeout(() => { tabScrollLock = false; }, 150);
        }
    }, { passive: true });

    // ---------------------------------------------------------
    // Toolbar
    // ---------------------------------------------------------

    document.getElementById("start-review-btn")?.addEventListener("click", event => {
        event.stopPropagation();
        if (window.Starr?.quiz) window.Starr.quiz();
        else window.Site?.toast("Starr is hidden. Turn Starr back on from your Profile to start a review.");
    });

    // ---------------------------------------------------------
    // Badge information dialog
    // ---------------------------------------------------------

    const BADGE_INFO = {
        ap: {
            pill: "College Board Program",
            title: "Advanced Placement (AP)",
            icon: '<i class="fas fa-graduation-cap"></i>',
            desc: `
                <p><strong>Advanced Placement (AP)</strong> is an internationally recognized program created by the College Board that offers college-level curricula and examinations to high school students.</p>
                <p>Scoring well on the <strong>AP Computer Science A Exam</strong> can earn you college computer science credits, advanced course standing, and a strong STEM foundation.</p>`
        },
        grade: {
            pill: "Target Audience",
            title: "Grade 8–12 Recommendation",
            icon: '<i class="fas fa-user-graduate"></i>',
            desc: `
                <p>The College Board recommends AP Computer Science A for students in <strong>Grades 11–12</strong>. At Constarration, we believe students can begin studying this curriculum from <strong>Grade 8</strong>, especially with a foundation in algebra and problem-solving.</p>
                <p>It covers object-oriented programming in <strong>Java</strong>, including classes, methods, data structures (Arrays, ArrayLists, 2D Arrays), standard algorithms (Searching, Sorting), and recursion.</p>`
        }
    };

    const badgeModal = document.getElementById("badge-modal");

    document.querySelectorAll(".badge-btn").forEach(button => {
        button.addEventListener("click", () => {
            const info = BADGE_INFO[button.dataset.badge];
            if (!info || !badgeModal) return;
            document.getElementById("badge-modal-pill").textContent = info.pill;
            document.getElementById("badge-modal-title").textContent = info.title;
            document.getElementById("badge-modal-icon").innerHTML = info.icon;
            document.getElementById("badge-modal-desc").innerHTML = info.desc;
            badgeModal.showModal();
        });
    });

    // Click on the dimmed backdrop closes the dialog.
    badgeModal?.addEventListener("click", event => {
        if (event.target === badgeModal) badgeModal.close();
    });

    // ---------------------------------------------------------
    // Start
    // ---------------------------------------------------------

    buildNav();
    syncDrawerMode();

    const requested = findLessonByCode(new URLSearchParams(location.search).get("lesson"))
        || findLessonByCode(readStoredLesson())
        || { unitName: unitNames[0], index: 0 };

    loadLesson(requested.unitName, requested.index, { history: "replace", scroll: false });
    revealActiveInNav();
})();
