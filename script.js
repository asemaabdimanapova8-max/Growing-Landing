//8

const developer = {
    name: "Асема",
    position: "Frontend Developer",
    age: 18,
    projectCount: 7,
    monthsLearning: 1,
    isAvailable: true,
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};

console.log(developer.name);
console.log(developer.position);

console.log(typeof developer.name);
console.log(typeof developer.age);
console.log(typeof developer.projectCount);
console.log(typeof developer.isAvailable);

developer.contacts = {
    email: "asemaabdiamanpova8@gmail.com",
    phone: "+996 502223660",
    city: "Бишкек"
};

console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);

console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

console.log("Старая профессия:", developer.position);
developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;

console.log("Новая профессия:", developer.position);
console.log("Новое кол-во проектов:", developer.projectCount);
console.log("Новые месяцы:", developer.monthsLearning);

developer.status = "Учусь";
developer.contacts["telegram"] = "@abdimanapova";

console.log(developer.status);
console.log(developer.contacts.telegram);

console.log("name" in developer);
console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer.contacts);

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("middleName" in developer);
console.log("telegram" in developer.contacts);
console.log(developer.middleName === developer.contacts.telegram);

developer.tempNote = "Временные данные";
delete developer.tempNote;

console.log("tempNote" in developer);
console.log(developer.tempNote);

const devNameElem = document.querySelector("#developer-name");
if (devNameElem) {
    devNameElem.textContent = "Привет! Я " + developer.name + " 👋";
}

const devPositionElem = document.querySelector("#developer-position");
if (devPositionElem) {
    devPositionElem.textContent = developer.position;
}

const devCityElem = document.querySelector("#developer-city");
if (devCityElem) {
    devCityElem.textContent = "Город: " + developer.contacts.city;
}

const devEmailElem = document.querySelector("#developer-email");
if (devEmailElem) {
    devEmailElem.textContent = "Email: " + developer.contacts.email;
}

const statProjects = document.querySelector("#stat-projects");
if (statProjects) {
    statProjects.textContent = developer.projectCount;
}

const statExperience = document.querySelector("#stat-experience");
if (statExperience) {
    statExperience.textContent = developer.monthsLearning;
}

const availabilityElem = document.querySelector("#developer-availability");
if (availabilityElem) {
    availabilityElem.textContent = developer.isAvailable
        ? "Открыт к новым проектам"
        : "Сейчас не принимаю проекты";
}











//6

const studentName = developer.name;
const description = "Учусь делать сайт";
const age = developer.age;
const city = developer.contacts.city;
let profession = "Студент 1-курса";
let labNumber = 11;

if (document.querySelector("#studentname")) document.querySelector("#studentname").textContent = studentName;
if (document.querySelector("#student-role")) document.querySelector("#student-role").textContent = profession;
if (document.querySelector("#student-desc")) document.querySelector("#student-desc").textContent = "Описание: " + description;
if (document.querySelector("#student-age")) document.querySelector("#student-age").textContent = "Возраст: " + age;
if (document.querySelector("#student-city")) document.querySelector("#student-city").textContent = "Город: " + city;
if (document.querySelector("#projectsCount")) document.querySelector("#projectsCount").textContent = "Лабораторная работа: " + labNumber;

let finishedProjects = 1;
let newProjects = 0;
let studyMonths = developer.monthsLearning;
let totalProjects = developer.projectCount;
let projectsPerMonth = (totalProjects / studyMonths).toFixed(1);
let counter = finishedProjects;
counter += 2;
counter -= 1;
counter++;
counter--;

let strNumber = "5";
let calculationResult = Number(strNumber) + 2;

if (document.querySelector("#stat-finished")) document.querySelector("#stat-finished").textContent = "Завершенные проекты: " + finishedProjects;
if (document.querySelector("#stat-new")) document.querySelector("#stat-new").textContent = "Новые проекты: " + newProjects;
if (document.querySelector("#stat-total")) document.querySelector("#stat-total").textContent = "Всего проектов: " + totalProjects;
if (document.querySelector("#stat-months")) document.querySelector("#stat-months").textContent = "Месяцы обучения: " + studyMonths;
if (document.querySelector("#stat-math")) document.querySelector("#stat-math").textContent = "Среднее за месяц (/): " + projectsPerMonth;
if (document.querySelector("#stat-assign")) document.querySelector("#stat-assign").textContent = "Присваивание: " + counter;
if (document.querySelector("#stat-convert")) document.querySelector("#stat-convert").textContent = "Number('5') + 2 = " + calculationResult;

const projectName = "Growing Landing";
const upperProject = projectName.toUpperCase();
const lowerProfession = profession.toLowerCase();
const sentenceConcat = "Меня зовут " + studentName + ", я " + lowerProfession + ".";
const sentenceTemplate = `Я ${studentName}, изучаю веб-разработку и создаю проект ${upperProject}.`;

console.log("Длина имени:", studentName.length);
const origEl = document.querySelector("#original-text");
if (origEl) {
    console.log("Текст до изменения:", origEl.textContent);
    origEl.textContent = "Текст успешно изменён через JavaScript!";
}

if (document.querySelector("#concat-sentence")) document.querySelector("#concat-sentence").textContent = "Конкатенация: " + sentenceConcat;
if (document.querySelector("#template-sentence")) document.querySelector("#template-sentence").textContent = "Шаблонная строка: " + sentenceTemplate;

let userRole = "student";
let isRegistered = true;
let basePrice = 10000;
let experience = developer.monthsLearning;
const diffProjects = totalProjects - newProjects;
const doubleProjects = totalProjects * 2;
const remainderTwo = totalProjects % 2;

console.log("Разница (-):", diffProjects);
console.log("Удвоено (*):", doubleProjects);
console.log("Остаток от деления на 2 (%):", remainderTwo);

const sampleBool = true;
console.log("typeof имени (string):", typeof studentName);
console.log("typeof возраста (number):", typeof age);
console.log("typeof статуса (boolean):", typeof sampleBool);

console.log('"5" + 2:', "5" + 2);
console.log('Number("5") + 2:', Number("5") + 2);
console.log('Number("Привет"):', Number("Привет"));













//7

let developerLevel = "";
let ageStatus = age >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
let canBeJunior = (age >= 18 && experience >= 6 && totalProjects >= 3)
    ? "Может претендовать"
    : "Не может претендовать";

if (totalProjects === 0) developerLevel = "Нет проектов";
else if (totalProjects <= 2) developerLevel = "Новичок";
else if (totalProjects <= 5) developerLevel = "Начинающий разработчик";
else developerLevel = "Опытный разработчик";

let accessStatus = isRegistered ? "Доступ к проектам разрешён" : "Доступ запрещён";
let discountPercent = userRole === "student" ? 30 : 0;
let discountAmount = (basePrice * discountPercent) / 100;
let finalPrice = basePrice - discountAmount;
let categoryName = "Веб-сайт";
let categoryDesc = "Создание сайтов и приложений.";
let categoryExample = "Интернет-магазин";
let currentProjectStatus = totalProjects >= 5 ? "Завершён" : "В разработке";

if (document.querySelector("#res-projects-val")) document.querySelector("#res-projects-val").textContent = totalProjects;
if (document.querySelector("#res-exp-val")) document.querySelector("#res-exp-val").textContent = experience;
if (document.querySelector("#res-age-val")) document.querySelector("#res-age-val").textContent = age;
if (document.querySelector("#res-level")) document.querySelector("#res-level").textContent = developerLevel;
if (document.querySelector("#res-junior")) document.querySelector("#res-junior").textContent = canBeJunior;

if (document.querySelector("#res-status-val")) document.querySelector("#res-status-val").textContent = "Студент";
if (document.querySelector("#res-reg-val")) document.querySelector("#res-reg-val").textContent = isRegistered ? "Да" : "Нет";
if (document.querySelector("#res-age-val2")) document.querySelector("#res-age-val2").textContent = age;
if (document.querySelector("#res-base-val")) document.querySelector("#res-base-val").textContent = basePrice + " сом";
if (document.querySelector("#res-access")) document.querySelector("#res-access").textContent = accessStatus;
if (document.querySelector("#res-discount")) document.querySelector("#res-discount").textContent = `Скидка ${discountPercent}% (${discountAmount} сом)`;
if (document.querySelector("#res-final-price")) document.querySelector("#res-final-price").textContent = finalPrice + " сом";

if (document.querySelector("#res-cat-name")) document.querySelector("#res-cat-name").textContent = categoryName;
if (document.querySelector("#res-cat-desc")) document.querySelector("#res-cat-desc").textContent = categoryDesc;
if (document.querySelector("#res-cat-example")) document.querySelector("#res-cat-example").textContent = "Пример: " + categoryExample;

if (document.querySelector("#card-age")) document.querySelector("#card-age").textContent = age + " лет (" + ageStatus + ")";
if (document.querySelector("#card-projects")) document.querySelector("#card-projects").textContent = totalProjects;
if (document.querySelector("#card-experience")) document.querySelector("#card-experience").textContent = experience + " месяцев";
if (document.querySelector("#card-level-val")) document.querySelector("#card-level-val").textContent = developerLevel;
if (document.querySelector("#card-junior")) document.querySelector("#card-junior").textContent = canBeJunior;
if (document.querySelector("#card-category")) document.querySelector("#card-category").textContent = categoryName;
if (document.querySelector("#card-desc")) document.querySelector("#card-desc").textContent = categoryDesc;
if (document.querySelector("#card-example")) document.querySelector("#card-example").textContent = categoryExample;
if (document.querySelector("#card-access")) document.querySelector("#card-access").textContent = accessStatus;
if (document.querySelector("#card-base-price")) document.querySelector("#card-base-price").textContent = basePrice + " сом";
if (document.querySelector("#card-discount")) document.querySelector("#card-discount").textContent = discountPercent + "% (" + discountAmount + " сом)";
if (document.querySelector("#card-final-price")) document.querySelector("#card-final-price").textContent = finalPrice + " сом";
if (document.querySelector("#card-project-status")) document.querySelector("#card-project-status").textContent = currentProjectStatus;

















//9

// Анализ Growing Landing:
// Через JS (объект developer) уже выводятся: имя, должность, город, email, статус доступности,
// а также количество проектов (#stat-projects) и месяцев обучения (#stat-experience).
// Статичными в HTML были: список навыков (.pill-row), счётчик навыков (#skills-count) и карточки услуг (#services-list).

console.log("Массив навыков:", developer.skills);
console.log("Первый навык:", developer.skills[0]);
console.log("Третий навык:", developer.skills[2]);
console.log("Последний навык:", developer.skills[developer.skills.length - 1]);

const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Старое значение skills[2]:", oldSkill);
console.log("Новое значение skills[2]:", developer.skills[2]);
developer.skills[2] = "JavaScript";

const skillsCountElem = document.querySelector("#skills-count");
if (skillsCountElem) {
    skillsCountElem.textContent = developer.skills.length;
}

const newSkillsLength = developer.skills.push("React");
console.log("Новая длина после push():", newSkillsLength);
console.log("Добавленный элемент:", developer.skills[developer.skills.length - 1]);

const removedSkill = developer.skills.pop();
console.log("Удалённый элемент через pop():", removedSkill);
if (skillsCountElem) {
    skillsCountElem.textContent = developer.skills.length;
}

console.log("--- Перебор циклом for ---");
for (let i = 0; i < developer.skills.length; i++) {
    console.log(`Индекс ${i}: ${developer.skills[i]}`);
}

console.log("--- Перебор циклом while ---");
let index = 0;
while (index < developer.skills.length) {
    console.log(developer.skills[index]);
    index++;
}

console.log("--- Перебор циклом for...of ---");
for (const skill of developer.skills) {
    console.log(skill);
}

developer.services = [
    {
        icon: "◈",
        title: "Лендинги",
        description: "Современные одностраничные сайты с понятной структурой."
    },
    {
        icon: "▦",
        title: "Адаптивная вёрстка",
        description: "Аккуратные интерфейсы для телефона, планшета и компьютера."
    },
    {
        icon: "⌘",
        title: "Интерактивность",
        description: "Кнопки, формы и динамические элементы на JavaScript."
    }
];

console.log("Первый заголовок услуги:", developer.services[0].title);
console.log("Количество услуг:", developer.services.length);

























//10

function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

function greet(name) {
    console.log("Привет, " + name + "!");
}
greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
    return price * quantity;
}
console.log(calculateTotal(500, 3));

function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}
console.log(calculateDiscount(1000, 15));

function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const resPrint = printNumber();
const resReturn = returnNumber();
console.log(resPrint);
console.log(resReturn);

function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());

const getProjectCount = function () {
    return developer.projectCount;
};
console.log(getProjectCount());

const getExperience = () => developer.monthsLearning;
console.log(getExperience());

function first() {
    return "JavaScript";
}
const second = function () {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());

function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills(developer.skills);

function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-badge");
    tag.textContent = skill;
    return tag;
}

function renderSkills(skills) {
    const container = document.querySelector("#skills-list");
    if (!container) return;

    container.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
    }

    if (skillsCountElem) {
        skillsCountElem.textContent = skills.length;
    }
}

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const iconEl = document.createElement("span");
    iconEl.classList.add("service-icon");
    iconEl.textContent = service.icon;

    const numberEl = document.createElement("span");
    numberEl.classList.add("card-number");
    numberEl.textContent = String(index + 1).padStart(2, "0");

    const titleEl = document.createElement("h3");
    titleEl.textContent = service.title;

    const descEl = document.createElement("p");
    descEl.textContent = service.description;

    const arrowEl = document.createElement("span");
    arrowEl.classList.add("card-arrow");
    arrowEl.textContent = "→";

    card.appendChild(iconEl);
    card.appendChild(numberEl);
    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(arrowEl);

    return card;
}

function renderServices(services) {
    const container = document.querySelector("#services-list");
    if (!container) return;

    container.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        container.appendChild(createServiceCard(services[i], i));
    }
}

developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений."
});

renderSkills(developer.skills);
renderServices(developer.services);


//11

// ==================== ЛАБОРАТОРНАЯ РАБОТА №11 ====================
const themeBtn = document.querySelector(".theme-toggle");
console.log("Кнопка темы:", themeBtn);

if (themeBtn) {
    themeBtn.disabled = false;
}

function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    if (!themeBtn) return;
    themeBtn.textContent = dark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute(
        "aria-label",
        dark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
    );
}

if (themeBtn) {
    themeBtn.addEventListener("click", (event) => {
        console.log(event.type, event.target);
        const dark = !document.body.classList.contains("dark");
        applyTheme(dark);
    });
}

const faqQuestions = document.querySelectorAll(".faq-question");
console.log("Количество вопросов FAQ:", faqQuestions.length);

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

const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Алина М.",
        role: "Учебный отзыв (вымышленный)",
        rating: 5
    },
    {
        text: "«Удобно видеть пошаговое развитие проекта от базовой вёрстки к интерактиву на JavaScript.»",
        author: "Азамат И.",
        role: "Учебный отзыв (вымышленный)",
        rating: 5
    },
    {
        text: "«Понятная логика компонентов и аккуратная подача материала на примере Growing Landing.»",
        author: "Айгерим Т.",
        role: "Учебный отзыв (вымышленный)",
        rating: 4
    }
];

let currentIndex = 0;

const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewRoleEl = document.querySelector("#review-role");
const reviewStarsEl = document.querySelector(".review-stars");
const reviewCounterEl = document.querySelector("#review-counter");
const prevReviewBtn = document.querySelector("#prev-review");
const nextReviewBtn = document.querySelector("#next-review");

function renderSlide() {
    if (!reviews.length) return;
    const review = reviews[currentIndex];

    if (reviewTextEl) reviewTextEl.textContent = review.text;
    if (reviewAuthorEl) reviewAuthorEl.textContent = review.author;
    if (reviewRoleEl) reviewRoleEl.textContent = review.role;
    if (reviewStarsEl) {
        reviewStarsEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    }
    if (reviewCounterEl) {
        const currentFormatted = String(currentIndex + 1).padStart(2, "0");
        const totalFormatted = String(reviews.length).padStart(2, "0");
        reviewCounterEl.textContent = `${currentFormatted} / ${totalFormatted}`;
    }
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

if (prevReviewBtn) {
    prevReviewBtn.disabled = false;
    prevReviewBtn.addEventListener("click", prevSlide);
}
if (nextReviewBtn) {
    nextReviewBtn.disabled = false;
    nextReviewBtn.addEventListener("click", nextSlide);
}

renderSlide();
















//12

const portfolioProjects = [
    {
        id: 1,
        title: "Growing Landing",
        description: "Лендинг личного портфолио с адаптивной сеткой.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/landing-1.jpg"
    },
    {
        id: 2,
        title: "Coffee house",
        description: "Промо-страница кофейни с меню и описанием блюд.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "images/landing-2.jpg"
    },
    {
        id: 3,
        title: "Travel Guide",
        description: "Лендинг маршрутов и путешествий по горам.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/landing-3.jpg"
    },
    {
        id: 4,
        title: "Event Studio",
        description: "Лендинг образовательной конференции и программы.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "images/landing-4.jpg"
    },
    {
        id: 5,
        title: "Smart Shop",
        description: "Интернет-магазин техники с карточками товаров.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/shop-1.jpg"
    },
    {
        id: 6,
        title: "Book Store",
        description: "Онлайн-магазин книг с подборками по жанрам.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "images/shop-2.jpg"
    },
    {
        id: 7,
        title: "Eco Market",
        description: "Магазин натуральных товаров и фермерских продуктов.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/shop-3.jpg"
    },
    {
        id: 8,
        title: "Sport Gear",
        description: "Витрина спортивной одежды и аксессуаров.",
        category: "shop",
        technologies: ["HTML", "JavaScript"],
        rating: 3,
        year: 2024,
        image: "images/shop-4.jpg"
    },
    {
        id: 9,
        title: "Task Manager",
        description: "Веб-приложение для планирования учебных задач.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2026,
        image: "images/app-1.jpg"
    },
    {
        id: 10,
        title: "Budget Tracker",
        description: "Приложение для учёта расходов и накоплений.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/app-2.jpg"
    },
    {
        id: 11,
        title: "Habit Flow",
        description: "Трекер ежедневных привычек и регулярных занятий.",
        category: "app",
        technologies: ["JavaScript", "React"],
        rating: 4,
        year: 2026,
        image: "images/app-3.jpg"
    },
    {
        id: 12,
        title: "Note Pad",
        description: "Приложение для быстрых заметок и конспектов.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 2,
        year: 2024,
        image: "images/Code_Generated_Image.jpeg"
    }
];

const titlesList = portfolioProjects.map((project) => project.title);
console.log("ЛР12 — Названия проектов:", titlesList);

const foundById = portfolioProjects.find((project) => project.id === 5);
const notFoundById = portfolioProjects.find((project) => project.id === 999);
console.log("ЛР12 — Проект с id=5:", foundById);
console.log("ЛР12 — Проект с id=999:", notFoundById);

const hasReact = portfolioProjects.some((project) => project.technologies.includes("React"));
const hasKotlin = portfolioProjects.some((project) => project.technologies.includes("Kotlin"));
console.log("ЛР12 — Есть проект с React:", hasReact);
console.log("ЛР12 — Есть проект с Kotlin:", hasKotlin);

let currentCategory = "all";
let currentTechnology = "all";
let currentSortBy = "default";
let currentLimit = 4;

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-item-card");

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    img.classList.add("project-item-image");

    const title = document.createElement("h3");
    title.classList.add("project-item-title");
    title.textContent = project.title;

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
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(techsWrap);
    card.appendChild(meta);

    return card;
}

function renderProjects(projectArray, limit = 4) {
    const listContainer = document.getElementById("projects-list");
    if (!listContainer) return;

    listContainer.textContent = "";
    projectArray.slice(0, limit).forEach((project) => {
        listContainer.appendChild(createProjectCard(project));
    });
}

function filterProjects(projectArray, category = "all") {
    if (category === "all") return projectArray;
    return projectArray.filter((project) => project.category === category);
}

function filterByTechnology(projectArray, technology = "all") {
    if (technology === "all") return projectArray;
    return projectArray.filter((project) => project.technologies.includes(technology));
}

function sortProjects(projectArray, sortBy = "default") {
    const sortedCopy = [...projectArray];

    switch (sortBy) {
        case "name-asc":
            sortedCopy.sort((a, b) => a.title.localeCompare(b.title, "ru"));
            break;
        case "name-desc":
            sortedCopy.sort((a, b) => b.title.localeCompare(a.title, "ru"));
            break;
        case "rating-desc":
            sortedCopy.sort((a, b) => b.rating - a.rating);
            break;
        case "year-desc":
            sortedCopy.sort((a, b) => b.year - a.year);
            break;
        default:
            break;
    }

    return sortedCopy;
}

function updateCounter(foundCount) {
    const countEl = document.getElementById("count");
    if (!countEl) return;

    const totalCount = portfolioProjects.length;
    const shownCount = Math.min(foundCount, currentLimit);
    countEl.textContent = `Найдено: ${foundCount} из ${totalCount} (показано: ${shownCount})`;
}

function showMore() {
    currentLimit += 4;
    updateProjects();
}

function updateEmptyState(filteredArray) {
    const emptyStateEl = document.getElementById("empty-state");
    const showMoreButton = document.getElementById("show-more");
    if (!emptyStateEl || !showMoreButton) return;

    const isEmpty = filteredArray.length === 0;
    emptyStateEl.classList.toggle("hidden", !isEmpty);
    showMoreButton.classList.toggle("hidden", currentLimit >= filteredArray.length);
}

function updateProjects() {
    let processed = filterProjects(portfolioProjects, currentCategory);
    processed = filterByTechnology(processed, currentTechnology);
    processed = sortProjects(processed, currentSortBy);

    renderProjects(processed, currentLimit);
    updateCounter(processed.length);
    updateEmptyState(processed);
}

const labCategoryButtons = document.querySelectorAll(".category[data-category]");
const labTechSelect = document.getElementById("tech");
const labSortSelect = document.getElementById("sort");
const labShowMoreBtn = document.getElementById("show-more");

labCategoryButtons.forEach((btn) => {
    btn.classList.toggle("is-selected", btn.dataset.category === currentCategory);
    btn.addEventListener("click", () => {
        labCategoryButtons.forEach((item) => item.classList.remove("is-selected"));
        btn.classList.add("is-selected");

        currentCategory = btn.dataset.category;
        currentLimit = 4;
        updateProjects();
    });
});

if (labTechSelect) {
    labTechSelect.value = currentTechnology;
    labTechSelect.addEventListener("change", () => {
        currentTechnology = labTechSelect.value;
        currentLimit = 4;
        updateProjects();
    });
}

if (labSortSelect) {
    labSortSelect.value = currentSortBy;
    labSortSelect.addEventListener("change", () => {
        currentSortBy = labSortSelect.value;
        currentLimit = 4;
        updateProjects();
    });
}

if (labShowMoreBtn) {
    labShowMoreBtn.addEventListener("click", showMore);
}

updateProjects();

const visitorInput = document.querySelector("#visitor-name");
const greetBtn = document.querySelector("#greet-button");
const greetingMsg = document.querySelector("#greeting-message");

function formatGreeting(visitorName = "будущий разработчик") {
    const cleanName = visitorName.trim();
    const targetName = cleanName ? cleanName : "будущий разработчик";
    return `Привет, ${targetName}! 👋`;
}

if (visitorInput && greetBtn && greetingMsg) {
    visitorInput.disabled = false;
    greetBtn.disabled = false;

    greetBtn.addEventListener("click", () => {
        greetingMsg.textContent = formatGreeting(visitorInput.value);
    });
}
































//13

const lab13SearchInput = document.querySelector("#project-search");
const lab13ClearSearchBtn = document.querySelector("#clear-search");
let lab13Query = "";

function searchProjects(projectArray, query = "") {
    const q = query.trim().toLowerCase();
    if (!q) return projectArray;

    return projectArray.filter((project) =>
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(q))
    );
}

updateProjects = function () {
    let processed = searchProjects(portfolioProjects, lab13Query);
    processed = filterProjects(processed, currentCategory);
    processed = filterByTechnology(processed, currentTechnology);
    processed = sortProjects(processed, currentSortBy);

    renderProjects(processed, currentLimit);
    updateCounter(processed.length);
    updateEmptyState(processed);
};

if (lab13SearchInput) {
    lab13SearchInput.oninput = () => {
        lab13Query = lab13SearchInput.value;
        currentLimit = 4;
        updateProjects();
    };
}

if (lab13ClearSearchBtn) {
    lab13ClearSearchBtn.onclick = () => {
        if (lab13SearchInput) {
            lab13SearchInput.value = "";
            lab13SearchInput.focus();
        }
        lab13Query = "";
        currentLimit = 4;
        updateProjects();
    };
}

const lab13Form = document.querySelector("#contact-form");
const lab13NameInput = document.querySelector("#contact-name");
const lab13EmailInput = document.querySelector("#contact-email");
const lab13PhoneInput = document.querySelector("#contact-phone");
const lab13ServiceSelect = document.querySelector("#contact-service");
const lab13MessageInput = document.querySelector("#contact-message");
const lab13AgreementInput = document.querySelector("#contact-agreement");

const lab13NameError = document.querySelector("#name-error");
const lab13EmailError = document.querySelector("#email-error");
const lab13PhoneError = document.querySelector("#phone-error");
const lab13ServiceError = document.querySelector("#service-error");
const lab13MessageError = document.querySelector("#message-error");
const lab13AgreementError = document.querySelector("#agreement-error");

const lab13MessageCount = document.querySelector("#message-count");
const lab13FormStatus = document.querySelector("#form-status");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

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

function validateName() {
    if (!lab13NameInput) return false;
    const val = lab13NameInput.value.trim();
    if (val.length < 2 || val.length > 50) {
        return showResult(lab13NameInput, lab13NameError, "Имя должно быть от 2 до 50 символов.");
    }
    if (!nameRe.test(val)) {
        return showResult(lab13NameInput, lab13NameError, "Разрешены только буквы, пробел и дефис.");
    }
    return showResult(lab13NameInput, lab13NameError, "");
}

function validateEmail() {
    if (!lab13EmailInput) return false;
    const valid = emailRe.test(lab13EmailInput.value.trim());
    return showResult(lab13EmailInput, lab13EmailError, valid ? "" : "Введите корректный email.");
}

function validatePhone() {
    if (!lab13PhoneInput) return false;
    const cleaned = lab13PhoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(cleaned);
    return showResult(lab13PhoneInput, lab13PhoneError, valid ? "" : "Введите номер в формате +996 и 9 цифр.");
}

function validateService() {
    if (!lab13ServiceSelect) return false;
    const valid = lab13ServiceSelect.value !== "";
    return showResult(lab13ServiceSelect, lab13ServiceError, valid ? "" : "Выберите услугу.");
}

function updateLab13Counter() {
    if (lab13MessageInput && lab13MessageCount) {
        lab13MessageCount.textContent = String(lab13MessageInput.value.length);
    }
}

function validateMessage() {
    if (!lab13MessageInput) return false;
    const len = lab13MessageInput.value.trim().length;
    const valid = len >= 10 && len <= 500;
    return showResult(lab13MessageInput, lab13MessageError, valid ? "" : "Сообщение от 10 до 500 символов.");
}

function validateAgreement() {
    if (!lab13AgreementInput) return false;
    const valid = lab13AgreementInput.checked;
    return showResult(lab13AgreementInput, lab13AgreementError, valid ? "" : "Необходимо согласие.");
}

function formatLab13Phone(digits) {
    if (!digits) return "";
    let result = `+996 (${digits.slice(0, 3)}`;
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

function getLab13Digits(value) {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("996")) digits = digits.slice(3);
    return digits.slice(0, 9);
}

if (lab13PhoneInput) {
    lab13PhoneInput.addEventListener("keydown", (event) => {
        if (event.key !== "Backspace") return;
        const start = lab13PhoneInput.selectionStart;
        const end = lab13PhoneInput.selectionEnd;
        if (start !== end || start === null) return;

        const current = lab13PhoneInput.value;
        if (start > 0 && /[\s()-]/.test(current[start - 1])) {
            const digits = getLab13Digits(current);
            if (digits.length > 0) {
                event.preventDefault();
                lab13PhoneInput.value = formatLab13Phone(digits.slice(0, -1));
            }
        }
    });

    lab13PhoneInput.addEventListener("input", () => {
        lab13PhoneInput.value = formatLab13Phone(getLab13Digits(lab13PhoneInput.value));
    });
}

if (lab13MessageInput) {
    updateLab13Counter();
    lab13MessageInput.addEventListener("input", updateLab13Counter);
}

const serviceValues = ["landing", "layout", "interactive", "webapp"];
document.querySelectorAll("#services-list .service-card").forEach((card, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "button button-outline order-service-btn";
    btn.dataset.service = serviceValues[index] || "landing";
    btn.textContent = "Заказать";

    btn.addEventListener("click", () => {
        if (lab13ServiceSelect) {
            lab13ServiceSelect.value = btn.dataset.service;
            const optText = lab13ServiceSelect.options[lab13ServiceSelect.selectedIndex]?.text || "";
            if (lab13MessageInput) {
                lab13MessageInput.value = `Здравствуйте! Хочу заказать: ${optText}.`;
                updateLab13Counter();
            }
            validateService();
        }
        if (lab13Form) {
            lab13Form.scrollIntoView({ behavior: "smooth" });
        }
        if (lab13NameInput) {
            lab13NameInput.focus({ preventScroll: true });
        }
    });

    card.appendChild(btn);
});

function clearValidation() {
    [lab13NameInput, lab13EmailInput, lab13PhoneInput, lab13ServiceSelect, lab13MessageInput, lab13AgreementInput].forEach((el) => {
        if (el) {
            el.classList.remove("valid", "invalid");
            el.removeAttribute("aria-invalid");
        }
    });
    [lab13NameError, lab13EmailError, lab13PhoneError, lab13ServiceError, lab13MessageError, lab13AgreementError].forEach((err) => {
        if (err) err.textContent = "";
    });
}

if (lab13Form) {
    lab13Form.onsubmit = (event) => {
        event.preventDefault();

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ];

        const statusTextEl = document.querySelector("#status-text");
        if (!checks.every(Boolean)) {
            if (lab13FormStatus) {
                lab13FormStatus.hidden = false;
                if (statusTextEl) statusTextEl.textContent = "Исправьте ошибки в форме.";
                else lab13FormStatus.textContent = "Исправьте ошибки в форме.";
            }
            return;
        }

        const data = Object.fromEntries(new FormData(lab13Form));
        console.log("Данные формы:", data);

        lab13Form.reset();
        clearValidation();
        updateLab13Counter();

        if (lab13FormStatus) {
            lab13FormStatus.hidden = false;
            if (statusTextEl) statusTextEl.textContent = "Заявка принята!";
            else lab13FormStatus.textContent = "Заявка принята!";
        }
    };
}
































//14

function safeReadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
    } catch (err) {
        console.warn(`Ошибка чтения JSON из localStorage["${key}"]:`, err);
        return fallback;
    }
}

// Задание 01: Работа с JSON
const jsonProjects = JSON.stringify(portfolioProjects);
const restoredProjects = JSON.parse(jsonProjects);
console.log(
    "ЛР14 JSON — typeof:",
    typeof jsonProjects,
    "| исходно:",
    portfolioProjects.length,
    "| восстановлено:",
    restoredProjects.length
);

// Задания 02–03: Сохранение и восстановление темы
applyTheme(localStorage.getItem("theme") === "dark");
if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        const dark = document.body.classList.contains("dark");
        localStorage.setItem("theme", dark ? "dark" : "light");
    });
}

// Задание 04: Сохранение и восстановление фильтров
const allowedCategories = ["all", "landing", "shop", "app"];
const allowedTechnologies = ["all", "HTML", "CSS", "JavaScript", "React"];
const allowedSorts = ["default", "name-asc", "name-desc", "rating-desc", "year-desc"];

function saveFilters() {
    localStorage.setItem(
        "filters",
        JSON.stringify({
            category: currentCategory,
            technology: currentTechnology,
            sortBy: currentSortBy
        })
    );
}

const savedFilters = safeReadJSON("filters", {});
if (savedFilters && typeof savedFilters === "object") {
    if (allowedCategories.includes(savedFilters.category)) {
        currentCategory = savedFilters.category;
    }
    if (allowedTechnologies.includes(savedFilters.technology)) {
        currentTechnology = savedFilters.technology;
    }
    if (allowedSorts.includes(savedFilters.sortBy)) {
        currentSortBy = savedFilters.sortBy;
    }
}

labCategoryButtons.forEach((btn) => {
    btn.classList.toggle("is-selected", btn.dataset.category === currentCategory);
    btn.addEventListener("click", saveFilters);
});

if (labTechSelect) {
    labTechSelect.value = currentTechnology;
    labTechSelect.addEventListener("change", saveFilters);
}

if (labSortSelect) {
    labSortSelect.value = currentSortBy;
    labSortSelect.addEventListener("change", saveFilters);
}

// Задание 05: Восстановление и сохранение черновика сообщения
if (lab13MessageInput) {
    lab13MessageInput.value = localStorage.getItem("draft") ?? "";
    updateLab13Counter();
    lab13MessageInput.addEventListener("input", () => {
        localStorage.setItem("draft", lab13MessageInput.value);
    });
}

document.querySelectorAll("#services-list .order-service-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        if (lab13MessageInput) {
            localStorage.setItem("draft", lab13MessageInput.value);
        }
    });
});

// Задание 06: SessionStorage — счётчик загрузок страницы в текущей вкладке
const sessionVisits = Number(sessionStorage.getItem("visits") ?? 0) + 1;
sessionStorage.setItem("visits", String(sessionVisits));
const sessionVisitsEl = document.querySelector("#session-visits");
if (sessionVisitsEl) {
    sessionVisitsEl.textContent = `Загрузок в этой вкладке: ${sessionVisits}`;
}
console.log("ЛР14 SessionStorage visits:", sessionVisits);

// Задания 07–08: Избранные проекты
const validProjectIds = new Set(portfolioProjects.map((project) => project.id));
const rawFavorites = safeReadJSON("favorites", []);
let favorites = Array.isArray(rawFavorites)
    ? [...new Set(rawFavorites.filter((id) => validProjectIds.has(id)))]
    : [];
let onlyFavorites = false;

const favoritesFilterBtn = document.querySelector("#favorites-filter");
const favoritesCountEl = document.querySelector("#favorites-count");

function updateFavoritesCounter() {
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
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateFavoritesCounter();
    updateProjects();
}

function filterFavorites(items) {
    return onlyFavorites
        ? items.filter((project) => favorites.includes(project.id))
        : items;
}

const lab12CreateProjectCard = createProjectCard;
createProjectCard = function (project) {
    const card = lab12CreateProjectCard(project);
    const titleEl = card.querySelector(".project-item-title");
    if (!titleEl) return card;

    const header = document.createElement("div");
    header.classList.add("project-item-header");
    titleEl.replaceWith(header);
    header.appendChild(titleEl);

    const isFavorite = favorites.includes(project.id);
    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-btn");
    heart.textContent = isFavorite ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(isFavorite));
    heart.setAttribute("aria-label", "Избранное");
    heart.title = isFavorite ? "Убрать из избранного" : "Добавить в избранное";
    heart.addEventListener("click", () => toggleFavorite(project.id));

    header.appendChild(heart);
    return card;
};

updateProjects = function () {
    let processed = searchProjects(portfolioProjects, lab13Query);
    processed = filterProjects(processed, currentCategory);
    processed = filterByTechnology(processed, currentTechnology);
    processed = filterFavorites(processed);
    processed = sortProjects(processed, currentSortBy);

    renderProjects(processed, currentLimit);
    updateCounter(processed.length);
    updateEmptyState(processed);
};

if (favoritesFilterBtn) {
    favoritesFilterBtn.addEventListener("click", () => {
        onlyFavorites = !onlyFavorites;
        favoritesFilterBtn.classList.toggle("is-selected", onlyFavorites);
        favoritesFilterBtn.setAttribute("aria-pressed", String(onlyFavorites));
        currentLimit = 4;
        updateProjects();
    });
}

updateFavoritesCounter();
updateProjects();

// Задания 09–10: Автоматический слайдер отзывов и управление таймером
const reviewsSlider = document.querySelector(".reviews-slider");
let sliderIntervalId = null;

function startSlider() {
    if (sliderIntervalId !== null) return;
    sliderIntervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(sliderIntervalId);
    sliderIntervalId = null;
}

if (reviewsSlider && reviews.length > 1) {
    reviewsSlider.addEventListener("mouseenter", stopSlider);
    reviewsSlider.addEventListener("mouseleave", startSlider);
    startSlider();
}

// Задание 11: Debounce для поиска
function debounce(fn, delay = 300) {
    let timerId;
    const debounced = (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
    debounced.cancel = () => clearTimeout(timerId);
    return debounced;
}

const delayedUpdate = debounce(() => {
    console.log("ЛР14 Debounce — выполнен поиск по запросу:", JSON.stringify(lab13Query));
    updateProjects();
}, 300);

if (lab13SearchInput) {
    lab13SearchInput.oninput = () => {
        lab13Query = lab13SearchInput.value;
        currentLimit = 4;
        if (lab13Query.trim() === "") {
            delayedUpdate.cancel();
            updateProjects();
        } else {
            delayedUpdate();
        }
    };
}

if (lab13ClearSearchBtn) {
    lab13ClearSearchBtn.onclick = () => {
        delayedUpdate.cancel();
        if (lab13SearchInput) {
            lab13SearchInput.value = "";
            lab13SearchInput.focus();
        }
        lab13Query = "";
        currentLimit = 4;
        updateProjects();
    };
}

// Задание 12: Создание Promise (имитация асинхронной отправки)
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) {
                resolve("Заявка принята!");
            } else {
                reject(new Error("Ошибка отправки"));
            }
        }, 2000);
    });
}

// Задание 14: Управление состояниями интерфейса формы
const statusSpinner = lab13FormStatus ? lab13FormStatus.querySelector(".spinner") : null;
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

function setState(type, message = "") {
    if (!lab13FormStatus) return;
    lab13FormStatus.classList.remove("loading", "success", "error");
    lab13FormStatus.classList.add(type);
    lab13FormStatus.hidden = false;
    if (statusSpinner) {
        statusSpinner.hidden = type !== "loading";
    }
    if (statusText) {
        statusText.textContent = message;
    }
    if (sendBtn) {
        sendBtn.disabled = type === "loading";
    }
}

// Задание 13: Асинхронная обработка отправки формы
let sending = false;

if (lab13Form) {
    lab13Form.onsubmit = async (event) => {
        event.preventDefault();
        if (sending) return;

        const checks = [
            validateName(),
            validateEmail(),
            validatePhone(),
            validateService(),
            validateMessage(),
            validateAgreement()
        ];

        if (!checks.every(Boolean)) {
            setState("error", "Исправьте ошибки в форме.");
            return;
        }

        const data = Object.fromEntries(new FormData(lab13Form));
        console.log("Данные формы:", data);

        sending = true;
        setState("loading", "Отправляем...");

        try {
            const result = await sendForm(Math.random() > 0.3);
            lab13Form.reset();
            clearValidation();
            updateLab13Counter();
            localStorage.removeItem("draft");
            setState("success", result);
        } catch (err) {
            setState("error", err.message);
        } finally {
            sending = false;
            if (sendBtn) {
                sendBtn.disabled = false;
            }
        }
    };
}