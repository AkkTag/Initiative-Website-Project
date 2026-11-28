// =========================================================
// ANALYTICS PAGE — summaries built from window.Progress
// =========================================================

(function () {
    "use strict";

    if (!window.Progress || typeof courseData === "undefined") return;

    const esc = window.Site?.escapeHTML || (text => String(text));
    const $ = id => document.getElementById(id);
    const DAYS = 14;
    const unitNames = Object.keys(courseData);

    const lessonHref = lesson => `course_content.html?lesson=${encodeURIComponent(lesson.split(" ")[0])}`;
    const dayKey = date => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

    function relativeDate(ts) {
        const then = new Date(ts);
        const today = new Date();
        const diff = Math.round((new Date(today.toDateString()) - new Date(then.toDateString())) / 86400000);
        if (diff === 0) return "Today";
        if (diff === 1) return "Yesterday";
        if (diff < 7) return `${diff} days ago`;
        return then.toLocaleDateString(undefined, { month: "short", day: "numeric", year: then.getFullYear() === today.getFullYear() ? undefined : "numeric" });
    }

    // ---------- headline numbers ----------

    function renderStats(completed, perDay) {
        const percent = Progress.overallPercent();
        const done = Progress.totalCourseLessonsDone();
        const total = Progress.totalCourseLessons();
        const tested = unitNames.filter(unit => Progress.unitResult(unit)).length;

        $("stat-percent").textContent = String(percent);
        $("stat-percent-bar").style.setProperty("--p", `${percent}%`);
        $("stat-lessons").textContent = String(done);
        $("stat-lessons-total").textContent = String(total);
        $("stat-lessons-note").textContent = done === total ? "Every lesson complete. Amazing work!"
            : done ? `${plural(total - done, "lesson")} to go.` : "Mark lessons complete as you finish them.";

        $("stat-tests").textContent = String(tested);
        $("stat-units-total").textContent = String(unitNames.length);
        const results = unitNames.map(unit => Progress.unitResult(unit)).filter(Boolean);
        if (results.length) {
            const avg = Math.round(results.reduce((sum, r) => sum + r.best / r.total, 0) / results.length * 100);
            $("stat-tests-note").textContent = `Average best score: ${avg}%`;
        } else {
            $("stat-tests-note").textContent = "Finish a unit to unlock its test.";
        }

        const activeDays = perDay.filter(d => d.count > 0).length;
        $("stat-active-days").textContent = String(activeDays);

        const streak = Progress.streak();
        $("stat-streak").textContent = streak ? `Current streak: ${plural(streak, "day")}` : "No streak yet. Finish a lesson today!";
    }

    // ---------- progress by unit ----------

    function renderUnits() {
        $("unit-progress").innerHTML = unitNames.map(unit => {
            const done = Progress.lessonsDone(unit);
            const total = Progress.lessonTotal(unit);
            const pct = total ? Math.round(done / total * 100) : 0;
            const result = Progress.unitResult(unit);
            const nextIndex = courseData[unit].lessons.findIndex(lesson => !Progress.isLessonDone(unit, lesson));
            const target = courseData[unit].lessons[nextIndex === -1 ? 0 : nextIndex];
            const action = nextIndex === -1 ? "Review" : done ? "Continue" : "Start";
            const test = result
                ? `<span class="pill is-good"><i class="fas fa-trophy" aria-hidden="true"></i>Test best: ${result.best}/${result.total}</span>`
                : `<span class="pill"><i class="fas fa-star" aria-hidden="true"></i>Unit test not taken</span>`;

            return `
                <li class="unit-row">
                    <div class="unit-row-title">
                        <strong>${esc(unit)}</strong>
                        <span>${esc(courseData[unit].title)}</span>
                    </div>
                    ${target ? `<a class="unit-row-link" href="${lessonHref(target)}">${action}<span class="sr-only"> ${esc(unit)}</span> →</a>` : ""}
                    <div class="unit-row-bar">
                        <div class="meter" role="progressbar" aria-label="${esc(unit)} lessons completed" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}">
                            <span style="--p:${pct}%"></span>
                        </div>
                        <span class="pct">${pct}%</span>
                    </div>
                    <div class="unit-row-meta">
                        <span class="pill"><i class="fas fa-book-open" aria-hidden="true"></i>${done}/${total} lessons</span>
                        ${test}
                    </div>
                </li>`;
        }).join("");
    }

    // ---------- up next ----------

    function renderNext() {
        const next = Progress.nextIncomplete();
        const box = $("next-lesson");
        if (!next) {
            box.innerHTML = `<div class="empty-state"><p>You've completed every lesson. Time to ace those unit tests!</p><a class="btn btn-primary" href="course_content.html">Open course</a></div>`;
            return;
        }
        box.innerHTML = `
            <div class="next-card">
                <small>${esc(next.unit)} · ${esc(courseData[next.unit].title)}</small>
                <strong>${esc(next.lesson)}</strong>
                <a class="btn" href="${lessonHref(next.lesson)}">${Progress.totalCourseLessonsDone() ? "Continue learning" : "Start learning"} <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
            </div>`;
    }

    // ---------- activity chart ----------

    function perDayCounts(completed) {
        const days = [];
        const today = new Date();
        for (let i = DAYS - 1; i >= 0; i--) {
            const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
            days.push({ date, key: dayKey(date), count: 0 });
        }
        const byKey = new Map(days.map(d => [d.key, d]));
        completed.forEach(item => {
            const day = byKey.get(dayKey(new Date(item.at)));
            if (day) day.count++;
        });
        return days;
    }

    function renderChart(days) {
        const chart = $("activity-chart");
        const max = Math.max(1, ...days.map(d => d.count));
        const top = max <= 2 ? 2 : Math.ceil(max / 2) * 2;   // even number so the midline is a whole number
        const total = days.reduce((sum, d) => sum + d.count, 0);
        const label = d => d.date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

        $("activity-summary").textContent = `${plural(total, "lesson")} in the last ${DAYS} days`;
        chart.setAttribute("aria-label", `Bar chart of lessons completed per day over the last ${DAYS} days. ${plural(total, "lesson")} in total; the busiest day had ${max === 1 && total === 0 ? 0 : max}.`);

        chart.innerHTML = `
            <div class="chart-axis-y" aria-hidden="true"><span>${top}</span><span>${top / 2}</span><span>0</span></div>
            <div class="chart-plot">
                ${days.map(d => `
                    <button type="button" class="chart-bar" ${d.count ? "" : "data-zero"} style="--h:${(d.count / top) * 100}%"
                        data-tip="${esc(label(d))}" data-count="${d.count}" aria-label="${esc(label(d))}: ${plural(d.count, "lesson")}"></button>`).join("")}
            </div>
            <div class="chart-axis-x" aria-hidden="true">
                ${days.map((d, i) => `<span>${i === DAYS - 1 ? "Today" : d.date.toLocaleDateString(undefined, { day: "numeric" })}</span>`).join("")}
            </div>`;

        $("activity-table").querySelector("tbody").innerHTML = days.map(d =>
            `<tr><td>${esc(label(d))}</td><td>${d.count}</td></tr>`).join("");
    }

    // Tooltip: one element, positioned over the hovered / focused bar.
    const chartEl = $("activity-chart");
    const tooltip = document.createElement("div");
    tooltip.className = "chart-tooltip";
    tooltip.hidden = true;
    tooltip.setAttribute("aria-hidden", "true");

    function showTip(bar) {
        if (!bar) { tooltip.hidden = true; return; }
        if (!tooltip.isConnected) chartEl.appendChild(tooltip);
        const n = Number(bar.dataset.count);
        tooltip.innerHTML = `${esc(bar.dataset.tip)}<br><strong>${plural(n, "lesson")}</strong>`;
        const chartBox = chartEl.getBoundingClientRect();
        const barBox = bar.getBoundingClientRect();
        const markTop = barBox.bottom - Math.max(2, barBox.height * (parseFloat(bar.style.getPropertyValue("--h")) || 0) / 100);
        let x = barBox.left + barBox.width / 2 - chartBox.left;
        x = Math.max(60, Math.min(chartBox.width - 60, x));   // keep inside the panel
        tooltip.style.left = `${x}px`;
        tooltip.style.top = `${markTop - chartBox.top}px`;
        tooltip.hidden = false;
    }

    chartEl.addEventListener("pointerover", e => showTip(e.target.closest(".chart-bar")));
    chartEl.addEventListener("pointerleave", () => showTip(null));
    chartEl.addEventListener("focusin", e => showTip(e.target.closest(".chart-bar")));
    chartEl.addEventListener("focusout", () => showTip(null));

    // ---------- recent ----------

    function renderRecent(completed) {
        const list = $("recent-list");
        if (!completed.length) {
            list.innerHTML = `<li class="empty-state"><p>No lessons completed yet.</p><a class="btn btn-primary" href="course_content.html">Start your first lesson</a></li>`;
            return;
        }
        list.innerHTML = completed.slice(0, 6).map(item => `
            <li>
                <a href="${lessonHref(item.lesson)}">
                    <span class="recent-check" aria-hidden="true"><i class="fas fa-check"></i></span>
                    <span class="recent-text">
                        <strong>${esc(item.lesson)}</strong>
                        <span>${esc(item.unit)} · ${esc(relativeDate(item.at))}</span>
                    </span>
                </a>
            </li>`).join("");
    }

    // ---------- render ----------

    function render() {
        const completed = Progress.completedLessons();
        const days = perDayCounts(completed);
        renderStats(completed, days);
        renderUnits();
        renderNext();
        renderChart(days);
        renderRecent(completed);
        document.getElementById("main").removeAttribute("aria-busy");
    }

    Progress.whenReady().then(render);
    ["progress:loaded", "progress:reset"].forEach(name => document.addEventListener(name, render));
    window.addEventListener("pageshow", event => { if (event.persisted) render(); });
})();
