import fs from "node:fs";
import path from "node:path";
import { extractText, getDocumentProxy } from "unpdf";

const DIST = process.argv.includes("--dist");
const ROOT = path.resolve(DIST ? "dist" : ".");
const IGNORE_DIRS = new Set(["node_modules", "dist", ".git", ".astro", ".wrangler", ".grilltrack"]);
const TEXT_EXTS = new Set([
  ".astro", ".ts", ".mjs", ".js", ".css", ".json", ".jsonc", ".md", ".txt", ".html",
  ".svg", ".yaml", ".yml", ".xml", ".map",
]);
const FIREWALL = /saari-co|omamobile|freesilicon-twin|cp-1|aiworker-01|spark-1|spark-2|kodiak|mustang|rango|yogi|malibu|santafe|laguna|rea-lab|\/Users\/|bobbybones/i;

const SECRET = /sk-[\w-]{16,}|gh[pousr]_[a-z0-9]{20,}|github_pat_\w{20,}|AKIA[A-Z0-9]{16}|AIza[\w-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY-----/i;
const RESTRICTED = /\b[a-z]-api\b|smoky[\w-]+|\b(?:paid[-_]pilot[-_]offer|commercial[-_]draft|prospects?|deletion_receipt|intake\.json)\b/i;
// Allow the public intake address, not other mailboxes or lookalike domains.
const INTAKE = /(?<![\w.+%@-])agent@smokyproduct\.co(?![\w.-])/gi;
const hits = [];

function blocked(text) {
  return FIREWALL.test(text) || SECRET.test(text) || RESTRICTED.test(text.replace(INTAKE, ""));
}

function check(rel, text) {
  if (blocked(text)) hits.push(`${rel}: [redacted]`);
}

async function checkPdf(rel, bytes) {
  check(`${rel} (raw)`, bytes.toString("latin1"));
  const pdf = await getDocumentProxy(new Uint8Array(bytes), { verbosity: 0, stopAtErrors: true });
  try {
    const { info, metadata } = await pdf.getMetadata();
    check(`${rel} (metadata)`, JSON.stringify([info, metadata?.getAll(), metadata?.getRaw()]));
    if (info.EncryptFilterName || (await pdf.getAttachments())) throw new Error("Unsupported PDF");
    const { text } = await extractText(pdf);
    if (!text.length || text.some((page) => !page.trim())) throw new Error("Unreadable PDF text");
    for (const [index, content] of text.entries()) {
      const page = await pdf.getPage(index + 1);
      check(`${rel} (page ${index + 1})`, content);
      check(`${rel} (annotations)`, JSON.stringify(await page.getAnnotations()));
    }
  } finally {
    await pdf.loadingTask.destroy();
  }
}

async function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!DIST && dir === ROOT && IGNORE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const rel = path.relative(ROOT, full);
    // A path can itself contain a secret. Never include it in diagnostics.
    if (blocked(rel)) {
      hits.push("[redacted path]");
      continue;
    }
    if (entry.isDirectory()) {
      await walk(full);
    } else if (!entry.isFile()) {
      hits.push(`${rel}: uninspectable entry`);
    } else if (full !== import.meta.filename) {
      const ext = path.extname(entry.name).toLowerCase();
      if (TEXT_EXTS.has(ext)) {
        check(rel, fs.readFileSync(full, "utf8"));
      } else if (ext === ".pdf") {
        try {
          await checkPdf(rel, fs.readFileSync(full));
        } catch {
          hits.push(`${rel}: cannot inspect PDF`);
        }
      }
    }
  }
}

try {
  await walk(ROOT);
} catch {
  // Filesystem errors can include sensitive absolute paths.
  hits.push("Cannot read scan target");
}
const scope = DIST ? "dist" : "source";
if (hits.length > 0) {
  console.error(`FIREWALL VIOLATIONS (${scope}):\n` + hits.join("\n"));
  process.exit(1);
}
console.log(`FIREWALL CLEAN (${scope}): 0 violations`);
