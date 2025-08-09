// Node.js specific imports for file system operations and path manipulation
import fs from "node:fs";
import path from "node:path";
// Using 'node-fetch' for fetching in a Node.js environment
import fetch from "node-fetch";

/**
 * Represents the configuration for a single Google Font to be loaded.
 * This interface is shared with the browser-side font loader.
 */
interface FontConfig {
  name: string;
  weights?: string[]; // e.g., ["400", "700"], or for variable fonts: ["100..900"]
  display?: "auto" | "block" | "swap" | "fallback" | "optional"; // CSS font-display property
}

/**
 * Extracts all font file URLs (e.g., .woff2, .ttf) from a given CSS string.
 * @param {string} css - The CSS content fetched from Google Fonts.
 * @returns {string[]} An array of extracted font file URLs.
 */
export function extractFontUrls(css: string): string[] {
  // Regex to find 'url()' patterns containing https://fonts.gstatic.com URLs
  return [
    ...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g),
  ].map((m) => m[1]);
}

/**
 * Checks if all specified font files already exist in the given directory.
 * @param {string} fontDir - The directory where font files are expected to be.
 * @param {string[]} urls - An array of original font file URLs.
 * @returns {boolean} True if all files exist, false otherwise.
 */
export function fontFilesExist(fontDir: string, urls: string[]): boolean {
  return urls.every((url) => {
    const filename = url.split("/").pop(); // Get filename from URL
    if (!filename) {
      console.warn(`Could not extract filename from URL: ${url}`);
      return false;
    }
    return fs.existsSync(path.join(fontDir, filename));
  });
}

/**
 * Downloads font files from a list of URLs to a specified local directory.
 * Creates the directory if it doesn't exist. Skips existing files.
 * @param {string[]} urls - An array of font file URLs to download.
 * @param {string} fontDir - The local directory to save the font files.
 * @returns {Promise<void>} A promise that resolves when all files have been processed.
 */
export async function downloadFontFiles(
  urls: string[],
  fontDir: string,
): Promise<void> {
  console.log(`📂 Ensuring font directory exists: ${fontDir}`);
  fs.mkdirSync(fontDir, { recursive: true }); // Ensure the directory exists

  for (const url of urls) {
    const filename = url.split("/").pop();
    if (!filename) {
      console.warn(`⚠️ Skipped URL with no discernible filename: ${url}`);
      continue;
    }
    const dest = path.join(fontDir, filename);

    if (fs.existsSync(dest)) {
      console.log(`⏩ Skipping existing font file: ${filename}`);
      continue;
    }

    console.log(`⬇️ Downloading font file: ${filename}`);
    try {
      const res = await fetch(url);
      if (!res.ok) {
        console.warn(
          `⚠️ Skipped failed font file download: ${url} (Status: ${res.status})`,
        );
        continue;
      }

      const buffer = await res.arrayBuffer();
      fs.writeFileSync(dest, Buffer.from(buffer));
      console.log(`✅ Downloaded: ${filename}`);
    } catch (error) {
      console.error(`🚨 Error downloading ${filename} from ${url}:`, error);
    }
  }
}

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
