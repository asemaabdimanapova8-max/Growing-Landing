// Отдельный учебный модуль для проверки HTTP-методов REST API на JSONPlaceholder (ЛР №15, задание 08)
// Не запускается автоматически при загрузке сайта — вызывается только вручную по кнопке или из Console.

import { requestJSON } from "./api.js";

const BASE_URL = "https://jsonplaceholder.typicode.com/posts";
const HEADERS = { "Content-Type": "application/json" };
const DEMO_POST = { title: "Demo", body: "Text", userId: 1 };

export async function runRestDemo() {
    console.group("ЛР №15 — Проверка HTTP-методов JSONPlaceholder");
    try {
        const getResult = await requestJSON(`${BASE_URL}/1`);
        console.log("GET /posts/1:", getResult);

        for (const method of ["POST", "PUT", "PATCH"]) {
            const url = method === "POST" ? BASE_URL : `${BASE_URL}/1`;
            const body = method === "PATCH" ? { title: "New" } : DEMO_POST;
            const result = await requestJSON(url, {
                method,
                headers: HEADERS,
                body: JSON.stringify(body)
            });
            console.log(`${method} ${url}:`, result);
        }

        const deleteResult = await requestJSON(`${BASE_URL}/1`, { method: "DELETE" });
        console.log("DELETE /posts/1:", deleteResult);
    } catch (err) {
        console.error("Ошибка REST-демонстрации:", err);
    } finally {
        console.groupEnd();
    }
}
