// Node.js specific imports for file system operations and path manipulation
import fs from "node:fs";
import path from "node:path";

// Import the FontConfig interface from a separate types file
import { type FontConfig } from "./types";

// Define the global CSS directory where generated CSS files will be stored
const globalCssDir = path.resolve(process.cwd(), "public/css");

/**
 * Rewrites the Google Fonts CDN URLs in a CSS string to local relative paths.
 * Assumes the fonts will be served from a '/fonts/{fontDirName}/' path.
 * @param {string} css - The original CSS content.
 * @param {string} fontDirName - The name of the directory where the fonts are saved (e.g., 'inter-fonts').
 * @returns {string} The CSS content with rewritten URLs.
 */
export function rewriteFontUrls(css: string, fontDirName: string): string {
  console.log(
    `✏️ Rewriting font URLs in CSS to point to /fonts/${fontDirName}/`,
  );
  return css.replace(
    /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g,
    (match) => {
      const filename = match.split("/").pop(); // Extract filename from the original URL
      if (!filename) {
        console.warn(
          `Could not extract filename from URL in CSS: ${match}. Skipping rewrite.`,
        );
        return match; // Return original match if filename can't be extracted
      }
      // Assuming fonts will be served from a root-relative path like /fonts/{fontDirName}/{filename}
      return `url(/fonts/${fontDirName}/${filename})`;
    },
  );
}

/**
 * Writes the provided CSS content to a file in the global CSS directory.
 * The filename will be `global--{fontNameSlug}.css`.
 * Only writes if the file doesn't exist or its content has changed to avoid unnecessary disk writes.
 * @param {string} fontName - The original name of the font.
 * @param {string} cssContent - The CSS content to write.
 * @returns {string} The relative path to the written CSS file (e.g., `/css/global--inter.css`).
 */
export function writeFontCssFile(fontName: string, cssContent: string): string {
  const safeName = fontName.toLowerCase().replace(/\s+/g, "-");
  const cssPath = path.join(globalCssDir, `global--${safeName}.css`);

  try {
    fs.mkdirSync(globalCssDir, { recursive: true }); // Ensure the directory exists
    let shouldWrite = true;

    if (fs.existsSync(cssPath)) {
      const existingContent = fs.readFileSync(cssPath, "utf8");
      if (existingContent === cssContent) {
        shouldWrite = false;
        console.log(`⏩ CSS file already up-to-date: ${cssPath}`);
      }
    }

    if (shouldWrite) {
      fs.writeFileSync(cssPath, cssContent);
      console.log(`✅ Written/Updated font CSS file: ${cssPath}`);
    }
  } catch (error) {
    console.error(`🚨 Error writing font CSS file ${cssPath}:`, error);
    throw error; // Re-throw to indicate a critical failure
  }
  return `/css/global--${safeName}.css`;
}

/**
 * Generates CSS for root-level custom properties (CSS variables) for headline and body fonts.
 * These variables allow for easy application of chosen fonts across the stylesheet.
 * @param {FontConfig} [headline] - The font configuration for the headline font.
 * @param {FontConfig} [body] - The font configuration for the body font.
 * @returns {string} The CSS string defining font variables, with a `sans-serif` fallback.
 */
export function generateRootFontVariables(
  headline?: FontConfig,
  body?: FontConfig,
): string {
  console.log("Generating root font variables...");
  const lines = [":root {"];
  // Add headline font variable with a generic sans-serif fallback
  if (headline)
    lines.push(`  --font-headline: '${headline.name}', sans-serif;`);
  // Add body font variable with a generic sans-serif fallback
  if (body) lines.push(`  --font-body: '${body.name}', sans-serif;`);
  lines.push("}");
  console.log("✅ Root font variables generated.");
  return lines.join("\n");
}

/**
 * Generates base CSS rules to apply the defined font variables to common HTML elements.
 * This provides a sensible default font usage across the application.
 * @returns {string} The CSS string for base font usage.
 */
export function generateBaseFontUsage(): string {
  console.log("Generating base font usage rules...");
  const rules = [
    `h1, h2, h3, h4, h5, h6 { font-family: var(--font-headline); }`,
    `body, p, span, li, a { font-family: var(--font-body); }`,
  ].join("\n");
  console.log("✅ Base font usage rules generated.");
  return rules;
}
