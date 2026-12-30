// Модуль контактной формы: валидация, маска телефона, черновик и имитация отправки

import { clearDraft, getSavedDraft, saveDraft } from "./storage.js";

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

let initialized = false;
let sending = false;

function getElements() {
    return {
        form: document.querySelector("#contact-form"),
        nameInput: document.querySelector("#contact-name"),
        emailInput: document.querySelector("#contact-email"),
        phoneInput: document.querySelector("#contact-phone"),
        serviceSelect: document.querySelector("#contact-service"),
        messageInput: document.querySelector("#contact-message"),
        agreementInput: document.querySelector("#contact-agreement"),
        nameError: document.querySelector("#name-error"),
        emailError: document.querySelector("#email-error"),
        phoneError: document.querySelector("#phone-error"),
        serviceError: document.querySelector("#service-error"),
        messageError: document.querySelector("#message-error"),
        agreementError: document.querySelector("#agreement-error"),
        messageCount: document.querySelector("#message-count"),
        formStatus: document.querySelector("#form-status"),
        statusText: document.querySelector("#status-text"),
        sendBtn: document.querySelector("#send-btn")
    };
}

function showResult(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message;
    const isInvalid = message !== "";
    if (input) {
        input.classList.toggle("invalid", isInvalid);
        input.classList.toggle("valid", !isInvalid);
        input.setAttribute("aria-invalid", String(isInvalid));
    }
    return !isInvalid;
}

function formatPhone(digits) {
    if (!digits) return "";
    let result = `+996 (${digits.slice(0, 3)}`;
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

function getPhoneDigits(value) {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("996")) digits = digits.slice(3);
    return digits.slice(0, 9);
}

function updateCounter(els = getElements()) {
    if (els.messageInput && els.messageCount) {
        els.messageCount.textContent = String(els.messageInput.value.length);
    }
}

function setFormState(els, type, message = "") {
    if (!els.formStatus) return;
    const spinner = els.formStatus.querySelector(".spinner");
    els.formStatus.classList.remove("loading", "success", "error");
    els.formStatus.classList.add(type);
    els.formStatus.hidden = false;
    if (spinner) {
        spinner.hidden = type !== "loading";
    }
    if (els.statusText) {
        els.statusText.textContent = message;
    }
    if (els.sendBtn) {
        els.sendBtn.disabled = type === "loading";
    }
}

function clearValidation(els) {
    [
        els.nameInput,
        els.emailInput,
        els.phoneInput,
        els.serviceSelect,
        els.messageInput,
        els.agreementInput
    ].forEach((el) => {
        if (el) {
            el.classList.remove("valid", "invalid");
            el.removeAttribute("aria-invalid");
        }
    });
    [
        els.nameError,
        els.emailError,
        els.phoneError,
        els.serviceError,
        els.messageError,
        els.agreementError
    ].forEach((err) => {
        if (err) err.textContent = "";
    });
}

function validateService(els) {
    if (!els.serviceSelect) return false;
    const valid = els.serviceSelect.value !== "";
    return showResult(els.serviceSelect, els.serviceError, valid ? "" : "Выберите услугу.");
}

function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка принята! (имитация отправки)");
            } else {
                reject(new Error("Ошибка отправки. Попробуйте ещё раз."));
            }
        }, 1600);
    });
}

export function prefillOrderForm(serviceValue, serviceTitle = "") {
    const els = getElements();
    if (els.serviceSelect) {
        els.serviceSelect.value = serviceValue || "landing";
        const optText =
            els.serviceSelect.options[els.serviceSelect.selectedIndex]?.text || serviceTitle;
        if (els.messageInput) {
            els.messageInput.value = `Здравствуйте! Хочу заказать: ${optText}.`;
            updateCounter(els);
            saveDraft(els.messageInput.value);
        }
        validateService(els);
    }
    if (els.form) {
        els.form.scrollIntoView({ behavior: "smooth" });
    }
    if (els.nameInput) {
        els.nameInput.focus({ preventScroll: true });
    }
}

export function initForm() {
    if (initialized) return;
    const els = getElements();
    if (!els.form) return;
    initialized = true;

    const validateName = () => {
        if (!els.nameInput) return false;
        const val = els.nameInput.value.trim();
        if (val.length < 2 || val.length > 50) {
            return showResult(els.nameInput, els.nameError, "Имя должно быть от 2 до 50 символов.");
        }
        if (!nameRe.test(val)) {
            return showResult(els.nameInput, els.nameError, "Разрешены только буквы, пробел и дефис.");
        }
        return showResult(els.nameInput, els.nameError, "");
    };

    const validateEmail = () => {
        if (!els.emailInput) return false;
        const valid = emailRe.test(els.emailInput.value.trim());
        return showResult(els.emailInput, els.emailError, valid ? "" : "Введите корректный email.");
    };

    const validatePhone = () => {
        if (!els.phoneInput) return false;
        const cleaned = els.phoneInput.value.trim().replace(/[\s()-]/g, "");
        const valid = phoneRe.test(cleaned);
        return showResult(els.phoneInput, els.phoneError, valid ? "" : "Введите номер в формате +996 и 9 цифр.");
    };

    const validateMessage = () => {
        if (!els.messageInput) return false;
        const len = els.messageInput.value.trim().length;
        const valid = len >= 10 && len <= 500;
        return showResult(els.messageInput, els.messageError, valid ? "" : "Сообщение от 10 до 500 символов.");
    };

    const validateAgreement = () => {
        if (!els.agreementInput) return false;
        const valid = els.agreementInput.checked;
        return showResult(els.agreementInput, els.agreementError, valid ? "" : "Необходимо согласие.");
    };

    if (els.phoneInput) {
        els.phoneInput.addEventListener("keydown", (event) => {
            if (event.key !== "Backspace") return;
            const start = els.phoneInput.selectionStart;
            const end = els.phoneInput.selectionEnd;
            if (start !== end || start === null) return;

            const current = els.phoneInput.value;
            if (start > 0 && /[\s()-]/.test(current[start - 1])) {
                const digits = getPhoneDigits(current);
                if (digits.length > 0) {
                    event.preventDefault();
                    els.phoneInput.value = formatPhone(digits.slice(0, -1));
                }
            }
        });

        els.phoneInput.addEventListener("input", () => {
            els.phoneInput.value = formatPhone(getPhoneDigits(els.phoneInput.value));
        });
    }

    if (els.messageInput) {
        els.messageInput.value = getSavedDraft();
        updateCounter(els);
        els.messageInput.addEventListener("input", () => {
            updateCounter(els);
            saveDraft(els.messageInput.value);
        });
    }

    els.form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (sending) return;

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(els),
            validateMessage(),
            validateAgreement()
        ];

        if (!checks.every(Boolean)) {
            setFormState(els, "error", "Исправьте ошибки в форме.");
            return;
        }

        const data = Object.fromEntries(new FormData(els.form));
        console.log("Данные формы:", data);

        sending = true;
        setFormState(els, "loading", "Отправляем...");

        try {
            const result = await sendForm(Math.random() > 0.3);
            els.form.reset();
            clearValidation(els);
            updateCounter(els);
            clearDraft();
            setFormState(els, "success", result);
        } catch (err) {
            setFormState(els, "error", err.message);
        } finally {
            sending = false;
            if (els.sendBtn) {
                els.sendBtn.disabled = false;
            }
        }
    });
}
