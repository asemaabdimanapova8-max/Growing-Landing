# Growing Landing (grow.dev) — Лабораторная работа №15

Учебный лендинг-портфолио на чистых HTML, CSS и Vanilla JavaScript с переходом на локальные JSON-данные, внешний REST API (JSONPlaceholder), ES Modules и подготовкой к публикации на GitHub Pages.

## Технологии
- **HTML5** (семантическая разметка, `aria-*` доступность, `type="module"`)
- **CSS3** (Flexbox, Grid, адаптивный дизайн, светлая и тёмная темы)
- **Vanilla JavaScript (ES Modules)** — без SCSS, React, сторонних библиотек и `innerHTML` для карточек
- **Fetch API**, `Promise.all()`, `Promise.allSettled()`, `async/await`
- **Web Storage API** (`localStorage` и `sessionStorage`)
- **JSONPlaceholder REST API** (`https://jsonplaceholder.typicode.com`)

## Возможности (ЛР №6–15)
### Новое в лабораторной работе №15
- Локальные JSON-файлы в папке `data/`:
  - `data/projects.json` (12 проектов с сохранением всех ID и полей)
  - `data/services.json` (4 услуги с привязкой к форме заказа)
  - `data/reviews.json` (3 отзыва с инициалами и рейтингом)
- Универсальный HTTP-клиент `js/api.js` с проверкой `response.ok`, обработкой `204 No Content` и `loadJSON()`.
- Параллельная загрузка локальных данных через `Promise.all()` в `js/content.js` и независимая загрузка локальных разделов и Blog через `Promise.allSettled()` в `js/main.js`.
- Состояния интерфейса **Loading / Error / Empty / Success** и кнопка **Retry («Повторить»)** с флагом `loading` и защитой от повторных кликов для каждого загружаемого раздела.
- Раздел **Blog** (`js/blog.js`):
  - параллельная загрузка `/posts` и `/users` из JSONPlaceholder;
  - связь публикации с автором через `users.find()`;
  - адаптивная сетка: **3 колонки** на широком экране, **2** на планшете, **1** на телефоне;
  - поиск по заголовку + фильтр по автору (совместная работа, сброс лимита);
  - показ по 6 записей и кнопка «Показать ещё»;
  - кнопка «Читать подробнее» с ленивой загрузкой комментариев `/posts/{id}/comments`, кэшированием и локальной обработкой ошибок (ошибка комментариев не скрывает Blog).
- Учебный модуль `js/rest-demo.js` для проверки методов **GET, POST, PUT, PATCH, DELETE** (вызывается вручную по кнопке в разделе Blog, не запускается автоматически при старте).
- Полное разделение JavaScript на ES Modules без циклических импортов и с единой точкой входа `js/main.js`.

### Сохранено из лабораторных №6–14
- Профиль разработчика, навыки, статистика, страница `about.html` (ЛР №6–10).
- Светлая/тёмная тема с сохранением в `localStorage` (`js/theme.js`).
- Доступный FAQ-аккордеон (`js/faq.js`).
- Слайдер отзывов с автопрокруткой, паузой при наведении и безопасным запуском только при наличии >1 отзыва (`js/reviews.js`).
- Каталог проектов: поиск с `debounce`, фильтры по категориям и технологиям, сортировка, избранное со счётчиком, восстановление фильтров **до первого рендера**, «Показать ещё» (`js/projects.js`).
- Приветствие посетителя, счётчик визитов `sessionStorage` и страница `storage-test.html`.
- Контактная форма: валидация 6 полей через `RegExp`, маска телефона `+996`, черновик сообщения в `localStorage`, счётчик символов, автозаполнение кнопкой «Заказать», имитация отправки через `Promise` со спиннером и состояниями (`js/form.js`).

## Структура проекта
```text
.
├── index.html              # Главная страница (подключает ./js/main.js как type="module")
├── about.html              # Страница «О нас» (ЛР №6–7)
├── storage-test.html       # Тест методов localStorage (ЛР №14)
├── css/
│   └── styles.css          # Стили сайта, тёмная тема, Blog и состояния
├── data/
│   ├── projects.json       # 12 проектов
│   ├── services.json       # 4 услуги
│   └── reviews.json        # 3 отзыва
├── images/                 # Изображения проектов (12 файлов)
├── assets/
│   └── icons/
│       └── favicon.svg     # Иконка сайта
├── js/
│   ├── api.js              # requestJSON() и loadJSON()
│   ├── storage.js          # localStorage, sessionStorage и debounce()
│   ├── theme.js            # Светлая/тёмная тема
│   ├── faq.js              # Аккордеон FAQ
│   ├── form.js             # Контактная форма и имитация отправки
│   ├── profile.js          # Профиль, навыки, about.html и приветствие
│   ├── projects.js         # Проекты, фильтры, поиск, сортировка, избранное
│   ├── services.js         # Карточки услуг и кнопка «Заказать»
│   ├── reviews.js          # Слайдер отзывов и автопрокрутка
│   ├── content.js          # Загрузка локальных JSON (Promise.all) и Retry
│   ├── blog.js             # Blog (JSONPlaceholder, авторы, комментарии)
│   ├── rest-demo.js        # Демонстрация GET/POST/PUT/PATCH/DELETE
│   └── main.js             # Единая точка входа приложения
├── .gitignore
├── .nojekyll               # Для корректной публикации на GitHub Pages
└── README.md
```

## Запуск локально
> Важно: ES Modules и `fetch("./data/...")` **не работают** через `file://`. Используйте HTTP-сервер.

- **VS Code Live Server:** откройте папку проекта и нажмите **Go Live** на `index.html`.
- **Через Python:**
  ```bash
  python -m http.server 8000
  ```
  и откройте `http://localhost:8000`.

## Как проверить состояния (Задание 13)
1. **Ошибка (Error) и Retry:** в `js/content.js` временно замените `"projects.json"` на `"projects-missing.json"`, убедитесь, что отображается сообщение об ошибке и кнопка «Повторить», затем верните обратно.
2. **Пустой массив (Empty):** временно замените содержимое `data/projects.json` на `[]` — отобразится Empty-состояние без ошибки.
3. **Медленная сеть:** DevTools → Network → Throttling → *Slow 3G* — проверьте Loading-состояния и блокировку кнопок Retry.
4. **GET / POST / PUT / PATCH / DELETE:** нажмите кнопку «Проверить REST API» внизу раздела **Blog** и проверьте **Console** и **Network → Fetch/XHR**.

## Публикация на GitHub и GitHub Pages (Задания 14–15)
```bash
git init
git status
git add .
git commit -m "Complete laboratory work 15"
git branch -M main
git remote add origin <URL_ВАШЕГО_РЕПОЗИТОРИЯ>
git push -u origin main
```
Затем в репозитории на GitHub:
1. **Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save**.
2. Дождитесь завершения GitHub Actions и откройте опубликованную ссылку.
3. Убедитесь, что `index.html` в корне, все пути относительные и регистр имён файлов совпадает (например, `Code_Generated_Image.jpeg`).

## Скриншот и ссылка
- Скриншот: *(добавьте `docs/screenshot.png` после публикации)*
- Публичная ссылка (GitHub Pages): *(вставьте `https://<username>.github.io/<repo>/`)*

> Примечание: GitHub Pages — статический хостинг. Контактная форма остаётся учебной имитацией на `Promise`. Не храните секреты или ключи API в репозитории.
