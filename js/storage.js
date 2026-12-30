// Модуль работы с localStorage, sessionStorage и утилитой debounce

export function safeReadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
    } catch (err) {
        console.warn(`Ошибка чтения JSON из localStorage["${key}"]:`, err);
        return fallback;
    }
}

export function safeWriteJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
        console.warn(`Ошибка записи JSON в localStorage["${key}"]:`, err);
    }
}

export function getSavedTheme() {
    try {
        return localStorage.getItem("theme");
    } catch {
        return null;
    }
}

export function saveTheme(theme) {
    try {
        localStorage.setItem("theme", theme);
    } catch (err) {
        console.warn("Не удалось сохранить тему:", err);
    }
}

export function getSavedFilters() {
    return safeReadJSON("filters", {});
}

export function saveFilters(filters) {
    safeWriteJSON("filters", filters);
}

export function getSavedFavorites() {
    const raw = safeReadJSON("favorites", []);
    return Array.isArray(raw) ? raw : [];
}

export function saveFavorites(favorites) {
    safeWriteJSON("favorites", favorites);
}

export function getSavedDraft() {
    try {
        return localStorage.getItem("draft") ?? "";
    } catch {
        return "";
    }
}

export function saveDraft(text) {
    try {
        localStorage.setItem("draft", text);
    } catch (err) {
        console.warn("Не удалось сохранить черновик:", err);
    }
}

export function clearDraft() {
    try {
        localStorage.removeItem("draft");
    } catch (err) {
        console.warn("Не удалось удалить черновик:", err);
    }
}

export function initSessionVisits() {
    const sessionVisitsEl = document.querySelector("#session-visits");
    let visits = 1;
    try {
        visits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
        sessionStorage.setItem("visits", String(visits));
    } catch {
        visits = 1;
    }
    if (sessionVisitsEl) {
        sessionVisitsEl.textContent = `Загрузок в этой вкладке: ${visits}`;
    }
    return visits;
}

export function debounce(fn, delay = 300) {
    let timerId;
    const debounced = (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
    debounced.cancel = () => clearTimeout(timerId);
    return debounced;
}
