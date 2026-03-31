import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const HOST = "127.0.0.1";
const PORT = 4173;
const ROOT = join(process.cwd(), "src");

const mimeByExt = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function resolvePath(urlPath) {
  const safePath = normalize(decodeURIComponent(urlPath).split("?")[0]).replace(/^(\.\.[/\\])+/, "");
  const rawPath = safePath === "/" ? "/index.html" : safePath;
  return join(ROOT, rawPath);
}

const server = createServer(async (req, res) => {
  try {
    const filePath = resolvePath(req.url || "/");
    const fileStat = await stat(filePath);
    const resolvedFilePath = fileStat.isDirectory() ? join(filePath, "index.html") : filePath;
    const content = await readFile(resolvedFilePath);
    const contentType = mimeByExt[extname(resolvedFilePath)] || "application/octet-stream";

    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  } catch {
    try {
      const notFoundPath = join(ROOT, "404.html");
      const content = await readFile(notFoundPath);
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      res.end(content);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 – Page not found");
    }
  }
});

server.listen(PORT, HOST, () => {
  console.log(`FitFlair storefront running at http://${HOST}:${PORT}`);
});

