/**
 * Checks /out before it is deployed: every page exists, and every internal
 * link, script, stylesheet, font and image uses the base path and resolves to
 * a real file. Use the same env variables as for the build.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { getPagesUrl } from "./pages-url.mjs";

const { basePath, siteUrl } = getPagesUrl();
const out = resolve(import.meta.dirname, "../out");
const errors = new Set();
let checked = 0;

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );

if (!existsSync(out)) {
  console.error("No /out folder. Run `npm run build` first.");
  process.exit(1);
}

const files = walk(out);
const html = new Map(files.filter((file) => file.endsWith(".html")).map((file) => [file, readFileSync(file, "utf8")]));

/** The file a site path points to, or null. */
function toFile(path) {
  const file = join(out, decodeURIComponent(path));
  if (!existsSync(file)) return null;
  if (!statSync(file).isDirectory()) return file;
  const index = join(file, "index.html");
  return existsSync(index) ? index : null;
}

function check(url, from) {
  if (url.startsWith(siteUrl)) url = basePath + url.slice(siteUrl.length);
  if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) return; // another site, mailto:, data:
  checked += 1;
  const where = relative(out, from);
  const [address, hash] = url.split("#");
  const path = address.split("?")[0];
  let target = from;
  if (path.startsWith("/")) {
    if (path !== basePath && !path.startsWith(`${basePath}/`)) return errors.add(`${where}: ${url} is missing the base path "${basePath}"`);
    target = toFile(path.slice(basePath.length));
  } else if (path) {
    target = toFile(relative(out, resolve(dirname(from), path)));
  }
  if (!target) return errors.add(`${where}: ${url} does not exist`);
  if (hash && html.has(target) && !html.get(target).includes(`id="${hash}"`)) errors.add(`${where}: ${url} has no matching id`);
}

for (const page of ["", "about", "experience", "projects", "skills", "certificates", "contact"]) {
  if (!html.has(join(out, page, "index.html"))) errors.add(`Missing page: /${page}`);
}
for (const file of ["404.html", "sitemap.xml", "robots.txt", "og.png"]) {
  if (!existsSync(join(out, file))) errors.add(`Missing file: ${file}`);
}

for (const [file, content] of html) {
  const markup = content.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, "$1");
  for (const [, url] of markup.matchAll(/\s(?:href|src)="([^"]*)"/g)) check(url.replaceAll("&amp;", "&"), file);
  for (const [, set] of markup.matchAll(/\s(?:srcset|imagesrcset)="([^"]*)"/gi))
    for (const part of set.split(",")) check(part.trim().split(/\s+/)[0], file);
  for (const [, url] of markup.matchAll(/<meta property="og:(?:image|url)" content="([^"]*)"/g)) check(url, file);
}
for (const file of files.filter((name) => name.endsWith(".css"))) {
  for (const [, url] of readFileSync(file, "utf8").matchAll(/url\(["']?([^"')]+)["']?\)/g)) check(url, file);
}
for (const [, url] of readFileSync(join(out, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if (!url.startsWith(siteUrl)) errors.add(`sitemap.xml: ${url} is not under ${siteUrl}`);
  check(url, join(out, "sitemap.xml"));
}

if (errors.size > 0) {
  console.error([...errors].join("\n"));
  console.error(`\n${errors.size} problem(s) in /out`);
  process.exit(1);
}
console.log(`OK: ${html.size} pages, ${checked} internal references, base path "${basePath || "/"}", ${siteUrl}`);
