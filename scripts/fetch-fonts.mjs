// Downloads the latin subsets of the site's fonts from Google Fonts and writes
// src/fonts.css with local @font-face rules. Run with: node scripts/fetch-fonts.mjs
// Fonts are SIL Open Font License; see public/fonts/OFL-*.txt.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const CSS_URL =
  "https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=Alegreya:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Alegreya+Sans:wght@400;500;600;700&display=swap";
const OUT_DIR = path.resolve("src/assets/fonts");
const CSS_OUT = path.resolve("src/fonts.css");

const css = await (
  await fetch(CSS_URL, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
    },
  })
).text();

const blocks = css.split("/* latin */").slice(1);
if (blocks.length === 0) throw new Error("No latin font blocks found in Google Fonts CSS");

const faces = [];
const downloads = new Map();
for (const block of blocks) {
  const end = block.indexOf("}");
  const body = block.slice(0, end);
  const url = /url\((https:\/\/[^)]+)\)/.exec(body)?.[1];
  if (!url) continue;
  const file = path.basename(new URL(url).pathname);
  downloads.set(url, file);
  faces.push(body.replace(/url\(https:[^)]+\)/, `url('./assets/fonts/${file}')`) + "}");
}

await mkdir(OUT_DIR, { recursive: true });
await Promise.all(
  [...downloads].map(async ([url, file]) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to download ${url}: ${res.status}`);
    await writeFile(path.join(OUT_DIR, file), Buffer.from(await res.arrayBuffer()));
  }),
);
await writeFile(CSS_OUT, `${faces.join("\n\n")}\n`);
console.log(
  `Downloaded ${downloads.size} font files, wrote ${faces.length} @font-face rules to src/fonts.css`,
);
