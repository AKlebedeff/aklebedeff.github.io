
const API_URL =
    "https://api.sql-handbook.de5.net/api/time";

// Получение динамических данных с сервера

async function loadServerTime() {

    const status = document.getElementById("api-status");
    const start = performance.now();

    status.textContent = "Проверка...";
    status.style.color = "#777";

    try {

        const response = await fetch(API_URL, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const data = await response.json();

        const latency = Math.round(
            performance.now() - start
        );

        document.getElementById("server-time")
            .textContent = new Date(
                data.current_time
            ).toLocaleString("ru-RU");

        status.textContent = "● Online";
        status.style.color = "green";

        document.getElementById("api-latency")
            .textContent =
                "Время ответа: " + latency + " мс";

        document.getElementById("processing-time")
            .textContent =
                "Обработка на Origin: " +
                data.processing_time_ms + " мс";

    } catch (error) {

        status.textContent = "● Offline / Error";
        status.style.color = "red";

        document.getElementById("server-time")
            .textContent = "Данные недоступны";

        document.getElementById("api-latency")
            .textContent = error.message;

        document.getElementById("processing-time")
            .textContent = "";

    }
}


// Интерактивный поиск

const commands = [
    { name: "SELECT", desc: "Выборка данных" },
    { name: "WHERE", desc: "Фильтрация строк" },
    { name: "JOIN", desc: "Соединение таблиц" },
    { name: "GROUP BY", desc: "Группировка данных" },
    { name: "HAVING", desc: "Фильтрация групп" },
    { name: "ORDER BY", desc: "Сортировка" },
    { name: "WITH", desc: "Табличные выражения CTE" },
    { name: "ROW_NUMBER", desc: "Нумерация строк" },
    { name: "INSERT", desc: "Добавление данных" },
    { name: "UPDATE", desc: "Изменение данных" },
    { name: "DELETE", desc: "Удаление данных" },
    { name: "PL/SQL", desc: "Процедурный язык Oracle" }
];

function renderCommands(filter = "") {

    const list = document.getElementById("sql-list");

    list.replaceChildren();

    const filtered = commands.filter(command =>
        (command.name + " " + command.desc)
            .toLowerCase()
            .includes(filter.toLowerCase())
    );

    filtered.forEach(command => {

        const item = document.createElement("li");

        item.textContent =
            command.name + " — " + command.desc;

        list.appendChild(item);

    });

    if (filtered.length === 0) {

        const item = document.createElement("li");
        item.textContent = "Ничего не найдено";
        list.appendChild(item);

    }
}


// Интерактивный тест

function checkAnswer(answer) {

    const result = document.getElementById("quiz-result");

    if (answer === "HAVING") {

        result.textContent =
            "Правильно! HAVING фильтрует группы.";

        result.style.color = "green";

    } else {

        result.textContent =
            "Неверно. Попробуйте ещё раз.";

        result.style.color = "red";

    }
}


// Инициализация при загрузке страницы

document.addEventListener("DOMContentLoaded", () => {

    loadServerTime();

    renderCommands();

    document.getElementById("sql-search")
        .addEventListener("input", event => {

            renderCommands(event.target.value);

        });

});
