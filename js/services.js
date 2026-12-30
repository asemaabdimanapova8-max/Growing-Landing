// Модуль раздела услуг: динамический рендер из services.json и состояния

import { prefillOrderForm } from "./form.js";

let services = [];

function getElements() {
    return {
        statusEl: document.querySelector("#services-status"),
        retryBtn: document.querySelector("#services-retry"),
        container: document.querySelector("#services-list")
    };
}

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const iconEl = document.createElement("span");
    iconEl.classList.add("service-icon");
    iconEl.textContent = service.icon ?? "◈";

    const numberEl = document.createElement("span");
    numberEl.classList.add("card-number");
    numberEl.textContent = String(index + 1).padStart(2, "0");

    const titleEl = document.createElement("h3");
    titleEl.textContent = service.title;

    const descEl = document.createElement("p");
    descEl.textContent = service.description;

    const orderBtn = document.createElement("button");
    orderBtn.type = "button";
    orderBtn.className = "button button-outline order-service-btn";
    orderBtn.dataset.service = service.serviceValue || "landing";
    orderBtn.textContent = "Заказать";
    orderBtn.addEventListener("click", () => {
        prefillOrderForm(service.serviceValue || "landing", service.title);
    });

    const arrowEl = document.createElement("span");
    arrowEl.classList.add("card-arrow");
    arrowEl.textContent = "→";

    card.appendChild(iconEl);
    card.appendChild(numberEl);
    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(orderBtn);
    card.appendChild(arrowEl);

    return card;
}

export function setServicesState(state, message = "") {
    const { statusEl, retryBtn, container } = getElements();
    if (statusEl) {
        statusEl.classList.remove("is-loading", "is-error", "is-empty");
    }

    if (state === "loading") {
        if (statusEl) {
            statusEl.textContent = message || "Загружаем услуги...";
            statusEl.classList.add("is-loading");
            statusEl.hidden = false;
        }
        if (retryBtn) retryBtn.hidden = true;
        if (container) {
            container.replaceChildren();
            container.hidden = true;
        }
        return;
    }

    if (state === "error") {
        if (statusEl) {
            statusEl.textContent = message || "Не удалось загрузить услуги.";
            statusEl.classList.add("is-error");
            statusEl.hidden = false;
        }
        if (retryBtn) retryBtn.hidden = false;
        if (container) {
            container.replaceChildren();
            container.hidden = true;
        }
        return;
    }

    if (state === "empty") {
        if (statusEl) {
            statusEl.textContent = message || "Список услуг пока пуст.";
            statusEl.classList.add("is-empty");
            statusEl.hidden = false;
        }
        if (retryBtn) retryBtn.hidden = true;
        if (container) {
            container.replaceChildren();
            container.hidden = true;
        }
        return;
    }

    // success
    if (statusEl) {
        statusEl.textContent = "";
        statusEl.hidden = true;
    }
    if (retryBtn) retryBtn.hidden = true;
    if (container) container.hidden = false;
}

export function setServices(data) {
    services = Array.isArray(data) ? data : [];
    const { container } = getElements();

    if (services.length === 0) {
        setServicesState("empty");
        return;
    }

    if (container) {
        const cards = services.map((service, index) => createServiceCard(service, index));
        container.replaceChildren(...cards);
    }

    setServicesState("success");
}
