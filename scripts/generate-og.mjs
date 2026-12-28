// Generates public/og.png (1200x630) by screenshotting scripts/og-template.html
// with a local static server and headless Chrome/Edge.
// Run with: node scripts/generate-og.mjs
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import path from "node:path";

const ROOT = process.cwd();
const TEMPLATE = "/scripts/og-template.html";
const OUT = path.join(ROOT, "public", "og.png");
const WIDTH = 1200;
const HEIGHT = 630;

const BROWSERS = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

const MIME = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".xml": "application/xml",
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const file = path.join(ROOT, decodeURIComponent(url.pathname));
    if (!file.startsWith(ROOT)) throw new Error("forbidden");
    const data = await readFile(file);
    res.writeHead(200, { "content-type": MIME[path.extname(file)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

const browser = BROWSERS.find((candidate) => existsSync(candidate));
if (!browser) throw new Error("No Chrome/Edge executable found; set CHROME_PATH");

const url = `http://127.0.0.1:${port}${TEMPLATE}`;
await new Promise((resolve, reject) => {
  const child = spawn(browser, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--screenshot=${OUT}`,
    `--window-size=${WIDTH},${HEIGHT}`,
    "--virtual-time-budget=5000",
    url,
  ]);
  child.on("error", reject);
  child.on("exit", (code) =>
    code === 0 ? resolve() : reject(new Error(`browser exited ${code}`)),
  );
});
server.close();

const { size } = await stat(OUT);
if (size < 5000) throw new Error(`og.png suspiciously small (${size} bytes)`);
console.log(`Wrote ${OUT} (${size} bytes) using ${path.basename(browser)}`);
