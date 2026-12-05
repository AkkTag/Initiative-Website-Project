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
//   [data-auth-name]        preferred name (or account name when unset)
//   [data-auth-original-name] account display name
//   [data-auth-first-name]  first name or preferred name
//   [data-auth-email]       email address
//   [data-auth-avatar]      photo (or initials when there is no photo)
//   [data-auth-welcome]     "Welcome back, <first name>!"
//   [data-auth-since]       account creation date
//   [data-auth-last]        last sign-in date
//   [data-action="sign-out"] buttons sign the user out
//   [data-auth="google"]    buttons start Google sign-in
//   [data-auth-form]         email/password sign-in or account creation
//
// Public API (window.Auth):
//   Auth.getCurrentUser()  -> profile object or null
//   Auth.onUser(callback)  -> runs now (if known) and on every change
//   Auth.updateProfilePreferences(updates) -> persists preferred name/photo
//   Auth.signInWithGoogle(), Auth.signInWithEmail(), Auth.createEmailAccount(), Auth.logout()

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
    let profilePreferences = {};
    let preferencesReady = Promise.resolve();
    let userGeneration = 0;
    let pendingSignupSetup = false;
    const listeners = new Set();

    function formatDate(value) {
        if (!value) return "";
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return "";
        return date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    }

    function toProfile(user, preferences = {}) {
        if (!user) return null;
        const savedAccountName = typeof preferences.accountName === "string" ? preferences.accountName.trim() : "";
        const originalName = (savedAccountName || user.displayName || (user.email || "").split("@")[0] || "Student").trim();
        const preferredName = typeof preferences.preferredName === "string" ? preferences.preferredName.trim() : "";
        const name = preferredName || originalName;
        const parts = name.split(/\s+/).filter(Boolean);
        const initials = ((parts[0]?.[0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase() || "S";
        const photoDataUrl = typeof preferences.photoDataUrl === "string"
            && preferences.photoDataUrl.length <= 700000
            && /^data:image\/jpeg;base64,/i.test(preferences.photoDataUrl)
            ? preferences.photoDataUrl
            : "";
        return {
            uid: user.uid,
            username: name,
            firstName: preferredName || parts[0] || name,
            originalName,
            preferredName,
            initials,
            email: user.email || "",
            photoURL: photoDataUrl || user.photoURL || "",
            hasCustomPhoto: !!photoDataUrl,
            role: "Student Account",
            provider: (() => {
                const providerId = (user.providerData || []).find(item => ["google.com", "microsoft.com", "yahoo.com"].includes(item.providerId))?.providerId;
                return ({ "google.com": "Google", "microsoft.com": "Microsoft", "yahoo.com": "Yahoo" })[providerId]
                    || (user.providerData || []).some(item => item.providerId === "password") && "Email"
                    || "Email";
            })(),
            providerIds: (user.providerData || []).map(item => item.providerId),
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
        setText("[data-auth-original-name]", user ? user.originalName : "");
        document.querySelectorAll("[data-auth-avatar]").forEach(el => paintAvatar(el, user));
        if (user) setText("[data-auth-welcome]", `Welcome back, ${user.firstName}!`);
    }

    function notifyProfile() {
        paint(profile);
        listeners.forEach(callback => callback(profile));
        document.dispatchEvent(new CustomEvent("auth:user", { detail: profile }));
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

    function showNotice(message) {
        let box = document.getElementById("auth-notice");
        if (!box) {
            box = document.createElement("p");
            box.id = "auth-notice";
            box.className = "auth-notice";
            box.setAttribute("role", "status");
            document.getElementById("auth-error")?.after(box);
        }
        box.textContent = message;
        box.hidden = false;
        const error = document.getElementById("auth-error");
        if (error) error.hidden = true;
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
            case "auth/invalid-email":
                return "Enter a valid email address.";
            case "auth/user-not-found":
            case "auth/wrong-password":
            case "auth/invalid-credential":
                return "The email or password is incorrect.";
            case "auth/email-already-in-use":
                return "An account already uses this email. Try signing in instead.";
            case "auth/weak-password":
                return "Choose a stronger password with at least 8 characters.";
            case "auth/operation-not-allowed":
                return "This sign-in method is not enabled yet. Enable it in the Firebase Authentication settings.";
            case "auth/account-exists-with-different-credential":
                return "An account with this email already uses another sign-in method. Sign in with that method first.";
            case "auth/too-many-requests":
                return "Too many attempts. Wait a little and try again.";
            default:
                return "Authentication failed. Please try again.";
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

        async updateProfilePreferences(updates) {
            const user = auth.currentUser;
            if (!user) throw new Error("You must be signed in to update your profile.");

            const data = {};
            if (Object.prototype.hasOwnProperty.call(updates, "preferredName")) {
                if (typeof updates.preferredName !== "string" || updates.preferredName.trim().length > 40) {
                    throw new Error("Preferred name must be 40 characters or fewer.");
                }
                data.preferredName = updates.preferredName.trim();
            }
            if (Object.prototype.hasOwnProperty.call(updates, "photoDataUrl")) {
                if (typeof updates.photoDataUrl !== "string"
                    || (updates.photoDataUrl !== "" && (
                        updates.photoDataUrl.length > 700000
                        || !/^data:image\/jpeg;base64,/i.test(updates.photoDataUrl)
                    ))) {
                    throw new Error("That profile picture couldn't be saved. Please choose another image.");
                }
                data.photoDataUrl = updates.photoDataUrl;
            }
            if (!Object.keys(data).length) return;

            await preferencesReady;
            const db = window.firestoreDb;
            if (!db) throw new Error("Profile settings are unavailable right now.");
            await db.collection("users").doc(user.uid).collection("appData").doc("profile")
                .set(data, { merge: true });

            if (auth.currentUser?.uid === user.uid) {
                profilePreferences = { ...profilePreferences, ...data };
                profile = toProfile(user, profilePreferences);
                notifyProfile();
            }
        },

        async updateAccountName(name) {
            const user = auth.currentUser;
            const cleanName = typeof name === "string" ? name.trim() : "";
            if (!user) throw new Error("You must be signed in to update your account name.");
            if (!cleanName) throw new Error("Name can't be blank.");
            if (cleanName.length > 80) throw new Error("Name must be 80 characters or fewer.");
            try {
                await user.updateProfile({ displayName: cleanName });
                await preferencesReady;
                if (window.firestoreDb) {
                    await window.firestoreDb.collection("users").doc(user.uid)
                        .collection("appData").doc("profile").set({ accountName: cleanName }, { merge: true });
                }
                profilePreferences = { ...profilePreferences, accountName: cleanName };
                profile = toProfile(user, profilePreferences);
                notifyProfile();
            } catch (error) {
                console.error("Account name update failed", error);
                throw new Error("Could not update your account name. Please try again.");
            }
        },

        async signInWithProvider(providerName) {
            const providerIds = { google: "google.com", microsoft: "microsoft.com", yahoo: "yahoo.com" };
            const providerId = providerIds[providerName];
            if (!providerId) return { success: false, message: "That sign-in provider is not supported." };
            const provider = providerName === "google"
                ? new firebase.auth.GoogleAuthProvider()
                : new firebase.auth.OAuthProvider(providerId);
            provider.setCustomParameters({ prompt: "select_account" });
            if (providerName === "microsoft" || providerName === "yahoo") {
                provider.addScope("email");
                provider.addScope("profile");
            }
            try {
                await auth.signInWithPopup(provider);
                return { success: true };
            } catch (error) {
                // Some mobile browsers block pop-ups; fall back to a full-page redirect.
                if (error?.code === "auth/popup-blocked" || error?.code === "auth/operation-not-supported-in-this-environment") {
                    await auth.signInWithRedirect(provider);
                    return { success: true, redirecting: true };
                }
                console.error(`${providerName} sign-in failed`, error);
                return { success: false, message: friendlyError(error) };
            }
        },

        async signInWithGoogle() { return this.signInWithProvider("google"); },

        async signInWithEmail(email, password) {
            try {
                await auth.signInWithEmailAndPassword(email, password);
                return { success: true };
            } catch (error) {
                console.error("Email sign-in failed", error);
                return { success: false, message: friendlyError(error) };
            }
        },

        async createEmailAccount(name, email, password) {
            let createdUser = null;
            try {
                const cleanName = name.trim();
                if (!cleanName) return { success: false, message: "Enter your name to create an account." };
                if (cleanName.length > 80) return { success: false, message: "Name must be 80 characters or fewer." };
                // Firebase signs the user in before the display-name write completes.
                // Hold the auth-page redirect until both name writes have finished.
                pendingSignupSetup = true;
                const credential = await auth.createUserWithEmailAndPassword(email, password);
                createdUser = credential.user;
                await credential.user.updateProfile({ displayName: cleanName });
                await window.firestoreDb.collection("users").doc(credential.user.uid)
                    .collection("appData").doc("profile").set({ accountName: cleanName }, { merge: true });
                profilePreferences = { ...profilePreferences, accountName: cleanName };
                // Auth state may have fired before displayName was saved. Refresh the
                // current user's profile so the signup name is used immediately.
                if (auth.currentUser?.uid === credential.user.uid) {
                    profile = toProfile(credential.user, profilePreferences);
                    notifyProfile();
                }
                pendingSignupSetup = false;
                window.location.replace("dashboard.html");
                return { success: true };
            } catch (error) {
                console.error("Email account creation failed", error);
                pendingSignupSetup = false;
                if (createdUser && auth.currentUser?.uid === createdUser.uid) {
                    // Preserve the signup value if Firebase Auth accepted the account
                    // but its display-name update failed.
                    try {
                        const fallbackName = name.trim();
                        await window.firestoreDb.collection("users").doc(createdUser.uid)
                            .collection("appData").doc("profile").set({ accountName: fallbackName }, { merge: true });
                        profilePreferences = { ...profilePreferences, accountName: fallbackName };
                        profile = toProfile(createdUser, profilePreferences);
                    } catch (profileError) {
                        console.error("Could not save the signup name to the app profile", profileError);
                    }
                    window.location.replace("dashboard.html");
                    return { success: true };
                }
                return { success: false, message: friendlyError(error) };
            }
        },

        async sendPasswordReset(email) {
            try {
                await auth.sendPasswordResetEmail(email);
                return { success: true };
            } catch (error) {
                console.error("Password reset request failed", error);
                return { success: false, message: friendlyError(error) };
            }
        },

        async deleteCurrentAccount(password) {
            const user = auth.currentUser;
            if (!user) throw new Error("You must be signed in to delete your account.");
            const providers = user.providerData || [];
            const oauthProvider = providers.find(item => ["google.com", "microsoft.com", "yahoo.com"].includes(item.providerId));
            const emailProvider = providers.find(item => item.providerId === "password");
            try {
                if (oauthProvider) {
                    const provider = oauthProvider.providerId === "google.com"
                        ? new firebase.auth.GoogleAuthProvider()
                        : new firebase.auth.OAuthProvider(oauthProvider.providerId);
                    provider.setCustomParameters({ prompt: "select_account" });
                    await user.reauthenticateWithPopup(provider);
                } else if (emailProvider) {
                    if (!password) throw new Error("Enter your password to verify your identity.");
                    const credential = firebase.auth.EmailAuthProvider.credential(user.email, password);
                    await user.reauthenticateWithCredential(credential);
                } else {
                    throw new Error("This sign-in method can't verify account deletion here. Contact support for help.");
                }

                const db = window.firestoreDb;
                if (!db) throw new Error("Saved account data is unavailable right now. Please try again later.");
                const appData = db.collection("users").doc(user.uid).collection("appData");
                // These are the account-scoped Firestore documents currently used by the site.
                await Promise.all([appData.doc("profile").delete(), appData.doc("progress").delete()]);
                try { localStorage.removeItem(`starr.progress.${user.uid}.v1`); }
                catch (_) { /* local storage may be unavailable */ }
                await user.delete();
                return { success: true };
            } catch (error) {
                console.error("Account deletion failed", error);
                if (error?.code === "auth/requires-recent-login") {
                    throw new Error("For your security, sign out, sign back in, and try deleting your account again.");
                }
                if (error?.code === "auth/wrong-password" || error?.code === "auth/invalid-credential") {
                    throw new Error("That password is incorrect. Check it and try again.");
                }
                if (error?.code === "auth/popup-closed-by-user" || error?.code === "auth/cancelled-popup-request") {
                throw new Error("Provider verification was canceled. Your account has not been deleted.");
                }
                throw error;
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

        const social = event.target.closest('[data-auth="google"], [data-auth="microsoft"], [data-auth="yahoo"]');
        if (social) {
            event.preventDefault();
            const providerName = social.dataset.auth;
            const label = social.querySelector("[data-label]");
            const original = label?.textContent;
            social.disabled = true;
            social.setAttribute("aria-busy", "true");
            if (label) label.textContent = "Signing in…";
            const box = document.getElementById("auth-error");
            if (box) box.hidden = true;

            const result = await Auth.signInWithProvider(providerName);
            if (!result.success) {
                social.disabled = false;
                social.removeAttribute("aria-busy");
                if (label) label.textContent = original;
                if (result.message) showError(result.message);
            }
            // On success onAuthStateChanged sends the user to the dashboard.
        }

        const reset = event.target.closest('[data-auth="reset-password"]');
        if (reset) {
            event.preventDefault();
            const emailInput = document.querySelector('[data-auth-form="login"] [name="email"]');
            const email = emailInput?.value.trim();
            if (!email) {
                showError("Enter your email address above, then choose Forgot password again.");
                emailInput?.focus();
                return;
            }
            reset.disabled = true;
            const result = await Auth.sendPasswordReset(email);
            reset.disabled = false;
            if (result.success) showNotice("If an account exists for that email, a password reset link has been sent.");
            else showError(result.message);
        }
    });

    document.querySelectorAll("[data-auth-form]").forEach(form => {
        form.addEventListener("submit", async event => {
            event.preventDefault();
            const values = new FormData(form);
            const email = String(values.get("email") || "").trim();
            const password = String(values.get("password") || "");
            const isSignup = form.dataset.authForm === "signup";
            const submit = form.querySelector('[type="submit"]');
            const original = submit.textContent;
            submit.disabled = true;
            submit.textContent = isSignup ? "Creating account…" : "Signing in…";
            const errorBox = document.getElementById("auth-error");
            const noticeBox = document.getElementById("auth-notice");
            if (errorBox) errorBox.hidden = true;
            if (noticeBox) noticeBox.hidden = true;

            const result = isSignup
                ? await Auth.createEmailAccount(String(values.get("name") || ""), email, password)
                : await Auth.signInWithEmail(email, password);
            if (!result.success) {
                submit.disabled = false;
                submit.textContent = original;
                showError(result.message);
            }
            // Successful authentication redirects via onAuthStateChanged.
        });
    });

    // Surface errors from a redirect sign-in, if one was used.
    auth.getRedirectResult().catch(error => {
        const message = friendlyError(error);
        if (message) showError(message);
    });

    // ---------- react to sign-in state ----------

    auth.onAuthStateChanged(user => {
        const generation = ++userGeneration;
        profilePreferences = {};
        preferencesReady = Promise.resolve();
        profile = toProfile(user);
        known = true;
        document.documentElement.dataset.auth = user ? "in" : "out";

        if (!user && requiresAuth) {
            window.location.replace("login.html");
            return;
        }
        if (user && isAuthPage) {
            if (pendingSignupSetup) return;
            window.location.replace("dashboard.html");
            return;
        }

        notifyProfile();

        if (user && window.firestoreDb) {
            preferencesReady = window.firestoreDb.collection("users").doc(user.uid)
                .collection("appData").doc("profile").get()
                .then(snapshot => {
                    if (generation !== userGeneration) return;
                    profilePreferences = snapshot.exists ? snapshot.data() : {};
                    profile = toProfile(user, profilePreferences);
                    notifyProfile();
                })
                .catch(error => {
                    console.error("Could not load profile preferences from Firestore:", error);
                    window.Site?.toast("Could not load your profile preferences.");
                });
        }
    });
})();
