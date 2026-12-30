// Единая точка входа ES Modules приложения Growing Landing (ЛР №15, задание 12)

import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { initDeveloperProfile, initGreeting } from "./profile.js";
import { initSessionVisits } from "./storage.js";
import { initProjectsControls } from "./projects.js";
import { initReviewsControls } from "./reviews.js";
import { hasContentSections, initContent, reload } from "./content.js";
import { hasBlogSection, initBlog, loadBlog } from "./blog.js";
import { runRestDemo } from "./rest-demo.js";

function initRestDemoButton() {
    const btn = document.querySelector("#rest-demo-btn");
    const note = document.querySelector("#rest-demo-note");
    if (!btn) return;

    btn.addEventListener("click", async () => {
        btn.disabled = true;
        if (note) {
            note.hidden = false;
            note.textContent = "Выполняем GET, POST, PUT, PATCH, DELETE…";
        }
        try {
            await runRestDemo();
            if (note) {
                note.textContent = "Готово! Откройте Console и Network (Fetch/XHR).";
            }
        } finally {
            btn.disabled = false;
        }
    });
}

async function init() {
    initTheme();
    initFAQ();
    initForm();
    initDeveloperProfile();
    initGreeting();
    initSessionVisits();

    initProjectsControls();
    initReviewsControls();
    initContent();
    initBlog();
    initRestDemoButton();

    const tasks = [];
    if (hasContentSections()) {
        tasks.push(reload());
    }
    if (hasBlogSection()) {
        tasks.push(loadBlog());
    }

    if (tasks.length) {
        await Promise.allSettled(tasks);
    }
}

init().catch(console.error);
