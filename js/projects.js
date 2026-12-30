// Модуль каталога проектов: фильтрация, поиск с debounce, сортировка, избранное и состояния

import {
    debounce,
    getSavedFavorites,
    getSavedFilters,
    saveFavorites,
    saveFilters
} from "./storage.js";

const ALLOWED_CATEGORIES = ["all", "landing", "shop", "app"];
const ALLOWED_TECHNOLOGIES = ["all", "HTML", "CSS", "JavaScript", "React"];
const ALLOWED_SORTS = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];
const PAGE_SIZE = 4;

let projects = [];
let favorites = [];
let currentCategory = "all";
let currentTechnology = "all";
let currentSortBy = "default";
let currentQuery = "";
let currentLimit = PAGE_SIZE;
let onlyFavorites = false;
let initialized = false;

function getElements() {
    return {
        statusEl: document.querySelector("#projects-status"),
        retryBtn: document.querySelector("#projects-retry"),
        listContainer: document.querySelector("#projects-list"),
        countEl: document.querySelector("#count"),
        emptyStateEl: document.querySelector("#empty-state"),
        showMoreBtn: document.querySelector("#show-more"),
        categoryButtons: document.querySelectorAll(".category[data-category]"),
        techSelect: document.querySelector("#tech"),
        sortSelect: document.querySelector("#sort"),
        searchInput: document.querySelector("#project-search"),
        clearSearchBtn: document.querySelector("#clear-search"),
        favoritesFilterBtn: document.querySelector("#favorites-filter"),
        favoritesCountEl: document.querySelector("#favorites-count")
    };
}

function restoreSavedState() {
    const savedFilters = getSavedFilters();
    if (savedFilters && typeof savedFilters === "object") {
        if (ALLOWED_CATEGORIES.includes(savedFilters.category)) {
            currentCategory = savedFilters.category;
        }
        if (ALLOWED_TECHNOLOGIES.includes(savedFilters.technology)) {
            currentTechnology = savedFilters.technology;
        }
        if (ALLOWED_SORTS.includes(savedFilters.sortBy)) {
            currentSortBy = savedFilters.sortBy;
        }
    }

    favorites = [...new Set(getSavedFavorites())];
}

function persistFilters() {
    saveFilters({
        category: currentCategory,
        technology: currentTechnology,
        sortBy: currentSortBy
    });
}

function updateFavoritesCounter() {
    const { favoritesCountEl } = getElements();
    if (favoritesCountEl) {
        favoritesCountEl.textContent = String(favorites.length);
    }
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter((item) => item !== id);
    } else {
        favorites.push(id);
    }
    saveFavorites(favorites);
    updateFavoritesCounter();
    updateProjects();
}

function searchProjects(items, query) {
    const q = query.trim().toLowerCase();
    if (!q) return items;

    return items.filter(
        (project) =>
            project.title.toLowerCase().includes(q) ||
            project.description.toLowerCase().includes(q) ||
            project.technologies.some((tech) => tech.toLowerCase().includes(q))
    );
}

function filterByCategory(items, category) {
    if (category === "all") return items;
    return items.filter((project) => project.category === category);
}

function filterByTechnology(items, technology) {
    if (technology === "all") return items;
    return items.filter((project) => project.technologies.includes(technology));
}

function filterFavorites(items) {
    return onlyFavorites ? items.filter((project) => favorites.includes(project.id)) : items;
}

function sortProjects(items, sortBy) {
    const copy = [...items];
    switch (sortBy) {
        case "name-asc":
            copy.sort((a, b) => a.title.localeCompare(b.title, "ru"));
            break;
        case "name-desc":
            copy.sort((a, b) => b.title.localeCompare(a.title, "ru"));
            break;
        case "rating-desc":
            copy.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            copy.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }
    return copy;
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-item-card");

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    img.loading = "lazy";
    img.classList.add("project-item-image");

    const header = document.createElement("div");
    header.classList.add("project-item-header");

    const title = document.createElement("h3");
    title.classList.add("project-item-title");
    title.textContent = project.title;

    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.textContent = isFavorite ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFavorite));
    heart.setAttribute("aria-label", `Избранное: ${project.title}`);
    heart.title = isFavorite ? "Убрать из избранного" : "Добавить в избранное";
    heart.addEventListener("click", () => toggleFavorite(project.id));

    header.appendChild(title);
    header.appendChild(heart);

    const desc = document.createElement("p");
    desc.classList.add("project-item-desc");
    desc.textContent = project.description;

    const techsWrap = document.createElement("div");
    techsWrap.classList.add("project-item-techs");
    project.technologies.forEach((tech) => {
        const badge = document.createElement("span");
        badge.classList.add("project-tech-tag");
        badge.textContent = tech;
        techsWrap.appendChild(badge);
    });

    const meta = document.createElement("div");
    meta.classList.add("project-item-meta");

    const ratingEl = document.createElement("span");
    ratingEl.textContent = `Рейтинг: ${project.rating}/5`;

    const yearEl = document.createElement("span");
    yearEl.textContent = `Год: ${project.year}`;

    meta.appendChild(ratingEl);
    meta.appendChild(yearEl);

    card.appendChild(img);
    card.appendChild(header);
    card.appendChild(desc);
    card.appendChild(techsWrap);
    card.appendChild(meta);

    return card;
}

export function setProjectsState(state, message = "") {
    const els = getElements();
    if (els.statusEl) {
        els.statusEl.classList.remove("is-loading", "is-error", "is-empty");
    }

    if (state === "loading") {
        if (els.statusEl) {
            els.statusEl.textContent = message || "Загружаем проекты...";
            els.statusEl.classList.add("is-loading");
            els.statusEl.hidden = false;
        }
        if (els.retryBtn) els.retryBtn.hidden = true;
        if (els.listContainer) {
            els.listContainer.replaceChildren();
            els.listContainer.hidden = true;
        }
        if (els.emptyStateEl) els.emptyStateEl.classList.add("hidden");
        if (els.showMoreBtn) els.showMoreBtn.classList.add("hidden");
        if (els.countEl) els.countEl.hidden = true;
        return;
    }

    if (state === "error") {
        if (els.statusEl) {
            els.statusEl.textContent = message || "Не удалось загрузить проекты.";
            els.statusEl.classList.add("is-error");
            els.statusEl.hidden = false;
        }
        if (els.retryBtn) els.retryBtn.hidden = false;
        if (els.listContainer) {
            els.listContainer.replaceChildren();
            els.listContainer.hidden = true;
        }
        if (els.emptyStateEl) els.emptyStateEl.classList.add("hidden");
        if (els.showMoreBtn) els.showMoreBtn.classList.add("hidden");
        if (els.countEl) els.countEl.hidden = true;
        return;
    }

    if (state === "empty") {
        if (els.statusEl) {
            els.statusEl.textContent = message || "Список проектов пока пуст.";
            els.statusEl.classList.add("is-empty");
            els.statusEl.hidden = false;
        }
        if (els.retryBtn) els.retryBtn.hidden = true;
        if (els.listContainer) {
            els.listContainer.replaceChildren();
            els.listContainer.hidden = true;
        }
        if (els.emptyStateEl) els.emptyStateEl.classList.add("hidden");
        if (els.showMoreBtn) els.showMoreBtn.classList.add("hidden");
        if (els.countEl) {
            els.countEl.textContent = "Найдено: 0 из 0 (показано: 0)";
            els.countEl.hidden = false;
        }
        return;
    }

    // success
    if (els.statusEl) {
        els.statusEl.textContent = "";
        els.statusEl.hidden = true;
    }
    if (els.retryBtn) els.retryBtn.hidden = true;
    if (els.listContainer) els.listContainer.hidden = false;
    if (els.countEl) els.countEl.hidden = false;
}

export function updateProjects() {
    const els = getElements();
    if (!projects.length) return;

    let processed = searchProjects(projects, currentQuery);
    processed = filterByCategory(processed, currentCategory);
    processed = filterByTechnology(processed, currentTechnology);
    processed = filterFavorites(processed);
    processed = sortProjects(processed, currentSortBy);

    if (els.listContainer) {
        const cards = processed.slice(0, currentLimit).map(createProjectCard);
        els.listContainer.replaceChildren(...cards);
    }

    if (els.countEl) {
        const shownCount = Math.min(processed.length, currentLimit);
        els.countEl.textContent = `Найдено: ${processed.length} из ${projects.length} (показано: ${shownCount})`;
    }

    if (els.emptyStateEl) {
        els.emptyStateEl.classList.toggle("hidden", processed.length !== 0);
    }
    if (els.showMoreBtn) {
        els.showMoreBtn.classList.toggle("hidden", currentLimit >= processed.length);
    }
}

export function setProjects(data) {
    projects = Array.isArray(data) ? data : [];
    currentLimit = PAGE_SIZE;

    if (projects.length === 0) {
        updateFavoritesCounter();
        setProjectsState("empty");
        return;
    }

    const validIds = new Set(projects.map((project) => project.id));
    favorites = [...new Set(favorites.filter((id) => validIds.has(id)))];
    saveFavorites(favorites);
    updateFavoritesCounter();

    setProjectsState("success");
    updateProjects();
}

export function getProjectsCount() {
    return projects.length;
}

export function initProjectsControls() {
    if (initialized) return;
    restoreSavedState();
    const els = getElements();
    if (!els.listContainer) return;
    initialized = true;

    els.categoryButtons.forEach((btn) => {
        btn.classList.toggle("is-selected", btn.dataset.category === currentCategory);
        btn.addEventListener("click", () => {
            els.categoryButtons.forEach((item) => item.classList.remove("is-selected"));
            btn.classList.add("is-selected");

            currentCategory = btn.dataset.category;
            currentLimit = PAGE_SIZE;
            persistFilters();
            updateProjects();
        });
    });

    if (els.techSelect) {
        els.techSelect.value = currentTechnology;
        els.techSelect.addEventListener("change", () => {
            currentTechnology = els.techSelect.value;
            currentLimit = PAGE_SIZE;
            persistFilters();
            updateProjects();
        });
    }

    if (els.sortSelect) {
        els.sortSelect.value = currentSortBy;
        els.sortSelect.addEventListener("change", () => {
            currentSortBy = els.sortSelect.value;
            currentLimit = PAGE_SIZE;
            persistFilters();
            updateProjects();
        });
    }

    if (els.favoritesFilterBtn) {
        els.favoritesFilterBtn.addEventListener("click", () => {
            onlyFavorites = !onlyFavorites;
            els.favoritesFilterBtn.classList.toggle("is-selected", onlyFavorites);
            els.favoritesFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
            currentLimit = PAGE_SIZE;
            updateProjects();
        });
    }

    if (els.showMoreBtn) {
        els.showMoreBtn.addEventListener("click", () => {
            currentLimit += PAGE_SIZE;
            updateProjects();
        });
    }

    const delayedUpdate = debounce(() => {
        updateProjects();
    }, 300);

    if (els.searchInput) {
        els.searchInput.addEventListener("input", () => {
            currentQuery = els.searchInput.value;
            currentLimit = PAGE_SIZE;
            if (currentQuery.trim() === "") {
                delayedUpdate.cancel();
                updateProjects();
            } else {
                delayedUpdate();
            }
        });
    }

    if (els.clearSearchBtn) {
        els.clearSearchBtn.addEventListener("click", () => {
            delayedUpdate.cancel();
            if (els.searchInput) {
                els.searchInput.value = "";
                els.searchInput.focus();
            }
            currentQuery = "";
            currentLimit = PAGE_SIZE;
            updateProjects();
        });
    }

    updateFavoritesCounter();
}
