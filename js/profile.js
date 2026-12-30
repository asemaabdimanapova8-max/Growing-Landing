// Профиль разработчика, навыки, статистика (ЛР №6–10) и приветствие посетителя (ЛР №12)

const developer = {
    name: "Асема",
    position: "JavaScript Developer",
    age: 18,
    projectCount: 8,
    monthsLearning: 3,
    isAvailable: true,
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
    status: "Учусь",
    contacts: {
        email: "asemaabdiamanpova8@gmail.com",
        phone: "+996 502223660",
        city: "Бишкек",
        telegram: "@abdimanapova"
    }
};

let greetingInitialized = false;

function setText(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
}

function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-badge");
    tag.textContent = skill;
    return tag;
}

function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    if (container) {
        container.replaceChildren(...skills.map(createSkillTag));
    }
    setText("#skills-count", String(skills.length));
}

export function updateProjectsStat(count) {
    setText("#stat-projects", String(count));
}

export function initDeveloperProfile() {
    setText("#developer-name", `Привет! Я ${developer.name} 👋`);
    setText("#developer-position", developer.position);
    setText("#developer-city", `Город: ${developer.contacts.city}`);
    setText("#developer-email", `Email: ${developer.contacts.email}`);
    setText("#stat-projects", String(developer.projectCount));
    setText("#stat-experience", String(developer.monthsLearning));
    setText(
        "#developer-availability",
        developer.isAvailable ? "Открыт к новым проектам" : "Сейчас не принимаю проекты"
    );

    renderSkills(developer.skills);

    // Данные для страницы about.html (ЛР №6–7)
    const studentName = developer.name;
    const description = "Учусь делать сайт";
    const age = developer.age;
    const city = developer.contacts.city;
    const profession = "Студент 1-курса";
    const labNumber = 15;

    setText("#studentname", studentName);
    setText("#student-role", profession);
    setText("#student-desc", `Описание: ${description}`);
    setText("#student-age", `Возраст: ${age}`);
    setText("#student-city", `Город: ${city}`);
    setText("#projectsCount", `Лабораторная работа: ${labNumber}`);

    const finishedProjects = 1;
    const newProjects = 0;
    const studyMonths = developer.monthsLearning;
    const totalProjects = developer.projectCount;
    const projectsPerMonth = (totalProjects / studyMonths).toFixed(1);
    let counter = finishedProjects;
    counter += 2;
    counter -= 1;
    counter++;
    counter--;
    const calculationResult = Number("5") + 2;

    setText("#stat-finished", `Завершенные проекты: ${finishedProjects}`);
    setText("#stat-new", `Новые проекты: ${newProjects}`);
    setText("#stat-total", `Всего проектов: ${totalProjects}`);
    setText("#stat-months", `Месяцы обучения: ${studyMonths}`);
    setText("#stat-math", `Среднее за месяц (/): ${projectsPerMonth}`);
    setText("#stat-assign", `Присваивание: ${counter}`);
    setText("#stat-convert", `Number('5') + 2 = ${calculationResult}`);

    const origEl = document.querySelector("#original-text");
    if (origEl) {
        origEl.textContent = "Текст успешно изменён через JavaScript!";
    }
    const projectName = "Growing Landing";
    setText(
        "#concat-sentence",
        `Конкатенация: Меня зовут ${studentName}, я ${profession.toLowerCase()}.`
    );
    setText(
        "#template-sentence",
        `Шаблонная строка: Я ${studentName}, изучаю веб-разработку и создаю проект ${projectName.toUpperCase()}.`
    );

    const userRole = "student";
    const isRegistered = true;
    const basePrice = 10000;
    const experience = developer.monthsLearning;
    const ageStatus = age >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
    const canBeJunior =
        age >= 18 && experience >= 6 && totalProjects >= 3
            ? "Может претендовать"
            : "Не может претендовать";

    let developerLevel = "Опытный разработчик";
    if (totalProjects === 0) developerLevel = "Нет проектов";
    else if (totalProjects <= 2) developerLevel = "Новичок";
    else if (totalProjects <= 5) developerLevel = "Начинающий разработчик";

    const accessStatus = isRegistered ? "Доступ к проектам разрешён" : "Доступ запрещён";
    const discountPercent = userRole === "student" ? 30 : 0;
    const discountAmount = (basePrice * discountPercent) / 100;
    const finalPrice = basePrice - discountAmount;
    const categoryName = "Веб-сайт";
    const categoryDesc = "Создание сайтов и приложений.";
    const categoryExample = "Интернет-магазин";
    const currentProjectStatus = totalProjects >= 5 ? "Завершён" : "В разработке";

    setText("#res-projects-val", String(totalProjects));
    setText("#res-exp-val", String(experience));
    setText("#res-age-val", String(age));
    setText("#res-level", developerLevel);
    setText("#res-junior", canBeJunior);

    setText("#res-status-val", "Студент");
    setText("#res-reg-val", isRegistered ? "Да" : "Нет");
    setText("#res-age-val2", String(age));
    setText("#res-base-val", `${basePrice} сом`);
    setText("#res-access", accessStatus);
    setText("#res-discount", `Скидка ${discountPercent}% (${discountAmount} сом)`);
    setText("#res-final-price", `${finalPrice} сом`);

    setText("#res-cat-name", categoryName);
    setText("#res-cat-desc", categoryDesc);
    setText("#res-cat-example", `Пример: ${categoryExample}`);

    setText("#card-age", `${age} лет (${ageStatus})`);
    setText("#card-projects", String(totalProjects));
    setText("#card-experience", `${experience} месяцев`);
    setText("#card-level-val", developerLevel);
    setText("#card-junior", canBeJunior);
    setText("#card-category", categoryName);
    setText("#card-desc", categoryDesc);
    setText("#card-example", categoryExample);
    setText("#card-access", accessStatus);
    setText("#card-base-price", `${basePrice} сом`);
    setText("#card-discount", `${discountPercent}% (${discountAmount} сом)`);
    setText("#card-final-price", `${finalPrice} сом`);
    setText("#card-project-status", currentProjectStatus);
}

function formatGreeting(visitorName = "будущий разработчик") {
    const cleanName = visitorName.trim();
    const targetName = cleanName || "будущий разработчик";
    return `Привет, ${targetName}! 👋`;
}

export function initGreeting() {
    if (greetingInitialized) return;
    const visitorInput = document.querySelector("#visitor-name");
    const greetBtn = document.querySelector("#greet-button");
    const greetingMsg = document.querySelector("#greeting-message");

    if (!visitorInput || !greetBtn || !greetingMsg) return;
    greetingInitialized = true;

    visitorInput.disabled = false;
    greetBtn.disabled = false;

    greetBtn.addEventListener("click", () => {
        greetingMsg.textContent = formatGreeting(visitorInput.value);
    });
}
