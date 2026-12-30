// Модуль переключения светлой и тёмной темы

import { getSavedTheme, saveTheme } from "./storage.js";

let initialized = false;

export function applyTheme(dark, themeBtn = document.querySelector(".theme-toggle")) {
    document.body.classList.toggle("dark", dark);
    if (!themeBtn) return;
    themeBtn.textContent = dark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute(
        "aria-label",
        dark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
    );
}

export function initTheme() {
    const themeBtn = document.querySelector(".theme-toggle");
    if (themeBtn) {
        themeBtn.disabled = false;
    }

    applyTheme(getSavedTheme() === "dark", themeBtn);

    if (initialized || !themeBtn) return;
    initialized = true;

    themeBtn.addEventListener("click", () => {
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark, themeBtn);
        saveTheme(dark ? "dark" : "light");
    });
}
