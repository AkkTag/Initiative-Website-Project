// =========================================================
// PROGRESS — lesson and unit completion
// =========================================================
// Firestore is the source of truth for signed-in users. localStorage remains a
// per-browser cache for guests/offline display, but guest data is never merged
// into a signed-in account. Firestore Rules must restrict users/{uid}/appData.
//
// Events dispatched on document:
//   progress:loaded        account data finished loading
//   progress:lesson        { unit, lesson, wasNew, done, total, silent }
//   progress:lesson-undone { unit, lesson }
//   progress:unit          { unit, score, total, best, perfect }
//   progress:reset
//   progress:sync-error    { error }

(function () {
    "use strict";

    const STORAGE_KEY = "starr.progress.v1";
    const userStorageKey = uid => `starr.progress.${uid}.v1`;
    const emptyState = () => ({ lessons: {}, units: {} });
    const lessonKey = (unit, lesson) => `${unit}|${lesson}`;
    const hasCourse = typeof courseData !== "undefined";
    let data = readLocal();
    let ready = Promise.resolve(data);
    let refreshUI = () => {};
    let authUser = null;
    let authGeneration = 0;

    function readLocal(key = STORAGE_KEY) {
        try {
            const parsed = JSON.parse(localStorage.getItem(key) || "{}");
            return { lessons: parsed.lessons || {}, units: parsed.units || {} };
        } catch (_) { return emptyState(); }
    }

    function writeLocal(state = data, user = authUser) {
        try { localStorage.setItem(user ? userStorageKey(user.uid) : STORAGE_KEY, JSON.stringify(state)); }
        catch (_) { /* storage may be unavailable */ }
    }

    function emit(name, detail) {
        document.dispatchEvent(new CustomEvent(name, { detail }));
    }

    async function persist() {
        writeLocal();
        const user = authUser || window.firebaseAuth?.currentUser;
        const db = window.firestoreDb;
        if (!user || !db) return;
        try {
            await db.collection("users").doc(user.uid).collection("appData").doc("progress")
                .set({ state: data, updatedAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
        } catch (error) {
            console.error("Could not save progress to Firestore:", error);
            emit("progress:sync-error", { error });
        }
    }

    const Progress = {
        isLessonDone(unit, lesson) { return !!data.lessons[lessonKey(unit, lesson)]; },
        lessonDoneAt(unit, lesson) { return data.lessons[lessonKey(unit, lesson)] || null; },
        lessonTotal(unit) { return hasCourse ? (courseData[unit]?.lessons.length || 0) : 0; },
        lessonsDone(unit) {
            if (!hasCourse || !courseData[unit]) return 0;
            return courseData[unit].lessons.filter(lesson => Progress.isLessonDone(unit, lesson)).length;
        },
        allLessonsDone(unit) {
            const total = Progress.lessonTotal(unit);
            return total > 0 && Progress.lessonsDone(unit) === total;
        },
        completeLesson(unit, lesson, opts = {}) {
            const key = lessonKey(unit, lesson);
            const wasNew = !data.lessons[key];
            data.lessons[key] = Date.now();
            persist();
            const detail = { unit, lesson, wasNew, done: Progress.lessonsDone(unit), total: Progress.lessonTotal(unit), silent: !!opts.silent };
            emit("progress:lesson", detail);
            refreshUI();
            return detail;
        },
        uncompleteLesson(unit, lesson) {
            delete data.lessons[lessonKey(unit, lesson)];
            persist();
            emit("progress:lesson-undone", { unit, lesson });
            refreshUI();
        },
        unitResult(unit) { return data.units[unit] || null; },
        completeUnit(unit, score, total) {
            const prev = data.units[unit];
            const best = Math.max(score, prev?.best ?? 0);
            data.units[unit] = { score, total, best, at: Date.now() };
            persist();
            emit("progress:unit", { unit, score, total, best, perfect: score === total });
            refreshUI();
        },
        reset() {
            data = emptyState();
            persist();
            emit("progress:reset", {});
            refreshUI();
        },
        totalCourseLessons() {
            if (!hasCourse) return 57;
            return Object.values(courseData).reduce((sum, unit) => sum + (unit.lessons?.length || 0), 0);
        },
        totalCourseLessonsDone() {
            if (!hasCourse) return Object.keys(data.lessons).length;
            return Object.keys(courseData).reduce((sum, unit) => sum + Progress.lessonsDone(unit), 0);
        },
        overallPercent() {
            const total = Progress.totalCourseLessons();
            return total ? Math.min(100, Math.round(Progress.totalCourseLessonsDone() / total * 100)) : 0;
        },
        /** Completed lessons, newest first: [{ unit, lesson, at }] */
        completedLessons() {
            return Object.entries(data.lessons)
                .map(([key, at]) => {
                    const split = key.indexOf("|");
                    return { unit: key.slice(0, split), lesson: key.slice(split + 1), at };
                })
                .filter(item => !hasCourse || courseData[item.unit]?.lessons.includes(item.lesson))
                .sort((a, b) => b.at - a.at);
        },
        /** First lesson not yet completed, in course order (or null when all are done). */
        nextIncomplete() {
            if (!hasCourse) return null;
            for (const unit of Object.keys(courseData)) {
                const index = courseData[unit].lessons.findIndex(lesson => !Progress.isLessonDone(unit, lesson));
                if (index !== -1) return { unit, index, lesson: courseData[unit].lessons[index] };
            }
            return null;
        },
        /** Consecutive days (ending today, or yesterday) with at least one completed lesson. */
        streak() {
            const key = date => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
            const days = new Set(Object.values(data.lessons).map(at => key(new Date(at))));
            const cursor = new Date();
            if (!days.has(key(cursor))) cursor.setDate(cursor.getDate() - 1);
            let count = 0;
            while (days.has(key(cursor))) { count++; cursor.setDate(cursor.getDate() - 1); }
            return count;
        },
        async reload() {
            await ready;
            refreshUI();
            return data;
        },
        whenReady() { return ready; }
    };
    window.Progress = Progress;

    // Auth initialization finishes before the first progress render.
    if (window.firebaseAuth) {
        ready = new Promise(resolve => {
            let firstAuthEvent = true;
            const settle = () => {
                if (firstAuthEvent) { firstAuthEvent = false; resolve(data); }
                emit("progress:loaded", {});
            };
            window.firebaseAuth.onAuthStateChanged(async user => {
                const generation = ++authGeneration;
                authUser = user || null;
                if (!user) {
                    data = readLocal();
                    refreshUI();
                    settle();
                    return;
                }
                try {
                    const snapshot = await window.firestoreDb.collection("users").doc(user.uid)
                        .collection("appData").doc("progress").get();
                    if (generation !== authGeneration) return;
                    if (snapshot.exists && snapshot.data()?.state) {
                        const cloud = snapshot.data().state;
                        data = { lessons: cloud.lessons || {}, units: cloud.units || {} };
                    } else {
                        // Migrate this account's prior local cache only; never import guest/global data.
                        data = readLocal(userStorageKey(user.uid));
                        await persist();
                    }
                    writeLocal(data, user);
                } catch (error) {
                    console.error("Could not load progress from Firestore:", error);
                    data = readLocal(userStorageKey(user.uid));
                    emit("progress:sync-error", { error });
                }
                if (generation === authGeneration) refreshUI();
                settle();
            }, error => {
                console.error("Could not determine Firebase sign-in state:", error);
                settle();
            });
        });
    }

    // =========================
    // Course page progress UI
    // =========================
    // Works with the course navigation built by course-content.js:
    //   .unit[data-unit] > .unit-count, .unit-bar
    //   .lesson[data-unit][data-lesson]
    //   .lesson-unit-test[data-unit]
    const lessonBody = document.querySelector(".lesson-body");
    if (!lessonBody || !hasCourse) return;

    const esc = text => (window.Site?.escapeHTML ? Site.escapeHTML(text) : String(text));

    function refreshUnits() {
        document.querySelectorAll(".unit[data-unit]").forEach(button => {
            const unit = button.dataset.unit;
            const done = Progress.lessonsDone(unit);
            const total = Progress.lessonTotal(unit);
            const tested = !!Progress.unitResult(unit);
            button.classList.toggle("unit-done", tested);
            button.classList.toggle("unit-complete", total > 0 && done === total);
            const count = button.querySelector(".unit-count");
            if (count) count.textContent = total ? `${tested ? "✓ " : ""}${done}/${total}` : "";
            button.querySelector(".unit-bar")?.style.setProperty("--p", total ? `${Math.round(done / total * 100)}%` : "0%");
        });
    }

    function refreshLessons() {
        document.querySelectorAll(".lesson[data-lesson]").forEach(item => {
            const done = Progress.isLessonDone(item.dataset.unit, item.dataset.lesson);
            item.classList.toggle("lesson-done", done);
            const state = item.querySelector(".lesson-state");
            if (state) state.textContent = done ? "(completed)" : "";
        });
    }

    function refreshUnitTests() {
        document.querySelectorAll(".lesson-unit-test[data-unit]").forEach(entry => {
            const unit = entry.dataset.unit;
            const result = Progress.unitResult(unit);
            const done = Progress.lessonsDone(unit);
            const total = Progress.lessonTotal(unit);
            const hasTest = !!(window.Vocab && Vocab.pairsForUnit(unit).length >= 2);
            const hasNoUnitTest = unit === "Unit 0";
            const status = hasNoUnitTest ? "No unit test for this unit"
                : !hasTest ? "Coming soon"
                : result ? `Best: ${result.best}/${result.total}`
                : Progress.allLessonsDone(unit) ? "Ready when you are!"
                : `${done}/${total} lessons done`;
            entry.classList.toggle("lesson-done", !!result);
            entry.classList.toggle("is-locked", !hasTest);
            entry.innerHTML = `<span class="lut-icon" aria-hidden="true">${result ? "✓" : "★"}</span><span class="lut-text">Unit test<small>${esc(status)}</small></span>`;
        });
    }

    let lastLoadedPos = null;
    function currentPos() {
        if (lastLoadedPos && courseData[lastLoadedPos.unit]) return lastLoadedPos;
        const unit = window.currentUnit;
        const lesson = window.currentLessonName;
        if (!unit || !lesson || !courseData[unit]) return null;
        return { unit, lesson, index: courseData[unit].lessons.indexOf(lesson) };
    }
    function nextLessonOf(unit, index) {
        const lessons = courseData[unit].lessons;
        if (index + 1 < lessons.length) return { unit, index: index + 1 };
        const names = Object.keys(courseData);
        const nextUnit = names[names.indexOf(unit) + 1];
        return nextUnit && courseData[nextUnit].lessons.length ? { unit: nextUnit, index: 0 } : null;
    }
    function formatDate(ts) {
        try { return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric" }); }
        catch (_) { return ""; }
    }
    function renderBar() {
        const pos = currentPos();
        if (!pos) return;
        let bar = lessonBody.querySelector(".lesson-complete-bar");
        if (!bar) { bar = document.createElement("div"); bar.className = "lesson-complete-bar"; lessonBody.appendChild(bar); }
        const done = Progress.isLessonDone(pos.unit, pos.lesson);
        const next = nextLessonOf(pos.unit, pos.index);
        bar.dataset.state = done ? "done" : "todo";
        if (!done) {
            bar.innerHTML = `<div class="lcb-text"><strong>Finished reading?</strong><span>Mark this lesson complete to track your progress through ${esc(pos.unit)}.</span></div><button type="button" class="lcb-btn lcb-complete">Mark lesson complete</button>`;
            bar.querySelector(".lcb-complete").addEventListener("click", () => Progress.completeLesson(pos.unit, pos.lesson));
        } else {
            const at = data.lessons[lessonKey(pos.unit, pos.lesson)];
            bar.innerHTML = `<div class="lcb-done"><span class="lcb-check" aria-hidden="true">✓</span><div class="lcb-text"><strong>Lesson complete</strong><span>Finished ${esc(formatDate(at))} · ${Progress.lessonsDone(pos.unit)} of ${Progress.lessonTotal(pos.unit)} lessons in ${esc(pos.unit)}</span></div></div><div class="lcb-actions">${next ? '<button type="button" class="lcb-btn lcb-next">Next lesson</button>' : ""}<button type="button" class="lcb-btn ghost lcb-undo">Undo</button></div>`;
            bar.querySelector(".lcb-next")?.addEventListener("click", () => loadLesson(next.unit, next.index));
            bar.querySelector(".lcb-undo").addEventListener("click", () => Progress.uncompleteLesson(pos.unit, pos.lesson));
        }
    }
    function refreshAll() { refreshUnits(); refreshLessons(); refreshUnitTests(); renderBar(); }
    refreshUI = refreshAll;

    document.addEventListener("lesson:loaded", event => {
        if (event.detail?.unit && event.detail?.lesson) lastLoadedPos = { ...event.detail };
        refreshAll();
    });
    document.addEventListener("course:nav-built", refreshAll);
    refreshAll();
})();
