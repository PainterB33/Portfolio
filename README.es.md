# Thomas Arévalo · Atlas personal

[![site workflow](https://github.com/PainterB33/Portfolio/actions/workflows/site.yml/badge.svg)](https://github.com/PainterB33/Portfolio/actions/workflows/site.yml)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-live-222?logo=githubpages&logoColor=white)

Construí este portafolio como un sitio estático de una sola página: bilingüe (ES/EN), con tema claro y oscuro, sin backend ni router. Presenta mi trabajo y redirige a los repositorios y despliegues donde viven los proyectos más pesados.

Disponible en https://painterb33.github.io/Portfolio/

![Captura del portafolio](docs/screenshot.png)

[English](README.md) | [Español](README.es.md)

## Stack

Elegí un stack deliberadamente pequeño: React 19 con TypeScript, Vite 8 y Tailwind CSS 4, probado con Vitest y desplegado en GitHub Pages mediante GitHub Actions. No hay backend, ni base de datos, ni dependencias en tiempo de ejecución más allá de archivos estáticos, lo que mantiene el sitio rápido y barato de hospedar.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:5173/Portfolio/
```

Los scripts que organicé para el trabajo diario:

| Comando                        | Qué hace                                                                           |
| ------------------------------ | ---------------------------------------------------------------------------------- |
| `npm run validate`             | typecheck + pruebas + build + revisión de enlaces; la misma puerta que corre el CI |
| `npm run typecheck`            | `tsc --noEmit`                                                                     |
| `npm run test`                 | pruebas unitarias con Vitest                                                       |
| `npm run check:links`          | verifica anchors, assets públicos y URLs externas                                  |
| `npm run build`                | build de producción en `dist/`                                                     |
| `npm run preview`              | sirve `dist/` localmente                                                           |
| `node scripts/fetch-fonts.mjs` | vuelve a descargar los archivos de fuentes auto-alojadas                           |
| `node scripts/generate-og.mjs` | regenera `public/og.png` con Chrome/Edge headless                                  |

Un hook de pre-commit (Husky) ejecuta el typecheck y las pruebas en cada commit, así que el contenido roto nunca llega al historial.

## Estructura

```
index.html               documento base (título, viewport, bootstrap del tema)
public/                  assets estáticos copiados tal cual
  owl.svg                la ilustración del búho (favicon y retratos)
  favicon.png            favicon raster
  og.png                 imagen Open Graph (1200×630)
  robots.txt, sitemap.xml
  projects/              aquí van las capturas de proyectos (ver abajo)
  fonts/                 licencias OFL de las fuentes auto-alojadas
src/
  main.tsx               punto de entrada de React
  App.tsx                header, portada, estado de idioma/tema, carrusel
  AtlasSections.tsx      sobre mí, travesías, habilidades, bitácora, footer
  content.ts             todos los textos (es/en), enlaces, proyectos, métricas
  Owl.tsx                componente del búho; único lugar para cambiar el arte
  index.css              tokens de tema y estilos base
  fonts.css              reglas @font-face (generado)
  assets/fonts/          archivos woff2 (generado)
scripts/                 descarga de fuentes, generador de og, revisor de enlaces
tests/                   pruebas Vitest (paridad de claves ES/EN, coherencia)
.github/workflows/site.yml   CI: validate en PRs, deploy en main
.github/dependabot.yml       actualizaciones semanales de dependencias
```

## Editar el contenido

Todo el texto visible vive en `src/content.ts`. Lo mantuve en un solo archivo a propósito para poder mantener el sitio sin tocar los componentes:

- `content.es` y `content.en` contienen todas las cadenas. Ambos objetos deben exponer las mismas claves; `tests/content.test.ts` lo verifica, así que una traducción nunca puede faltar en silencio.
- `links`, `tools`, `projectIds`, `projectImages`, `projectTools`, `projectLinks` y `contacts` alimentan la sección de proyectos.
- `sections` es un objeto con nombre (`about`, `journeys`, `skills`, `log`, `contact`) para que los encabezados nunca dependan de posiciones de arreglo.
- `cvUrl` está en `null`, lo que mantiene deshabilitado el botón «Descargar CV / Próximamente». Lo cambio a `asset('cv.pdf')` cuando exista `public/cv.pdf`.
- La tesis es el ítem `Tesis`/`Thesis` dentro de `log`.
- El arte del búho es `public/owl.svg`, referenciado por `src/Owl.tsx` y el favicon.

El `<title>`, la meta descripción y el atributo `lang` siguen al idioma seleccionado automáticamente. El tema respeta `prefers-color-scheme` en la primera visita y se aplica antes del primer pintado, así que no hay destello del tema equivocado.

## Imágenes de proyectos

Cada lámina de proyecto espera una captura WebP en `public/projects/`:

| Archivo                   | Proyecto           |
| ------------------------- | ------------------ |
| `trino.webp`              | Trino              |
| `pujalive.webp`           | PujaLive           |
| `troncal-pathfinder.webp` | Troncal Pathfinder |

El marco se adapta a la proporción real de cada imagen, así que las capturas nunca se recortan ni quedan espacios vacíos. Mientras el archivo no exista, la lámina muestra un marcador de posición mediante el fallback `onError` de la imagen. Convierto las capturas a WebP para mantener el peso bajo.

## Créditos

La tipografía está auto-alojada: IM Fell English, Alegreya y Alegreya Sans, todas bajo la SIL Open Font License 1.1 (textos de licencia en `public/fonts/`). El sitio no hace peticiones a terceros para fuentes ni analítica. El búho es un SVG original que dibujé para el tema de atlas, y `public/og.png` se genera localmente con `scripts/generate-og.mjs` desde `scripts/og-template.html`.

## Despliegue

GitHub Actions compila y publica el sitio en cada push a `main`, pero solo después de que pase el job `validate`; los pull requests solo ejecutan `validate`. La configuración única en GitHub es **Settings → Pages → Source: GitHub Actions**. El `base` de Vite en `vite.config.ts` es `/Portfolio/`; lo cambiaría si el repositorio cambia de nombre.
