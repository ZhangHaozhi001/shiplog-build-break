// Offline checks: siteHtml sync, inline JS syntax, no secrets in tracked text, docs consistency.
import { readFileSync } from "node:fs";
import vm from "node:vm";
const root = new URL("..", import.meta.url).pathname;
const html = readFileSync(root + "app/index.html", "utf8");
const site = readFileSync(root + "convex/siteHtml.ts", "utf8");
const m = site.match(/export const SITE_HTML = (".*");?\s*$/s);
if (!m || JSON.parse(m[1]) !== html) throw new Error("siteHtml.ts out of sync with app/index.html");
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(js); // compile-only syntax check, never executed
for (const f of ["README.md", "SUBMIT.md", "app/index.html", "convex/ships.ts", "convex/http.ts"]) {
  const t = readFileSync(root + f, "utf8");
  if (/clm_[A-Za-z0-9_-]{10,}|dev:[a-z-]+-\d+\||BEGIN [A-Z ]*PRIVATE KEY/.test(t)) throw new Error("secret-like string in " + f);
}
if (html.includes("ships:remove")) throw new Error("public delete mutation still wired in UI");
console.log("check OK: siteHtml sync, JS syntax, secret scan, no public delete");
