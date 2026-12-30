// Модуль для работы с HTTP-запросами через Fetch API (ЛР №15, задание 03)

export async function requestJSON(url, options) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}${response.statusText ? " " + response.statusText : ""}`);
    }
    if (response.status === 204) {
        return null;
    }
    return response.json();
}

export function loadJSON(file) {
    return requestJSON("./data/" + file);
}
