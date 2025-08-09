import siteConfig from "../../site.config";
import type { AstroIntegration } from "astro";
import { loadGoogleFonts } from "../utils";

const { deploy, fonts } = siteConfig.app;

export default function loadFontsIntegration(): AstroIntegration {
  return {
    name: "astro-load-fonts",
    hooks: {
      ...(deploy
        ? {
            "astro:build:setup": async () => {
              await loadGoogleFonts({ ...fonts });
              console.log("✅ Google Fonts downloaded and CSS generated.");
            },
          }
        : {
            "astro:config:setup": async () => {
              await loadGoogleFonts({ ...fonts });
              console.log("✅ Google Fonts downloaded and CSS generated.");
            },
          }),
    },
  };
}
