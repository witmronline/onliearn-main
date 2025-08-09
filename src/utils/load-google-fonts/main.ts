import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { tryFontWithFallbacks } from "./api";
import {
  extractFontUrls,
  fontFilesExist,
  downloadFontFiles,
  rewriteFontUrls,
} from "./file-utils";
import {
  writeFontCssFile,
  generateRootFontVariables,
  generateBaseFontUsage,
} from "./css-utils";
import { type FontOptions, type FontConfig } from "./types";
import { logger } from "./logger"; // ✅ Use new logger

const cacheDir = path.resolve(process.cwd(), "cache");
const fontCacheDir = path.resolve(process.cwd(), "public/fonts");
const globalCssDir = path.resolve(process.cwd(), "public/css");
const cacheFile = path.join(cacheDir, "fonts-cache.json");

export async function loadGoogleFonts(options: FontOptions): Promise<{
  finalCssPath: string;
  loadedFonts: string[];
  failedFonts: { name: string; error: string }[];
} | null> {
  logger.step("Starting Google Font Download and Processing");

  const fontsToProcess: { type: "headline" | "body"; config: FontConfig }[] =
    [];
  if (options.headline)
    fontsToProcess.push({ type: "headline", config: options.headline });
  if (options.body) fontsToProcess.push({ type: "body", config: options.body });

  if (fontsToProcess.length === 0) {
    logger.info("No font configurations provided. Exiting.");
    return null;
  }

  // const fontsHash = hash("sha1").update(JSON.stringify(options)).digest("hex");
  const fontsHash = createHash("sha1")
    .update(JSON.stringify(options))
    .digest("hex");

  let cache: Record<string, boolean> = {};
  if (fs.existsSync(cacheFile)) {
    try {
      cache = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
      if (cache[fontsHash]) {
        logger.success("Fonts already processed and cached. Skipping.");
        return {
          finalCssPath: "/css/fonts-final.css",
          loadedFonts: Object.values(options)
            .map((f) => f?.name)
            .filter(Boolean) as string[],
          failedFonts: [],
        };
      }
    } catch {
      logger.warn("Failed to read or parse cache file. Continuing.");
    }
  }

  const finalImports: string[] = [];
  const loadedFonts: string[] = [];
  const failedFonts: { name: string; error: string }[] = [];

  const results = await Promise.allSettled(
    fontsToProcess.map(async ({ type, config }) => {
      const fontName = config.name;
      const safeName = fontName.toLowerCase().replace(/\s+/g, "-");
      const fontDir = path.join(fontCacheDir, safeName);

      logger.step(`Processing ${type} font: "${fontName}"`);
      try {
        const css = await tryFontWithFallbacks(
          fontName,
          config.weights ?? [],
          config.display ?? "swap",
        );
        const fontUrls = extractFontUrls(css);

        logger.info(`Found ${fontUrls.length} font files for "${fontName}".`);

        if (!fontFilesExist(fontDir, fontUrls)) {
          await downloadFontFiles(fontUrls, fontDir);
        } else {
          logger.info(
            `Font files for "${fontName}" already exist. Skipping download.`,
          );
        }

        const rewrittenCss = rewriteFontUrls(css, safeName);
        const cssImportPath = writeFontCssFile(fontName, rewrittenCss);
        return { name: fontName, cssImportPath };
      } catch (err: any) {
        throw new Error(
          `Failed to process "${fontName}": ${err?.message || err}`,
        );
      }
    }),
  );

  results.forEach((result, i) => {
    const fontName = fontsToProcess[i].config.name;
    if (result.status === "fulfilled") {
      finalImports.push(`@import url('${result.value.cssImportPath}');`);
      loadedFonts.push(fontName);
    } else {
      failedFonts.push({ name: fontName, error: result.reason.message });
    }
  });

  if (loadedFonts.length === 0) {
    logger.warn("No fonts were successfully processed. Exiting.");
    return null;
  }

  const finalCssPath = path.join(globalCssDir, "fonts-final.css");
  const rootVars = generateRootFontVariables(options.headline, options.body);
  const baseUsage = generateBaseFontUsage();

  const finalCss = [
    "/* FINAL GENERATED FONT CSS */",
    ...finalImports,
    "",
    rootVars,
    baseUsage,
  ].join("\n");

  try {
    fs.mkdirSync(globalCssDir, { recursive: true });
    if (
      !fs.existsSync(finalCssPath) ||
      fs.readFileSync(finalCssPath, "utf8") !== finalCss
    ) {
      fs.writeFileSync(finalCssPath, finalCss);
      logger.success(`Final CSS written to ${finalCssPath}`);
    } else {
      logger.info("Final CSS is already up-to-date.");
    }
  } catch (err: any) {
    logger.error(`Failed to write final CSS: ${err?.message || err}`);
    throw err;
  }

  try {
    fs.mkdirSync(cacheDir, { recursive: true });
    cache[fontsHash] = true;
    fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2));
  } catch {
    logger.warn("Could not save cache file. Continuing.");
  }

  logger.step("Font processing complete");
  logger.success(`${loadedFonts.length} fonts loaded`);
  if (failedFonts.length > 0) {
    logger.warn(`${failedFonts.length} fonts failed:`);
    failedFonts.forEach((f) => logger.warn(`- ${f.name}: ${f.error}`));
  }

  logger.info("Serve the 'public' directory statically and link CSS like:");
  logger.info(`<link rel="stylesheet" href="/css/fonts-final.css">`);

  return {
    finalCssPath: "/css/fonts-final.css",
    loadedFonts,
    failedFonts,
  };
}
