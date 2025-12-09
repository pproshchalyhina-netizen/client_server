const http = require("http");
const url = require("url");

let requestCount = 0; // лічильник запитів

const server = http.createServer((req, res) => {
    requestCount++;

    // Логування
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

    // Додаємо CORS-заголовки для всіх відповідей
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    // Обробка PREFlight-запиту (OPTIONS)
    if (req.method === "OPTIONS") {
        res.writeHead(204); // No Content
        res.end();
        return;
    }

    const parsedUrl = url.parse(req.url, true);

    // ----------- GET / -----------
    if (req.method === "GET" && parsedUrl.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(`<h1>Вітаю! Це головна сторінка сервера 🚀</h1>`);
        return;
    }

    // ----------- GET /status -----------
    if (req.method === "GET" && parsedUrl.pathname === "/status") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            serverTime: new Date().toISOString(),
            handledRequests: requestCount
        }));
        return;
    }

    // ----------- POST /data -----------
    if (req.method === "POST" && parsedUrl.pathname === "/data") {
        let body = "";
        req.on("data", chunk => {
            body += chunk.toString();
        });
        req.on("end", () => {
            try {
                const json = JSON.parse(body);
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    message: "Дані отримано успішно!",
                    received: json
                }));
            } catch (error) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ error: "Некоректний JSON" }));
            }
        });
        return;
    }

    // ----------- 404 Not Found -----------
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Маршрут не знайдено" }));
});

server.listen(3000, () => {
    console.log("Сервер запущено на http://localhost:3000");
    console.log("CORS увімкнено для всіх джерел (*)");
});
