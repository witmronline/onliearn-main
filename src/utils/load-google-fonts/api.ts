/**
 * Represents the configuration for a single Google Font to be loaded.
*/
import { type FontConfig } from "./types";

// Simple in-memory cache for fetched CSS content to prevent redundant network requests.
const fontCssCache = new Map<string, Promise<string>>();

type WeightInput = string | number[]; // e.g. '400..700' or [100, 400, 700]
type FontWeight = number | string;

/**
 * Fetches the CSS content from a given URL, utilizing a cache to avoid redundant requests.
 * Includes a comprehensive set of browser-like headers to improve compatibility with servers.
 *
 * @param {string} fontName - The name of the font (for error reporting).
 * @param {string} url - The URL to fetch the CSS from.
 * @returns {Promise<string>} A promise that resolves with the CSS content string.
 * @throws {Error} If the network request fails or the response is not OK.
 */
export async function fetchCSS(fontName: string, url: string): Promise<string> {
  // Check if the CSS is already in the cache
  if (fontCssCache.has(url)) {
    console.log(`✅ Cache hit for font: ${fontName}`);
    return fontCssCache.get(url)!; // Return the cached promise
  }

  // If not in cache, initiate the fetch and store the promise in the cache immediately
  // This prevents multiple concurrent fetches for the same URL if called rapidly
  const fetchPromise = (async () => {
    try {
      // Added a more comprehensive set of browser-like headers
      const res = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36", // Updated Chrome version
          Accept: "text/css,*/*;q=0.1", // Specifically requesting CSS
          "Accept-Language": "en-US,en;q=0.9",
          Connection: "keep-alive", // Standard HTTP/1.1 header
          "Accept-Encoding": "gzip, deflate, br", // Indicate support for common compression methods
          DNT: "1", // Do Not Track header
        },
      });

      if (!res.ok) {
        throw new Error(
          `❌ Failed to fetch Google Font CSS for "${fontName}" (Status: ${res.status}, URL: ${url})`,
        );
      }
      const cssText = await res.text();
      console.log(`⬇️ Successfully fetched CSS for font: ${fontName}`);
      return cssText;
    } catch (error) {
      // If fetch fails, remove the failed promise from cache so it can be retried
      fontCssCache.delete(url);
      console.error(`🚨 Error fetching CSS for font '${fontName}':`, error);
      throw error; // Re-throw the error for the caller to handle
    }
  })();

  fontCssCache.set(url, fetchPromise);
  return fetchPromise;
}



export async function tryFontWithFallbacks(
  fontName: string,
  weights: FontWeight[] = [],
  display: string = "swap",
): Promise<string> {
  console.log(`--- Processing font: ${fontName} ---`);

  // Normalize font weights
  const isRange =
    weights.length === 1 &&
    typeof weights[0] === "string" &&
    (weights[0] as string).includes("..");

  if (isRange) {
    const range = weights[0] as string;
    const variableURL = buildVariableFontURL(fontName, range, display);

    try {
      console.log(`🔎 Trying variable font: ${variableURL}`);
      const css = await fetchCSS(fontName, variableURL);
      console.log(`✅ ${fontName} supports variable weights`);
      return css;
    } catch (err) {
      console.warn(
        `⚠️ ${fontName} does NOT support variable range "${range}". Falling back...`,
      );
      // Continue to fixed fallback
    }
  }

  // Build fixed fallback from weights or use common ones
  const fixedWeights = isRange
    ? defaultFixedWeights()
    : weights.map((w) => parseInt(w.toString(), 10)).filter((n) => !isNaN(n));

  const workingWeights: number[] = [];

  for (const weight of fixedWeights) {
    const testURL = buildFixedFontURL(fontName, [weight], display);
    try {
      const css = await fetchCSS(fontName, testURL);
      if (css.includes(`font-weight: ${weight}`)) {
        workingWeights.push(weight);
      }
    } catch (_) {
      // ignore
    }
  }

  if (workingWeights.length === 0) {
    throw new Error(`❌ No working weights found for ${fontName}`);
  }

  const finalURL = buildFixedFontURL(fontName, workingWeights, display);
  console.log(`⬇️ Using fixed weights for ${fontName}:`, workingWeights);
  return await fetchCSS(fontName, finalURL);
}

// Build Google Fonts variable URL
function buildVariableFontURL(
  name: string,
  range = "100..900",
  display = "swap",
) {
  const encoded = encodeURIComponent(name);
  return `https://fonts.googleapis.com/css2?family=${encoded}:ital,wght@0,${range};1,${range}&display=${display}`;
}

// Build Google Fonts fixed weights URL
function buildFixedFontURL(name: string, weights: number[], display = "swap") {
  const encoded = encodeURIComponent(name);
  return `https://fonts.googleapis.com/css2?family=${encoded}:wght@${weights.join(";")}&display=${display}`;
}

// Default common font weights
function defaultFixedWeights() {
  return [100, 200, 300, 400, 500, 600, 700, 800, 900];
}

/**
 * Injects the provided CSS string into the document's <head> within a <style> tag.
 * @param {string} id - A unique ID for the style tag to prevent duplicates.
 * @param {string} cssContent - The CSS string to inject.
 */
function injectCssIntoHead(id: string, cssContent: string): void {
  // Check if a style tag with this ID already exists
  if (document.getElementById(id)) {
    console.warn(
      `Style tag with ID '${id}' already exists. Skipping injection.`,
    );
    return;
  }

  const styleTag = document.createElement("style");
  styleTag.id = id; // Assign a unique ID for easier management
  styleTag.textContent = cssContent;
  document.head.appendChild(styleTag);
  console.log(`✨ Injected style tag for ID: ${id}`);
}

// Example Usage (for demonstration, typically used in your application's entry point)
/*
// To load a single font:
loadGoogleFont({ name: 'Inter', weights: ['400', '700'], display: 'swap' })
  .then(() => {
    console.log('Inter font is ready!');
    // You can now safely use 'Inter' in your CSS
    document.body.style.fontFamily = "'Inter', sans-serif";
  })
  .catch(error => {
    console.error('Failed to load Inter font:', error);
  });

// To load multiple fonts:
Promise.all([
  loadGoogleFont({ name: 'Roboto', weights: ['300', '400', '700'], display: 'swap' }),
  loadGoogleFont({ name: 'Open Sans', weights: ['400'], display: 'fallback' })
])
.then(() => {
  console.log('All specified fonts are ready!');
  // Apply fonts to relevant elements
  document.getElementById('header').style.fontFamily = "'Roboto', sans-serif";
  document.getElementById('body-text').style.fontFamily = "'Open Sans', sans-serif";
})
.catch(error => {
  console.error('One or more fonts failed to load:', error);
});

// Example for a variable font range (if you wanted to support it in getFontApiUrl)
// loadGoogleFont({ name: 'Inter Variable', weights: ['100..900'], display: 'swap' });
*/
