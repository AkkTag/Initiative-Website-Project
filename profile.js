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

    // ---------- account preferences ----------

    const preferredNameForm = document.getElementById("preferred-name-form");
    const preferredNameInput = document.getElementById("preferred-name");
    const accountNameForm = document.getElementById("account-name-form");
    const accountNameInput = document.getElementById("account-name");
    const photoInput = document.getElementById("profile-photo");
    const resetPhotoButton = document.getElementById("reset-profile-photo");
    const settingsStatus = document.getElementById("profile-settings-status");

    function setSettingsStatus(message, isError = false) {
        settingsStatus.textContent = message;
        settingsStatus.classList.toggle("is-error", isError);
    }

    window.Auth.onUser(user => {
        preferredNameInput.value = user?.preferredName || "";
        accountNameInput.value = user?.originalName || "";
        resetPhotoButton.hidden = !user?.hasCustomPhoto;
    });

    accountNameForm.addEventListener("submit", async event => {
        event.preventDefault();
        const saveButton = accountNameForm.querySelector('button[type="submit"]');
        saveButton.disabled = true;
        setSettingsStatus("Saving account name...");
        try {
            await window.Auth.updateAccountName(accountNameInput.value);
            setSettingsStatus("Account name saved.");
        } catch (error) {
            console.error("Could not update account name:", error);
            setSettingsStatus(error.message || "Could not update your account name. Please try again.", true);
        } finally {
            saveButton.disabled = false;
        }
    });

    preferredNameForm.addEventListener("submit", async event => {
        event.preventDefault();
        const saveButton = preferredNameForm.querySelector('button[type="submit"]');
        saveButton.disabled = true;
        setSettingsStatus("Saving preferred name...");
        try {
            await window.Auth.updateProfilePreferences({ preferredName: preferredNameInput.value });
            setSettingsStatus("Preferred name saved.");
        } catch (error) {
            console.error("Could not save preferred name:", error);
            setSettingsStatus(error.message || "Could not save your preferred name. Please try again.", true);
        } finally {
            saveButton.disabled = false;
        }
    });

    function resizeProfilePhoto(file) {
        return new Promise((resolve, reject) => {
            if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
                reject(new Error("Choose a JPG, PNG, or WebP image."));
                return;
            }
            if (file.size > 10 * 1024 * 1024) {
                reject(new Error("Choose an image smaller than 10 MB."));
                return;
            }

            const objectUrl = URL.createObjectURL(file);
            const image = new Image();
            image.onload = () => {
                try {
                    if (image.width > 6000 || image.height > 6000) {
                        throw new Error("Choose an image with dimensions no larger than 6000 by 6000 pixels.");
                    }
                    const side = Math.min(image.width, image.height);
                    const canvas = document.createElement("canvas");
                    canvas.width = 256;
                    canvas.height = 256;
                    const context = canvas.getContext("2d");
                    if (!context) throw new Error("Your browser could not process that image.");
                    context.fillStyle = "#FFFFFF";
                    context.fillRect(0, 0, canvas.width, canvas.height);
                    context.drawImage(
                        image,
                        (image.width - side) / 2,
                        (image.height - side) / 2,
                        side,
                        side,
                        0,
                        0,
                        canvas.width,
                        canvas.height
                    );
                    const photoDataUrl = canvas.toDataURL("image/jpeg", 0.82);
                    if (photoDataUrl.length > 700000) {
                        throw new Error("That image could not be compressed enough. Choose another image.");
                    }
                    resolve(photoDataUrl);
                } catch (error) {
                    reject(error);
                } finally {
                    URL.revokeObjectURL(objectUrl);
                }
            };
            image.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                reject(new Error("That image could not be opened. Choose a different file."));
            };
            image.src = objectUrl;
        });
    }

    photoInput.addEventListener("change", async () => {
        const file = photoInput.files?.[0];
        if (!file) return;

        photoInput.disabled = true;
        resetPhotoButton.disabled = true;
        setSettingsStatus("Preparing profile picture...");
        try {
            const photoDataUrl = await resizeProfilePhoto(file);
            await window.Auth.updateProfilePreferences({ photoDataUrl });
            setSettingsStatus("Profile picture updated.");
        } catch (error) {
            console.error("Could not update profile picture:", error);
            setSettingsStatus(error.message || "Could not update your profile picture. Please try again.", true);
        } finally {
            photoInput.value = "";
            photoInput.disabled = false;
            resetPhotoButton.disabled = false;
        }
    });

    resetPhotoButton.addEventListener("click", async () => {
        resetPhotoButton.disabled = true;
        photoInput.disabled = true;
        setSettingsStatus("Restoring Google profile picture...");
        try {
            await window.Auth.updateProfilePreferences({ photoDataUrl: "" });
            setSettingsStatus("Google profile picture restored.");
        } catch (error) {
            console.error("Could not restore Google profile picture:", error);
            setSettingsStatus(error.message || "Could not restore your Google profile picture. Please try again.", true);
        } finally {
            resetPhotoButton.disabled = false;
            photoInput.disabled = false;
        }
    });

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

    // ---------- account deletion ----------

    const deleteDialog = document.getElementById("delete-account-dialog");
    const deleteForm = document.getElementById("delete-account-form");
    const deleteConfirmation = document.getElementById("delete-confirmation");
    const deletePassword = document.getElementById("delete-password");
    const deletePasswordWrap = document.getElementById("delete-password-wrap");
    const deleteStatus = document.getElementById("delete-account-status");
    const confirmDeleteButton = document.getElementById("confirm-delete-account");
    let deleteProvider = "";

    document.getElementById("delete-account").addEventListener("click", () => {
        const user = window.Auth.getCurrentUser();
        deleteProvider = user?.provider || "Email";
        deletePasswordWrap.hidden = deleteProvider !== "Email";
        deletePassword.required = deleteProvider === "Email";
        deleteForm.reset();
        confirmDeleteButton.disabled = true;
        deleteStatus.textContent = deleteProvider !== "Email"
            ? `You will be asked to sign in with ${deleteProvider} again to verify this request.`
            : "Enter your current password to verify this request.";
        deleteDialog.returnValue = "";
        deleteDialog.showModal();
        deleteConfirmation.focus();
    });

    deleteConfirmation.addEventListener("input", () => {
        confirmDeleteButton.disabled = deleteConfirmation.value.trim() !== "DELETE"
            || (deleteProvider === "Email" && !deletePassword.value);
    });
    deletePassword.addEventListener("input", () => {
        confirmDeleteButton.disabled = deleteConfirmation.value.trim() !== "DELETE"
            || (deleteProvider === "Email" && !deletePassword.value);
    });

    deleteForm.addEventListener("submit", async event => {
        if (event.submitter?.value !== "confirm") return;
        event.preventDefault();
        if (deleteConfirmation.value.trim() !== "DELETE") return;

        confirmDeleteButton.disabled = true;
        deleteStatus.textContent = "Verifying and deleting your account…";
        try {
            await window.Auth.deleteCurrentAccount(deletePassword.value);
            deleteStatus.textContent = "Your account has been deleted.";
            window.location.replace("index.html");
        } catch (error) {
            console.error("Could not delete account:", error);
            deleteStatus.textContent = error.message || "Could not delete your account. Please try again.";
            confirmDeleteButton.disabled = false;
        }
    });
})();
