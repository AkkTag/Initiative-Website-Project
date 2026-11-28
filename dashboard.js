// =========================================================
// LEARNING PAGE — hero progress, "Up next" and course card
// =========================================================
// Navigation is plain HTML (links and data-coming-soon buttons);
// this script fills in progress numbers from window.Progress.

(function () {
    "use strict";

    const LAST_LESSON_KEY = "constarration.lastLesson";   // written by course-content.js
    const $ = id => document.getElementById(id);
    const lessonHref = name => `course_content.html?lesson=${encodeURIComponent(name.split(" ")[0])}`;

    const date = $("hero-date");
    if (date) date.textContent = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

    if (!window.Progress || typeof courseData === "undefined") return;

    const unitNames = Object.keys(courseData);

    /** The lesson to resume: the last one opened if it isn't finished, else the first unfinished one. */
    function resumeTarget() {
        let code = null;
        try { code = localStorage.getItem(LAST_LESSON_KEY); } catch (_) { /* storage unavailable */ }
        if (code) {
            for (const unit of unitNames) {
                const lesson = courseData[unit].lessons.find(name => name.split(" ")[0] === code);
                if (lesson && !Progress.isLessonDone(unit, lesson)) return { unit, lesson, label: "Continue where you left off" };
            }
        }
        const next = Progress.nextIncomplete();
        if (!next) return null;
        return { unit: next.unit, lesson: next.lesson, label: Progress.totalCourseLessonsDone() ? "Up next" : "Start here" };
    }

    function render() {
        const percent = Progress.overallPercent();
        const done = Progress.totalCourseLessonsDone();
        const total = Progress.totalCourseLessons();
        const tests = unitNames.filter(unit => Progress.unitResult(unit)).length;
        const streak = Progress.streak();

        // Hero ring + stats
        $("hero-percent").textContent = `${percent}%`;
        $("hero-ring").setAttribute("aria-label", `${percent}% of AP Computer Science A complete`);
        document.querySelector(".ring-fill")?.style.setProperty("stroke-dasharray", `${percent} 100`);
        $("hero-lessons").textContent = `${done}/${total}`;
        $("hero-streak").textContent = `${streak} day${streak === 1 ? "" : "s"}`;
        $("hero-tests").textContent = `${tests}/${unitNames.length}`;

        // Featured course card
        const card = $("apcsa-card");
        const meter = card.querySelector(".meter");
        meter.querySelector("span").style.setProperty("--p", `${percent}%`);
        meter.setAttribute("aria-valuenow", String(percent));
        meter.setAttribute("aria-valuetext", `${percent}% complete, ${done} of ${total} lessons`);
        $("apcsa-percent").textContent = `${percent}%`;
        card.querySelector(".progress-text").textContent = `${percent}% Complete (${done}/${total} lessons)`;

        // Resume link + "Up next" strip
        const target = resumeTarget();
        const upNext = $("up-next");
        const resume = $("resume-link");
        if (target) {
            const href = lessonHref(target.lesson);
            resume.href = href;
            card.querySelector(".course-btn").href = href;
            upNext.href = href;
            $("up-next-label").textContent = target.label;
            $("up-next-lesson").textContent = target.lesson;
            $("up-next-unit").textContent = `${target.unit} · ${courseData[target.unit].title}`;
            upNext.hidden = false;
        } else {
            resume.href = "course_content.html";
            upNext.hidden = true;
        }
        resume.firstChild.textContent = done ? "Continue learning " : "Start learning ";
    }

    Progress.whenReady().then(render);
    ["progress:lesson", "progress:lesson-undone", "progress:reset", "progress:loaded"].forEach(name => {
        document.addEventListener(name, render);
    });
    // Returning to this tab (or via the back button) may follow progress made elsewhere.
    window.addEventListener("pageshow", event => { if (event.persisted) render(); });
})();
