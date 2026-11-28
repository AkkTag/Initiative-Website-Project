// =========================================================
// PROFILE PAGE — course summary, Starr settings, reset progress
// =========================================================

(function () {
    "use strict";

    const STARR_KEY = "starr.v1";   // same key mascot.js reads

    // ---------- course summary ----------

    const meter = document.getElementById("profile-meter");
    const text = document.getElementById("profile-progress-text");
    const continueLink = document.getElementById("profile-continue");

    function renderCourse() {
        if (!window.Progress) return;
        const percent = Progress.overallPercent();
        const done = Progress.totalCourseLessonsDone();
        const total = Progress.totalCourseLessons();
        text.textContent = `${percent}% Complete (${done}/${total} lessons)`;
        meter.setAttribute("aria-valuenow", String(percent));
        meter.querySelector("span").style.setProperty("--p", `${percent}%`);

        const next = Progress.nextIncomplete();
        if (next && done > 0) {
            continueLink.textContent = `Continue: ${next.lesson}`;
            continueLink.href = `course_content.html?lesson=${encodeURIComponent(next.lesson.split(" ")[0])}`;
        } else {
            continueLink.textContent = "Open Course";
            continueLink.href = "course_content.html";
        }
    }

    if (window.Progress) {
        Progress.whenReady().then(renderCourse);
        ["progress:loaded", "progress:reset"].forEach(name => document.addEventListener(name, renderCourse));
    }

    // ---------- Starr settings ----------

    function readStarr() {
        try { return JSON.parse(localStorage.getItem(STARR_KEY) || "{}"); }
        catch (_) { return {}; }
    }

    function writeStarr(state) {
        try {
            localStorage.setItem(STARR_KEY, JSON.stringify(state));
            return true;
        } catch (_) {
            window.Site?.toast("Couldn't save that setting in this browser.");
            return false;
        }
    }

    const visible = document.getElementById("starr-visible");
    visible.checked = !readStarr().hidden;
    visible.addEventListener("change", () => {
        const state = readStarr();
        state.hidden = !visible.checked;
        if (writeStarr(state)) window.Site?.toast(visible.checked ? "Starr is back on." : "Starr is hidden. You can turn Starr back on here any time.");
    });

    document.getElementById("starr-tour").addEventListener("click", () => {
        const state = readStarr();
        state.tourDone = {};
        state.hidden = false;
        visible.checked = true;
        if (writeStarr(state)) window.Site?.toast("Starr will give you the tour again on your next visit.");
    });

    // ---------- reset progress ----------

    const dialog = document.getElementById("reset-dialog");

    document.getElementById("reset-progress").addEventListener("click", () => {
        dialog.returnValue = "";
        dialog.showModal();
    });

    dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close("cancel");
    });

    dialog.addEventListener("close", () => {
        if (dialog.returnValue !== "confirm" || !window.Progress) return;
        Progress.reset();
        window.Site?.toast("Your progress has been reset.");
    });
})();
