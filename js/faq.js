// Модуль аккордеона FAQ

let initialized = false;

export function initFAQ() {
    if (initialized) return;
    const faqQuestions = document.querySelectorAll(".faq-question");
    if (!faqQuestions.length) return;
    initialized = true;

    for (const button of faqQuestions) {
        button.disabled = false;
        button.setAttribute("aria-expanded", "false");

        const initialIcon = button.querySelector("span");
        if (initialIcon) {
            initialIcon.textContent = "+";
        }

        button.addEventListener("click", () => {
            const currentItem = button.closest(".faq-item");
            if (!currentItem) return;

            const isAlreadyOpen = currentItem.classList.contains("active");

            for (const otherBtn of faqQuestions) {
                const otherItem = otherBtn.closest(".faq-item");
                if (otherItem) {
                    otherItem.classList.remove("active");
                }
                otherBtn.setAttribute("aria-expanded", "false");
                const otherIcon = otherBtn.querySelector("span");
                if (otherIcon) {
                    otherIcon.textContent = "+";
                }
            }

            if (!isAlreadyOpen) {
                currentItem.classList.add("active");
                button.setAttribute("aria-expanded", "true");
                const icon = button.querySelector("span");
                if (icon) {
                    icon.textContent = "−";
                }
            }
        });
    }
}
