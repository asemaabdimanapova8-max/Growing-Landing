// Модуль слайдера отзывов: динамическая загрузка, сброс индекса, автопрокрутка и состояния

let reviews = [];
let currentIndex = 0;
let sliderIntervalId = null;
let initialized = false;

function getElements() {
    return {
        statusEl: document.querySelector("#reviews-status"),
        retryBtn: document.querySelector("#reviews-retry"),
        slider: document.querySelector(".reviews-slider"),
        cardEl: document.querySelector("#review-card"),
        controlsEl: document.querySelector(".review-controls"),
        textEl: document.querySelector("#review-text"),
        authorEl: document.querySelector("#review-author"),
        roleEl: document.querySelector("#review-role"),
        avatarEl: document.querySelector(".review-avatar"),
        starsEl: document.querySelector(".review-stars"),
        counterEl: document.querySelector("#review-counter"),
        prevBtn: document.querySelector("#prev-review"),
        nextBtn: document.querySelector("#next-review")
    };
}

function getInitials(review) {
    if (review.initials) return review.initials;
    return String(review.author || "?")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("");
}

function renderSlide() {
    if (!reviews.length) return;
    const els = getElements();
    const review = reviews[currentIndex];
    const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));

    if (els.textEl) els.textContent = review.text;
    if (els.authorEl) els.authorEl.textContent = review.author;
    if (els.roleEl) els.roleEl.textContent = review.role;
    if (els.avatarEl) els.avatarEl.textContent = getInitials(review);
    if (els.starsEl) {
        els.starsEl.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
        els.starsEl.setAttribute("aria-label", `Рейтинг ${rating} из 5`);
    }
    if (els.counterEl) {
        const currentFormatted = String(currentIndex + 1).padStart(2, "0");
        const totalFormatted = String(reviews.length).padStart(2, "0");
        els.counterEl.textContent = `${currentFormatted} / ${totalFormatted}`;
    }
}

export function stopSlider() {
    if (sliderIntervalId !== null) {
        clearInterval(sliderIntervalId);
        sliderIntervalId = null;
    }
}

export function startSlider() {
    if (sliderIntervalId !== null || reviews.length <= 1) return;
    sliderIntervalId = setInterval(nextSlide, 5000);
}

export function nextSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

export function prevSlide() {
    if (!reviews.length) return;
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

export function setReviewsState(state, message = "") {
    const els = getElements();
    if (els.statusEl) {
        els.statusEl.classList.remove("is-loading", "is-error", "is-empty");
    }

    if (state === "loading") {
        stopSlider();
        if (els.statusEl) {
            els.statusEl.textContent = message || "Загружаем отзывы...";
            els.statusEl.classList.add("is-loading");
            els.statusEl.hidden = false;
        }
        if (els.retryBtn) els.retryBtn.hidden = true;
        if (els.cardEl) els.cardEl.hidden = true;
        if (els.controlsEl) els.controlsEl.hidden = true;
        if (els.prevBtn) els.prevBtn.disabled = true;
        if (els.nextBtn) els.nextBtn.disabled = true;
        return;
    }

    if (state === "error") {
        stopSlider();
        if (els.statusEl) {
            els.statusEl.textContent = message || "Не удалось загрузить отзывы.";
            els.statusEl.classList.add("is-error");
            els.statusEl.hidden = false;
        }
        if (els.retryBtn) els.retryBtn.hidden = false;
        if (els.cardEl) els.cardEl.hidden = true;
        if (els.controlsEl) els.controlsEl.hidden = true;
        if (els.prevBtn) els.prevBtn.disabled = true;
        if (els.nextBtn) els.nextBtn.disabled = true;
        return;
    }

    if (state === "empty") {
        stopSlider();
        if (els.statusEl) {
            els.statusEl.textContent = message || "Отзывов пока нет.";
            els.statusEl.classList.add("is-empty");
            els.statusEl.hidden = false;
        }
        if (els.retryBtn) els.retryBtn.hidden = true;
        if (els.cardEl) els.cardEl.hidden = true;
        if (els.controlsEl) els.controlsEl.hidden = true;
        if (els.prevBtn) els.prevBtn.disabled = true;
        if (els.nextBtn) els.nextBtn.disabled = true;
        return;
    }

    // success
    if (els.statusEl) {
        els.statusEl.textContent = "";
        els.statusEl.hidden = true;
    }
    if (els.retryBtn) els.retryBtn.hidden = true;
    if (els.cardEl) els.cardEl.hidden = false;
    if (els.controlsEl) els.controlsEl.hidden = false;
    const hasMultiple = reviews.length > 1;
    if (els.prevBtn) els.prevBtn.disabled = !hasMultiple;
    if (els.nextBtn) els.nextBtn.disabled = !hasMultiple;
}

export function setReviews(data) {
    stopSlider();
    reviews = Array.isArray(data) ? data : [];
    currentIndex = 0;

    if (reviews.length === 0) {
        setReviewsState("empty");
        return;
    }

    setReviewsState("success");
    renderSlide();
    startSlider();
}

export function initReviewsControls() {
    if (initialized) return;
    const els = getElements();
    if (!els.slider) return;
    initialized = true;

    if (els.prevBtn) {
        els.prevBtn.addEventListener("click", prevSlide);
    }
    if (els.nextBtn) {
        els.nextBtn.addEventListener("click", nextSlide);
    }

    els.slider.addEventListener("mouseenter", stopSlider);
    els.slider.addEventListener("mouseleave", startSlider);
}
