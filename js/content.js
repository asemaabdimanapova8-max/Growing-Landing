// Модуль параллельной загрузки локальных JSON-данных и повторной загрузки (ЛР №15, задания 04–07)

import { loadJSON } from "./api.js";
import { setProjects, setProjectsState } from "./projects.js";
import { setServices, setServicesState } from "./services.js";
import { setReviews, setReviewsState } from "./reviews.js";
import { updateProjectsStat } from "./profile.js";

let loading = false;
let initialized = false;

function getRetryButtons() {
    return [
        document.querySelector("#projects-retry"),
        document.querySelector("#services-retry"),
        document.querySelector("#reviews-retry")
    ].filter(Boolean);
}

function setRetryDisabled(disabled) {
    getRetryButtons().forEach((btn) => {
        btn.disabled = disabled;
    });
}

async function loadContent() {
    return Promise.all([
        loadJSON("projects.json"),
        loadJSON("services.json"),
        loadJSON("reviews.json")
    ]);
}

export function hasContentSections() {
    return Boolean(
        document.querySelector("#projects-list") ||
            document.querySelector("#services-list") ||
            document.querySelector("#review-card")
    );
}

export async function reload() {
    if (loading || !hasContentSections()) return;
    loading = true;
    setRetryDisabled(true);

    setProjectsState("loading", "Загружаем проекты...");
    setServicesState("loading", "Загружаем услуги...");
    setReviewsState("loading", "Загружаем отзывы...");

    try {
        const [projectsData, servicesData, reviewsData] = await loadContent();
        setProjects(projectsData);
        setServices(servicesData);
        setReviews(reviewsData);
        if (Array.isArray(projectsData)) {
            updateProjectsStat(projectsData.length);
        }
    } catch (err) {
        const message = `Ошибка загрузки данных (${err.message}). Проверьте запуск через HTTP-сервер и нажмите «Повторить».`;
        setProjectsState("error", message);
        setServicesState("error", message);
        setReviewsState("error", message);
        console.error("Ошибка загрузки локальных JSON:", err);
    } finally {
        loading = false;
        setRetryDisabled(false);
    }
}

export function initContent() {
    if (initialized) return;
    initialized = true;

    getRetryButtons().forEach((btn) => {
        btn.addEventListener("click", reload);
    });
}
