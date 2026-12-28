// Link and asset checker. Run after `npm run build` (npm run validate does).
// - Internal "#anchor" links must match an id rendered by the app.
// - Absolute "/path" asset references must exist in public/.
// - External http(s) URLs are requested; HTTP >= 400 fails the check.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIRS = ["src", "tests"];
const FILES = [
  ...SRC_DIRS.flatMap((dir) =>
    readdirSync(path.join(ROOT, dir), { recursive: true })
      .filter((f) => /\.(ts|tsx|css)$/.test(String(f)))
      .map((f) => path.join(dir, String(f))),
  ),
  "index.html",
];

const sources = new Map(FILES.map((file) => [file, readFileSync(path.join(ROOT, file), "utf8")]));
const haystack = [...sources.values()].join("\n");

// --- collect element ids -------------------------------------------------
const contentTs = sources.get("src/content.ts") ?? "";
const projectIds = [...contentTs.matchAll(/projectIds\s*=\s*\[([^\]]*)\]/g)].flatMap((m) =>
  [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]),
);

const ids = new Set();
const addTemplate = (template) => {
  if (template.includes("${projectIds")) {
    for (const pid of projectIds) {
      ids.add(template.replace(/\$\{projectIds\[[^\]]*\]\}/g, pid));
    }
  } else {
    ids.add(template);
  }
};
for (const [file, text] of sources) {
  if (!file.endsWith(".tsx") && !file.endsWith(".html")) continue;
  for (const m of text.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
  for (const m of text.matchAll(/\bid=\{`([^`]+)`\}/g)) addTemplate(m[1]);
}
// Dynamic aria targets like `${projectIds[index]}-title` are covered above.

// --- collect references --------------------------------------------------
const anchors = [];
const externals = new Set();
const assets = [];

for (const [file, text] of sources) {
  const ref = (value, offset) => {
    if (value.startsWith("#")) anchors.push({ file, anchor: value.slice(1) });
    else if (/^https?:\/\//.test(value)) externals.add(value.replace(/[.,;:)\]}'"]+$/, ""));
    else if (value.startsWith("/") && /\.[a-z0-9]+$/i.test(value))
      assets.push({ file, asset: value });
  };
  for (const m of text.matchAll(/href="#([^"]+)"/g)) anchors.push({ file, anchor: m[1] });
  for (const m of text.matchAll(/href=\{`#([^`]+)`\}/g)) {
    if (m[1].includes("${projectIds")) {
      for (const pid of projectIds)
        anchors.push({ file, anchor: m[1].replace(/\$\{projectIds\[[^\]]*\]\}/g, pid) });
    } else anchors.push({ file, anchor: m[1] });
  }
  for (const m of text.matchAll(/https?:\/\/[^\s'"`)<>\]]+/g)) ref(m[0]);
  for (const m of text.matchAll(/'(\/[A-Za-z0-9_\-./]+\.[a-z0-9]+)'/g)) ref(m[1]);
  for (const m of text.matchAll(/url\('(\/[^')]+)'\)/g)) ref(m[1]);
}
// css url() references live in fonts.css too
for (const m of haystack.matchAll(/url\('(\/[^')]+)'\)/g))
  assets.push({ file: "css", asset: m[1] });

const failures = [];
const warnings = [];

for (const { file, anchor } of anchors) {
  if (!ids.has(anchor)) failures.push(`${file}: broken anchor "#${anchor}"`);
}
for (const { file, asset } of assets) {
  const local = decodeURIComponent(asset.split("?")[0]);
  if (!existsSync(path.join(ROOT, "public", local))) {
    failures.push(`${file}: missing public asset "${asset}"`);
  }
}

// --- external URLs --------------------------------------------------------
const checkExternal = async (url) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "user-agent": "Mozilla/5.0 (compatible; portfolio-link-check)" },
    });
    return { url, status: res.status };
  } catch (error) {
    return { url, status: 0, error: String(error?.cause?.code ?? error?.message ?? error) };
  } finally {
    clearTimeout(timer);
  }
};

const results = await Promise.all([...externals].map(checkExternal));
for (const { url, status, error } of results) {
  // HTTP 999 is LinkedIn's bot-block status, not a broken link.
  if (status >= 400 && status !== 999) failures.push(`external ${url} -> HTTP ${status}`);
  else if (status === 0 || status === 999)
    warnings.push(`external ${url} unreachable or blocked (${error ?? `HTTP ${status}`})`);
}

for (const w of warnings) console.warn(`warn: ${w}`);
if (failures.length > 0) {
  console.error(`check:links FAILED (${failures.length})`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log(
  `check:links OK — ${anchors.length} anchors, ${assets.length} assets, ${externals.size} external URLs (${warnings.length} warnings)`,
);
