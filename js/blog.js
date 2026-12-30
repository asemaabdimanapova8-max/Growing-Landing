// Модуль раздела Blog: загрузка публикаций, авторов и комментариев из JSONPlaceholder (ЛР №15, задания 09–10)

import { requestJSON } from "./api.js";
import { debounce } from "./storage.js";

const API_BASE = "https://jsonplaceholder.typicode.com";
const PAGE_SIZE = 6;

let posts = [];
let users = [];
let query = "";
let selectedAuthorId = "all";
let limit = PAGE_SIZE;
let loading = false;
let initialized = false;

const commentsCache = new Map();
const loadingComments = new Set();

function getElements() {
    return {
        section: document.querySelector("#blog"),
        searchInput: document.querySelector("#blog-search"),
        authorSelect: document.querySelector("#blog-author"),
        statusEl: document.querySelector("#blog-status"),
        retryBtn: document.querySelector("#blog-retry"),
        listEl: document.querySelector("#blog-list"),
        moreBtn: document.querySelector("#blog-more")
    };
}

function setBlogState(state, message = "") {
    const els = getElements();
    if (els.statusEl) {
        els.statusEl.classList.remove("is-loading", "is-error", "is-empty");
    }

    if (state === "loading") {
        if (els.statusEl) {
            els.statusEl.textContent = message || "Загружаем публикации...";
            els.statusEl.classList.add("is-loading");
            els.statusEl.hidden = false;
        }
        if (els.retryBtn) els.retryBtn.hidden = true;
        if (els.listEl) {
            els.listEl.replaceChildren();
            els.listEl.hidden = true;
        }
        if (els.moreBtn) els.moreBtn.hidden = true;
        return;
    }

    if (state === "error") {
        if (els.statusEl) {
            els.statusEl.textContent = message || "Не удалось загрузить публикации.";
            els.statusEl.classList.add("is-error");
            els.statusEl.hidden = false;
        }
        if (els.retryBtn) els.retryBtn.hidden = false;
        if (els.listEl) {
            els.listEl.replaceChildren();
            els.listEl.hidden = true;
        }
        if (els.moreBtn) els.moreBtn.hidden = true;
        return;
    }

    if (state === "empty") {
        if (els.statusEl) {
            els.statusEl.textContent = message || "Публикации не найдены.";
            els.statusEl.classList.add("is-empty");
            els.statusEl.hidden = false;
        }
        if (els.retryBtn) els.retryBtn.hidden = true;
        if (els.listEl) {
            els.listEl.replaceChildren();
            els.listEl.hidden = true;
        }
        if (els.moreBtn) els.moreBtn.hidden = true;
        return;
    }

    // success
    if (els.statusEl) {
        els.statusEl.textContent = "";
        els.statusEl.hidden = true;
    }
    if (els.retryBtn) els.retryBtn.hidden = true;
    if (els.listEl) els.listEl.hidden = false;
}

function populateAuthors(authorList) {
    const { authorSelect } = getElements();
    if (!authorSelect) return;

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "Все авторы";

    const options = authorList.map((user) => {
        const option = document.createElement("option");
        option.value = String(user.id);
        option.textContent = user.name;
        return option;
    });

    authorSelect.replaceChildren(allOption, ...options);
    authorSelect.value =
        selectedAuthorId === "all" || authorList.some((u) => String(u.id) === selectedAuthorId)
            ? selectedAuthorId
            : "all";
}

function filterPosts(postList, searchQuery, authorId) {
    const normalized = searchQuery.trim().toLowerCase();
    return postList.filter(
        (post) =>
            post.title.toLowerCase().includes(normalized) &&
            (authorId === "all" || post.userId === Number(authorId))
    );
}

async function fetchComments(postId) {
    return requestJSON(`${API_BASE}/posts/${postId}/comments`);
}

function renderCommentsList(container, comments) {
    if (!comments.length) {
        const empty = document.createElement("p");
        empty.className = "blog-comments-status";
        empty.textContent = "Комментариев пока нет.";
        container.replaceChildren(empty);
        return;
    }

    const items = comments.map((comment) => {
        const item = document.createElement("div");
        item.className = "blog-comment-item";

        const name = document.createElement("strong");
        name.className = "blog-comment-author";
        name.textContent = comment.name;

        const body = document.createElement("p");
        body.className = "blog-comment-body";
        body.textContent = comment.body;

        item.appendChild(name);
        item.appendChild(body);
        return item;
    });

    container.replaceChildren(...items);
}

async function loadPostComments(postId, commentsBox, toggleBtn) {
    if (loadingComments.has(postId)) return;

    if (commentsCache.has(postId)) {
        renderCommentsList(commentsBox, commentsCache.get(postId));
        return;
    }

    loadingComments.add(postId);
    toggleBtn.disabled = true;

    const status = document.createElement("p");
    status.className = "blog-comments-status";
    status.setAttribute("role", "status");
    status.textContent = "Загружаем комментарии...";
    commentsBox.replaceChildren(status);

    try {
        const comments = await fetchComments(postId);
        const safeComments = Array.isArray(comments) ? comments : [];
        commentsCache.set(postId, safeComments);
        renderCommentsList(commentsBox, safeComments);
    } catch (err) {
        const errBox = document.createElement("div");
        errBox.className = "blog-comments-error";

        const errText = document.createElement("p");
        errText.className = "blog-comments-status is-error";
        errText.textContent = `Ошибка загрузки комментариев: ${err.message}`;

        const retryBtn = document.createElement("button");
        retryBtn.type = "button";
        retryBtn.className = "retry-btn retry-btn--sm";
        retryBtn.textContent = "Повторить";
        retryBtn.addEventListener("click", () => loadPostComments(postId, commentsBox, toggleBtn));

        errBox.appendChild(errText);
        errBox.appendChild(retryBtn);
        commentsBox.replaceChildren(errBox);
    } finally {
        loadingComments.delete(postId);
        toggleBtn.disabled = false;
    }
}

function createBlogCard(post, author) {
    const card = document.createElement("article");
    card.className = "blog-card";

    const authorEl = document.createElement("span");
    authorEl.className = "blog-author-badge";
    authorEl.textContent = author?.name ?? "Неизвестный автор";

    const titleEl = document.createElement("h3");
    titleEl.className = "blog-card-title";
    titleEl.textContent = post.title;

    const bodyEl = document.createElement("p");
    bodyEl.className = "blog-card-body";
    bodyEl.textContent = post.body;

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "button button-outline blog-comments-btn";
    toggleBtn.textContent = "Читать подробнее";
    toggleBtn.setAttribute("aria-expanded", "false");

    const commentsBox = document.createElement("div");
    commentsBox.className = "blog-comments";
    commentsBox.hidden = true;

    toggleBtn.addEventListener("click", async () => {
        if (loadingComments.has(post.id)) return;

        const isOpen = !commentsBox.hidden;
        if (isOpen) {
            commentsBox.hidden = true;
            toggleBtn.textContent = "Читать подробнее";
            toggleBtn.setAttribute("aria-expanded", "false");
            return;
        }

        commentsBox.hidden = false;
        toggleBtn.textContent = "Скрыть комментарии";
        toggleBtn.setAttribute("aria-expanded", "true");
        await loadPostComments(post.id, commentsBox, toggleBtn);
    });

    card.appendChild(authorEl);
    card.appendChild(titleEl);
    card.appendChild(bodyEl);
    card.appendChild(toggleBtn);
    card.appendChild(commentsBox);

    return card;
}

function renderBlog() {
    const els = getElements();
    if (!els.listEl) return;

    if (!posts.length) {
        setBlogState("empty", "Публикации пока отсутствуют.");
        return;
    }

    const filtered = filterPosts(posts, query, selectedAuthorId);
    if (!filtered.length) {
        setBlogState("empty", "По вашему запросу публикации не найдены.");
        return;
    }

    setBlogState("success");

    const cards = filtered.slice(0, limit).map((post) => {
        const author = users.find((user) => user.id === post.userId);
        return createBlogCard(post, author);
    });

    els.listEl.replaceChildren(...cards);

    if (els.moreBtn) {
        els.moreBtn.hidden = limit >= filtered.length;
    }
}

export function hasBlogSection() {
    return Boolean(getElements().section);
}

export async function loadBlog() {
    if (loading || !hasBlogSection()) return;
    const { retryBtn } = getElements();

    loading = true;
    if (retryBtn) retryBtn.disabled = true;
    setBlogState("loading", "Загружаем публикации и авторов...");

    try {
        const [postsData, usersData] = await Promise.all([
            requestJSON(`${API_BASE}/posts`),
            requestJSON(`${API_BASE}/users`)
        ]);

        posts = Array.isArray(postsData) ? postsData : [];
        users = Array.isArray(usersData) ? usersData : [];
        limit = PAGE_SIZE;
        commentsCache.clear();
        loadingComments.clear();

        populateAuthors(users);
        renderBlog();
    } catch (err) {
        setBlogState(
            "error",
            `Не удалось загрузить Blog (${err.message}). Проверьте подключение к сети и нажмите «Повторить».`
        );
        console.error("Ошибка загрузки Blog:", err);
    } finally {
        loading = false;
        if (retryBtn) retryBtn.disabled = false;
    }
}

export function initBlog() {
    if (initialized) return;
    const els = getElements();
    if (!els.section) return;
    initialized = true;

    const delayedFilter = debounce(() => {
        renderBlog();
    }, 250);

    if (els.searchInput) {
        els.searchInput.addEventListener("input", () => {
            query = els.searchInput.value;
            limit = PAGE_SIZE;
            if (query.trim() === "") {
                delayedFilter.cancel();
                renderBlog();
            } else {
                delayedFilter();
            }
        });
    }

    if (els.authorSelect) {
        els.authorSelect.addEventListener("change", () => {
            selectedAuthorId = els.authorSelect.value;
            limit = PAGE_SIZE;
            renderBlog();
        });
    }

    if (els.moreBtn) {
        els.moreBtn.addEventListener("click", () => {
            limit += PAGE_SIZE;
            renderBlog();
        });
    }

    if (els.retryBtn) {
        els.retryBtn.addEventListener("click", loadBlog);
    }
}
