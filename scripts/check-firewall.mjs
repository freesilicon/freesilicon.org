import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const IGNORE_DIRS = new Set(["node_modules", "dist", ".git", ".astro", ".wrangler", ".grilltrack"]);
const EXTS = new Set([".astro", ".ts", ".mjs", ".js", ".css", ".json", ".jsonc", ".md", ".txt", ".html"]);
const FIREWALL = /saari-co|omamobile|freesilicon-twin|cp-1|aiworker-01|spark-1|spark-2|kodiak|mustang|rango|yogi|malibu|santafe|laguna|rea-lab|\/Users\/|bobbybones/i;

const hits = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (EXTS.has(path.extname(entry.name))) {
      if (entry.name === "check-firewall.mjs") continue;
      const text = fs.readFileSync(full, "utf8");
      const match = text.match(FIREWALL);
      if (match) {
        hits.push(`${path.relative(ROOT, full)}: ${match[0]}`);
      }
    }
  }
}

walk(ROOT);
if (hits.length > 0) {
  console.error("FIREWALL VIOLATIONS:\n" + hits.join("\n"));
  process.exit(1);
}
console.log("FIREWALL CLEAN: 0 violations");
