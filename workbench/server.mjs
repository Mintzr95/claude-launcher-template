import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, normalize } from "node:path";

const root = new URL("./public/", import.meta.url);
const port = Number(process.env.PORT || 3000);
// Bansos endpoint supplied by the user; override with OPENAI_BASE_URL if needed.
const baseUrl = (process.env.OPENAI_BASE_URL || "https://bansos.gratis/v1").replace(/\/+$/, "");
const apiKey = process.env.OPENAI_API_KEY || "";
const defaultModel = process.env.OPENAI_MODEL || "";

const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml" };
const json = (res, status, value) => {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" });
  res.end(JSON.stringify(value));
};
async function readBody(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) throw new Error("Request too large (1 MB maximum).");
  }
  return raw ? JSON.parse(raw) : {};
}
async function proxy(path, options = {}) {
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY secret. Add it to Codespaces Secrets and restart the workspace.");
  const response = await fetch(baseUrl + path, {
    ...options,
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json", ...(options.headers || {}) },
    signal: AbortSignal.timeout(120_000)
  });
  const responseText = await response.text();
  let data;
  try { data = JSON.parse(responseText); } catch { data = { error: { message: responseText.slice(0, 1200) || response.statusText } }; }
  return { ok: response.ok, status: response.status, data };
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    if (req.method === "GET" && url.pathname === "/api/config") {
      return json(res, 200, { configured: Boolean(apiKey), baseUrl, defaultModel });
    }
    if (req.method === "GET" && url.pathname === "/api/models") {
      const result = await proxy("/models");
      return json(res, result.status, result.data);
    }
    if (req.method === "POST" && url.pathname === "/api/chat/completions") {
      const body = await readBody(req);
      if (!Array.isArray(body.messages) || body.messages.length === 0) return json(res, 400, { error: { message: "Provide a non-empty messages array." } });
      if (typeof body.model !== "string" || !body.model.trim()) return json(res, 400, { error: { message: "Choose a model first." } });
      const result = await proxy("/chat/completions", { method: "POST", body: JSON.stringify({
        model: body.model,
        messages: body.messages,
        temperature: typeof body.temperature === "number" ? body.temperature : 0.7,
        stream: false
      }) });
      return json(res, result.status, result.data);
    }
    if (req.method === "GET") {
      const requested = normalize(decodeURIComponent(url.pathname)).replace(/^([/\\]|\.\.(?:[/\\]|$))+/, "");
      const file = requested === "." ? "index.html" : requested;
      try {
        const content = await readFile(new URL(file, root));
        res.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream", "cache-control": "no-store" });
        return res.end(content);
      } catch {
        const content = await readFile(new URL("index.html", root));
        res.writeHead(200, { "content-type": mime[".html"], "cache-control": "no-store" });
        return res.end(content);
      }
    }
    return json(res, 404, { error: { message: "Not found" } });
  } catch (error) {
    return json(res, 500, { error: { message: error.message || "Unexpected server error" } });
  }
});
server.listen(port, "0.0.0.0", () => console.log(`Model Workbench listening on port ${port}; provider: ${baseUrl}`));
