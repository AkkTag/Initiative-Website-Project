// =========================================================
// AUTH — Firebase Authentication for every page
// =========================================================
// Requires firebase-init.js (which sets window.firebaseAuth).
//
// Page contract (set on <body>):
//   data-requires-auth   signed-out visitors are sent to login.html
//   data-auth-page       signed-in visitors are sent to dashboard.html
//
// Elements filled in with the signed-in user's details:
//   [data-auth-name]        display name
//   [data-auth-first-name]  first name only
//   [data-auth-email]       email address
//   [data-auth-avatar]      photo (or initials when there is no photo)
//   [data-auth-welcome]     "Welcome back, <first name>!"
//   [data-auth-since]       account creation date
//   [data-auth-last]        last sign-in date
//   [data-action="sign-out"] buttons sign the user out
//   [data-auth="google"]    buttons start Google sign-in
//
// Public API (window.Auth):
//   Auth.getCurrentUser()  -> profile object or null
//   Auth.onUser(callback)  -> runs now (if known) and on every change
//   Auth.signInWithGoogle(), Auth.logout()

(function () {
    "use strict";

    const auth = window.firebaseAuth;
    const body = document.body;
    const requiresAuth = body.hasAttribute("data-requires-auth");
    const isAuthPage = body.hasAttribute("data-auth-page");

    if (!auth) {
        console.error("Firebase Auth did not initialize. Check the Firebase SDK scripts.");
        return;
    }

    let profile = null;
    let known = false;
    const listeners = new Set();

    function formatDate(value) {
        if (!value) return "";
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return "";
        return date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    }

    function toProfile(user) {
        if (!user) return null;
        const name = (user.displayName || (user.email || "").split("@")[0] || "Student").trim();
        const parts = name.split(/\s+/).filter(Boolean);
        const initials = ((parts[0]?.[0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase() || "S";
        return {
            uid: user.uid,
            username: name,
            firstName: parts[0] || name,
            initials,
            email: user.email || "",
            photoURL: user.photoURL || "",
            role: "Student Account",
            provider: user.providerData?.[0]?.providerId === "google.com" ? "Google" : "Email",
            createdAt: user.metadata?.creationTime || "",
            lastSignIn: user.metadata?.lastSignInTime || ""
        };
    }

    function setText(selector, text) {
        document.querySelectorAll(selector).forEach(el => { el.textContent = text; });
    }

    function paintAvatar(el, user) {
        el.replaceChildren();
        if (!user) return;
        if (user.photoURL) {
            const img = document.createElement("img");
            img.src = user.photoURL;
            img.alt = "";
            img.referrerPolicy = "no-referrer";   // Google photo URLs reject requests with a referrer
            img.addEventListener("error", () => { el.replaceChildren(document.createTextNode(user.initials)); }, { once: true });
            el.appendChild(img);
        } else {
            el.textContent = user.initials;
        }
    }

    function paint(user) {
        setText("[data-auth-name]", user ? user.username : "");
        setText("[data-auth-first-name]", user ? user.firstName : "");
        setText("[data-auth-email]", user ? user.email : "");
        setText("[data-auth-since]", user ? formatDate(user.createdAt) : "");
        setText("[data-auth-last]", user ? formatDate(user.lastSignIn) : "");
        setText("[data-auth-provider]", user ? user.provider : "");
        document.querySelectorAll("[data-auth-avatar]").forEach(el => paintAvatar(el, user));
        if (user) setText("[data-auth-welcome]", `Welcome back, ${user.firstName}!`);
    }

    function showError(message) {
        const box = document.getElementById("auth-error");
        if (box) {
            box.textContent = message;
            box.hidden = false;
        } else if (window.Site?.toast) {
            window.Site.toast(message);
        }
    }

    function friendlyError(error) {
        switch (error?.code) {
            case "auth/popup-closed-by-user":
            case "auth/cancelled-popup-request":
                return "";
            case "auth/network-request-failed":
                return "You appear to be offline. Check your connection and try again.";
            case "auth/unauthorized-domain":
                return "Sign-in isn't enabled for this web address yet.";
            default:
                return error?.message || "Google sign-in failed. Please try again.";
        }
    }

    const Auth = {
        getCurrentUser: () => profile,
        isLoggedIn: () => !!auth.currentUser,

        onUser(callback) {
            listeners.add(callback);
            if (known) callback(profile);
            return () => listeners.delete(callback);
        },

        async signInWithGoogle() {
            const provider = new firebase.auth.GoogleAuthProvider();
            provider.setCustomParameters({ prompt: "select_account" });
            try {
                await auth.signInWithPopup(provider);
                return { success: true };
            } catch (error) {
                // Some mobile browsers block pop-ups; fall back to a full-page redirect.
                if (error?.code === "auth/popup-blocked" || error?.code === "auth/operation-not-supported-in-this-environment") {
                    await auth.signInWithRedirect(provider);
                    return { success: true, redirecting: true };
                }
                console.error("Google sign-in failed", error);
                return { success: false, message: friendlyError(error) };
            }
        },

        async logout() {
            try {
                await auth.signOut();
            } finally {
                window.location.href = "login.html";
            }
        }
    };

    window.Auth = Auth;

    // ---------- wire up controls ----------

    document.addEventListener("click", async event => {
        const signOut = event.target.closest('[data-action="sign-out"]');
        if (signOut) {
            event.preventDefault();
            signOut.disabled = true;
            Auth.logout();
            return;
        }

        const google = event.target.closest('[data-auth="google"]');
        if (google) {
            event.preventDefault();
            const label = google.querySelector("[data-label]");
            const original = label?.textContent;
            google.disabled = true;
            google.setAttribute("aria-busy", "true");
            if (label) label.textContent = "Signing in…";
            const box = document.getElementById("auth-error");
            if (box) box.hidden = true;

            const result = await Auth.signInWithGoogle();
            if (!result.success) {
                google.disabled = false;
                google.removeAttribute("aria-busy");
                if (label) label.textContent = original;
                if (result.message) showError(result.message);
            }
            // On success onAuthStateChanged below sends the user to the dashboard.
        }
    });

    // Surface errors from a redirect sign-in, if one was used.
    auth.getRedirectResult().catch(error => {
        const message = friendlyError(error);
        if (message) showError(message);
    });

    // ---------- react to sign-in state ----------

    auth.onAuthStateChanged(user => {
        profile = toProfile(user);
        known = true;
        document.documentElement.dataset.auth = user ? "in" : "out";

        if (!user && requiresAuth) {
            window.location.replace("login.html");
            return;
        }
        if (user && isAuthPage) {
            window.location.replace("dashboard.html");
            return;
        }

        paint(profile);
        listeners.forEach(callback => callback(profile));
        document.dispatchEvent(new CustomEvent("auth:user", { detail: profile }));
    });
})();
