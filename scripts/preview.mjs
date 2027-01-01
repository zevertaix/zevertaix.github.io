/**
 * Serves /out the way GitHub Pages does: under the base path, with folder
 * redirects and 404.html. Use the same env variables as for the build.
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { getPagesUrl } from "./pages-url.mjs";

const { basePath } = getPagesUrl();
const root = resolve(import.meta.dirname, "../out");
const port = Number(process.env.PORT) || 4173;
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".pdf": "application/pdf",
};

if (!existsSync(root)) {
  console.error("No /out folder yet. Run `npm run build` first.");
  process.exit(1);
}

createServer((request, response) => {
  const send = (status, file) => {
    response.writeHead(status, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(response);
  };
  let path;
  try {
    path = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
  } catch {
    return send(404, join(root, "404.html"));
  }
  const inSite = path === basePath || path.startsWith(`${basePath}/`);
  let file = resolve(root, `.${path.slice(basePath.length) || "/"}`);
  if (!inSite || (file !== root && !file.startsWith(root + sep)) || !existsSync(file)) return send(404, join(root, "404.html"));
  if (statSync(file).isDirectory()) {
    if (!path.endsWith("/")) return response.writeHead(301, { Location: `${path}/` }).end();
    file = join(file, "index.html");
    if (!existsSync(file)) return send(404, join(root, "404.html"));
  }
  send(200, file);
}).listen(port, () => console.log(`http://localhost:${port}${basePath}/`));
