# Thomas Arévalo · Atlas personal

[![site workflow](https://github.com/PainterB33/Portfolio/actions/workflows/site.yml/badge.svg)](https://github.com/PainterB33/Portfolio/actions/workflows/site.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-live-222?logo=githubpages&logoColor=white)

I built this portfolio as a single-page static site: bilingual (ES/EN), light and dark themes, no backend and no router. It presents my work and links out to the repositories and deployments where the heavier projects live.

Live at https://painterb33.github.io/Portfolio/

![Portfolio screenshot](docs/screenshot.png)

[English](README.md) | [Español](README.es.md)

## Stack

I chose a deliberately small stack: React 19 with TypeScript, Vite 8 and Tailwind CSS 4, tested with Vitest and deployed to GitHub Pages through GitHub Actions. There is no backend, no database and no runtime dependency beyond static files, which keeps the site fast and cheap to host.

## Developing

```bash
npm install
npm run dev        # http://localhost:5173/Portfolio/
```

The scripts I wired together for daily work:

| Command                        | What it does                                                  |
| ------------------------------ | ------------------------------------------------------------- |
| `npm run validate`             | typecheck + tests + build + link check; the same gate CI runs |
| `npm run typecheck`            | `tsc --noEmit`                                                |
| `npm run test`                 | Vitest unit tests                                             |
| `npm run check:links`          | verifies anchors, public assets and external URLs             |
| `npm run build`                | production build into `dist/`                                 |
| `npm run preview`              | serves `dist/` locally                                        |
| `node scripts/fetch-fonts.mjs` | re-downloads the self-hosted font files                       |
| `node scripts/generate-og.mjs` | regenerates `public/og.png` with headless Chrome/Edge         |

A Husky pre-commit hook runs the typecheck and the tests on every commit, so broken content never reaches the history.

## Structure

```
index.html               document shell (title, viewport, theme bootstrap)
public/                  static assets copied verbatim
  owl.svg                the owl illustration (favicon and portraits)
  favicon.png            raster favicon
  og.png                 Open Graph image (1200×630)
  robots.txt, sitemap.xml
  projects/              project screenshots go here (see below)
  fonts/                 OFL licenses for the self-hosted fonts
src/
  main.tsx               React entry point
  App.tsx                header, hero, language/theme state, project carousel
  AtlasSections.tsx      about, journeys, skills, logbook, footer
  content.ts             every string (es/en), links, projects, metrics
  Owl.tsx                owl component; the single place to swap the artwork
  index.css              theme tokens and base styles
  fonts.css              @font-face rules (generated)
  assets/fonts/          woff2 files (generated)
scripts/                 font fetcher, og image generator, link checker
tests/                   Vitest tests (ES/EN key parity, data consistency)
.github/workflows/site.yml   CI: validate on PRs, deploy on main
.github/dependabot.yml       weekly dependency updates
```

## Editing the content

All visible text lives in `src/content.ts`. I kept it in one file on purpose so the site can be maintained without touching components:

- `content.es` and `content.en` hold every string. Both objects must expose the same keys; `tests/content.test.ts` enforces that, so a translation can never be silently missing.
- `links`, `tools`, `projectIds`, `projectImages`, `projectTools`, `projectLinks` and `contacts` feed the projects section.
- `sections` is a named object (`about`, `journeys`, `skills`, `log`, `contact`) so headings never depend on array positions.
- `cvUrl` is `null`, which keeps the "Download CV / Próximamente" button disabled. I set it to `asset('cv.pdf')` once `public/cv.pdf` exists.
- The thesis entry is the `Tesis`/`Thesis` item inside `log`.
- The owl artwork is `public/owl.svg`, referenced by `src/Owl.tsx` and the favicon.

The document title, meta description and `lang` attribute follow the selected language automatically. The theme follows `prefers-color-scheme` on first visit and is applied before first paint, so there is no flash of the wrong theme.

## Project images

Each project plate expects a WebP screenshot in `public/projects/`:

| File                      | Project            |
| ------------------------- | ------------------ |
| `trino.webp`              | Trino              |
| `pujalive.webp`           | PujaLive           |
| `troncal-pathfinder.webp` | Troncal Pathfinder |

The frame adapts to each image's natural aspect ratio, so screenshots are never cropped and no empty space is left. Until a file exists, the plate renders a placeholder through the image `onError` fallback. I convert captures to WebP to keep the payload small.

## Credits

The typography is self-hosted: IM Fell English, Alegreya and Alegreya Sans, all under the SIL Open Font License 1.1 (license texts in `public/fonts/`). The site makes no third-party requests for fonts or analytics. The owl is an original SVG I drew for the atlas theme, and `public/og.png` is generated locally by `scripts/generate-og.mjs` from `scripts/og-template.html`.

## Deploying

GitHub Actions builds and publishes the site on every push to `main`, but only after the `validate` job passes; pull requests run `validate` alone. The one-time setup on GitHub is **Settings → Pages → Source: GitHub Actions**. The Vite `base` in `vite.config.ts` is `/Portfolio/`; I would change it if the repository were renamed.
