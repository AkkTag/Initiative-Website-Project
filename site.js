// =========================================================
// SITE — small helpers shared by every page
// =========================================================
// Public API (window.Site):
//   Site.toast(message, { duration })   brief, non-blocking notice
//   Site.escapeHTML(text)               safe text for template strings

(function () {
    "use strict";

    let region = null;

    function toast(message, { duration = 3200 } = {}) {
        if (!region) {
            region = document.createElement("div");
            region.className = "toast-region";
            region.setAttribute("role", "status");
            region.setAttribute("aria-live", "polite");
            document.body.appendChild(region);
        }
        const item = document.createElement("div");
        item.className = "toast";
        item.textContent = message;
        region.appendChild(item);

        setTimeout(() => {
            item.classList.add("is-leaving");
            item.addEventListener("animationend", () => item.remove(), { once: true });
            setTimeout(() => item.remove(), 400); // in case animations are disabled
        }, duration);
    }

    function escapeHTML(text) {
        return String(text ?? "").replace(/[&<>"']/g, ch => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[ch]);
    }

    // Any element marked data-coming-soon shows a notice instead of navigating.
    document.addEventListener("click", event => {
        const el = event.target.closest("[data-coming-soon]");
        if (!el) return;
        event.preventDefault();
        toast(el.dataset.comingSoon || "This feature is currently under development.");
    });

    document.querySelectorAll("[data-year]").forEach(el => {
        el.textContent = String(new Date().getFullYear());
    });

    window.Site = { toast, escapeHTML };
})();
