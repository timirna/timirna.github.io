// Runs after `next build`: makes the Tank site (web/public/new) the main site.
// - the Netflix-style home moves to /series/
// - every Tank page is served from the root, with its "/new/" links rewritten
// - Next-only pages (/journey/, /resume/, /playground/, project pages Tank
//   doesn't have) keep working; Tank wins where both have a page
// - /new/ becomes a redirect to / so old links still land
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "out");
const tank = join(out, "new");
if (!existsSync(tank)) {
  console.warn("[promote-tank] out/new not found, nothing to do");
  process.exit(0);
}

mkdirSync(join(out, "series"), { recursive: true });
renameSync(join(out, "index.html"), join(out, "series", "index.html"));

const TEXT = new Set([".html", ".css", ".js"]);
let pages = 0;
// Next keeps client-navigation payloads (index.txt, __next.*.txt) beside each
// page. Where Tank replaces a page they would still render the old Next page
// on in-app navigation, so drop them; Next then falls back to a full page load.
function dropNextPayloads(dir) {
  if (!existsSync(dir)) return;
  for (const f of readdirSync(dir)) {
    if (f === "index.txt" || (f.startsWith("__next.") && f.endsWith(".txt"))) rmSync(join(dir, f));
  }
}
function copyTree(dir) {
  for (const name of readdirSync(dir)) {
    const src = join(dir, name);
    const dest = join(out, relative(tank, src));
    if (statSync(src).isDirectory()) {
      mkdirSync(dest, { recursive: true });
      copyTree(src);
    } else if (TEXT.has(extname(name))) {
      if (name === "index.html") dropNextPayloads(dirname(dest));
      const text = readFileSync(src, "utf8")
        .replaceAll('window.TIMIR_BASE = "/new"', 'window.TIMIR_BASE = ""')
        .replaceAll('"/new/', '"/')
        .replaceAll("'/new/", "'/")
        .replaceAll("(/new/", "(/");
      writeFileSync(dest, text);
      if (name === "index.html") pages++;
    } else {
      cpSync(src, dest);
    }
  }
}
copyTree(tank);

rmSync(tank, { recursive: true, force: true });
mkdirSync(tank);
writeFileSync(
  join(tank, "index.html"),
  '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/"><link rel="canonical" href="/"><title>TIMIR</title><a href="/">TIMIR</a>',
);
console.log(`[promote-tank] Tank site promoted to / (${pages} pages); Netflix home at /series/`);
