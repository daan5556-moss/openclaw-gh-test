import http from "node:http";
import { URL } from "node:url";
import { categories, jokesByCategory, allJokes, randomItem } from "./jokes.js";

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

function sendJson(res, statusCode, obj) {
  const body = JSON.stringify(obj, null, 2);
  res.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body)
  });
  res.end(body);
}

function notFound(res, extra = {}) {
  sendJson(res, 404, { error: "not_found", ...extra });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host}`);
  const path = url.pathname;

  if (req.method !== "GET") {
    return sendJson(res, 405, { error: "method_not_allowed", allowed: ["GET"] });
  }

  if (path === "/" ) {
    return sendJson(res, 200, {
      name: "jokes-api",
      endpoints: [
        "GET /categories",
        "GET /jokes",
        "GET /jokes?category=dad",
        "GET /jokes/random",
        "GET /jokes/random/{category}"
      ]
    });
  }

  if (path === "/categories") {
    return sendJson(res, 200, { categories });
  }

  if (path === "/jokes") {
    const category = url.searchParams.get("category");
    if (!category) {
      const jokes = allJokes();
      return sendJson(res, 200, { count: jokes.length, jokes });
    }

    const key = category.toLowerCase();
    const list = jokesByCategory[key];
    if (!list) {
      return sendJson(res, 404, { error: "unknown_category", category, available: categories });
    }

    const jokes = list.map((j) => ({ ...j, category: key }));
    return sendJson(res, 200, { category: key, count: jokes.length, jokes });
  }

  if (path === "/jokes/random") {
    const jokes = allJokes();
    return sendJson(res, 200, randomItem(jokes));
  }

  const match = path.match(/^\/jokes\/random\/([^/]+)$/);
  if (match) {
    const category = decodeURIComponent(match[1]).toLowerCase();
    const list = jokesByCategory[category];
    if (!list) {
      return sendJson(res, 404, { error: "unknown_category", category, available: categories });
    }

    const joke = randomItem(list);
    return sendJson(res, 200, { ...joke, category });
  }

  return notFound(res, { path });
});

server.listen(port, () => {
  console.log(`jokes-api listening on http://localhost:${port}`);
});
