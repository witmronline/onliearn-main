// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import robotsTxt from "astro-robots-txt";
import netlify from "@astrojs/netlify";
import preact from "@astrojs/preact";

import { fileURLToPath } from "url";
import siteConfig from "./site.config";

import icon from "astro-icon";
import robotsConfig from "./robots-txt.config";
import tailwindcss from "@tailwindcss/vite";

import { loadFontsIntegration } from "./src/integrations";

// https://astro.build/config
export default defineConfig({
  site: siteConfig.site.url,

  integrations: [
    mdx(),
    sitemap(),
    preact(),
    robotsTxt(robotsConfig),
    loadFontsIntegration(),
    icon(),
  ],

  output: "server",
  adapter: netlify(),

  vite: {
    plugins: [tailwindcss()],
    esbuild: {
      jsxImportSource: "preact",
      jsx: "automatic",
    },

    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)), // ✅ Root shortcut
        "@config": fileURLToPath(new URL("./src/config", import.meta.url)),
        "@utils": fileURLToPath(new URL("./src/utils", import.meta.url)),
        "@lib": fileURLToPath(new URL("./src/lib", import.meta.url)),
        "@hooks": fileURLToPath(new URL("./src/hooks", import.meta.url)),
        "@components": fileURLToPath(
          new URL("./src/components", import.meta.url),
        ),
        "@layouts": fileURLToPath(new URL("./src/layouts", import.meta.url)),
        "@assets": fileURLToPath(new URL("./src/assets", import.meta.url)),
        "@content": fileURLToPath(new URL("./src/content", import.meta.url)),
        "@pages": fileURLToPath(new URL("./src/pages", import.meta.url)),
        "@public": fileURLToPath(new URL("./public", import.meta.url)),
        "@styles": fileURLToPath(new URL("./src/styles", import.meta.url)),
        "@store": fileURLToPath(new URL("./src/store", import.meta.url)),
      },
    },
  },

  markdown: {
    shikiConfig: {
      theme: "dracula",
      wrap: true,
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      defaultColor: false,
      langs: [],
      langAlias: {
        js: "javascript",
        ts: "typescript",
        py: "python",
        sh: "bash",
        cjs: "javascript",
        mjs: "javascript",
        yml: "yaml",
      },
      transformers: [],
    },
  },

  // redirects: {
  //   ...siteConfig.redirects,
  // },

  cacheDir: "./cache",
});
