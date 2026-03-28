import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "..");
const frontendDir = path.join(rootDir, "frontend");
const port = Number(process.env.PORT || 3000);

function sendJson(response, statusCode, payload) {
  const body = JSON.stringify(payload, null, 2);
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
  });
  response.end(body);
}

function getContentType(filePath) {
  if (filePath.endsWith(".html")) return "text/html; charset=utf-8";
  if (filePath.endsWith(".css")) return "text/css; charset=utf-8";
  if (filePath.endsWith(".js")) return "application/javascript; charset=utf-8";
  return "text/plain; charset=utf-8";
}

async function sendFile(response, filePath) {
  try {
    const content = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": getContentType(filePath),
      "Content-Length": content.byteLength,
    });
    response.end(content);
  } catch {
    sendJson(response, 404, { error: "Arquivo nao encontrado." });
  }
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host}`);

  if (url.pathname === "/api/health") {
    return sendJson(response, 200, {
      ok: true,
      message: "Servidor ativo.",
      stack: "Node.js + frontend estatico",
    });
  }

  if (url.pathname === "/api/goal") {
    return sendJson(response, 200, {
      name: "Repo Graph Lab",
      currentPhase: "Fundamentos e primeiro backend",
      finalGoal: "Analisar repositorios e montar um grafo navegavel de codigo e dados.",
    });
  }

  if (url.pathname === "/") {
    return sendFile(response, path.join(frontendDir, "index.html"));
  }

  if (url.pathname === "/app.js") {
    return sendFile(response, path.join(frontendDir, "app.js"));
  }

  if (url.pathname === "/styles.css") {
    return sendFile(response, path.join(frontendDir, "styles.css"));
  }

  return sendJson(response, 404, { error: "Rota nao encontrada." });
});

server.listen(port, () => {
  console.log(`Servidor em http://localhost:${port}`);
});

