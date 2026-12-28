import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const site = {
  title: "Thomas Arévalo · Atlas personal",
  description:
    "Portafolio de Thomas Arévalo, desarrollador Full Stack y de Machine Learning en Bogotá, Colombia. Proyectos, habilidades y bitácora.",
  language: "es",
  favicon: "owl.svg",
  socialImage: "https://painterb33.github.io/Portfolio/og.png",
};

// Vite config — https://vitejs.dev/config/
export default defineConfig(() => ({
  // GitHub Pages project site: https://painterb33.github.io/Portfolio/
  base: "/Portfolio/",
  plugins: [react(), tailwindcss(), siteMetadata(site)],
}));

type SiteMetadata = typeof site;

function siteMetadata(config: SiteMetadata): Plugin {
  return {
    name: "site-metadata",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const result = html.replace(/<html lang="[^"]*"/, `<html lang="${config.language}"`);
        const tags: HtmlTagDescriptor[] = [
          {
            tag: "meta",
            attrs: { name: "description", content: config.description },
            injectTo: "head",
          },
          { tag: "link", attrs: { rel: "icon", href: config.favicon }, injectTo: "head" },
          { tag: "meta", attrs: { property: "og:title", content: config.title }, injectTo: "head" },
          {
            tag: "meta",
            attrs: { property: "og:description", content: config.description },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { property: "og:image", content: config.socialImage },
            injectTo: "head",
          },
          { tag: "meta", attrs: { property: "og:image:width", content: "1200" }, injectTo: "head" },
          { tag: "meta", attrs: { property: "og:image:height", content: "630" }, injectTo: "head" },
          {
            tag: "meta",
            attrs: { name: "twitter:card", content: "summary_large_image" },
            injectTo: "head",
          },
          {
            tag: "meta",
            attrs: { name: "twitter:image", content: config.socialImage },
            injectTo: "head",
          },
        ];
        return { html: result, tags };
      },
    },
  };
}
