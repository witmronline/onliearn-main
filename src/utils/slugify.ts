// utils/slugify.ts
export type SlugifyOptions = {
  lower?: boolean;           // convert to lowercase (default: true)
  separator?: string;        // separator char (default: '-')
  maxLength?: number | null; // maximum length of slug (default: 120)
  strict?: boolean;          // remove anything not a-z0-9 or separator (default: true)
};

const DEFAULTS: Required<SlugifyOptions> = {
  lower: true,
  separator: "-",
  maxLength: 120,
  strict: true,
};

const charMap: Record<string, string> = {
  // common ligatures & special cases
  "ß": "ss",
  "Æ": "AE",
  "æ": "ae",
  "Œ": "OE",
  "œ": "oe",
  "þ": "th",
  "Þ": "Th",
  "Đ": "D",
  "đ": "d",
  // add more mappings here if you want
};

function replaceMappedChars(input: string) {
  return input.replace(/[\s\S]/g, (ch) => charMap[ch] ?? ch);
}

/**
 * Convert text to a URL-friendly slug
 */
export function slugify(input: string, opts?: SlugifyOptions): string {
  const { lower, separator, maxLength, strict } = { ...DEFAULTS, ...opts };

  if (!input || typeof input !== "string") return "";

  // 1. Replace some mapped chars (ligatures, ß, etc.)
  let s = replaceMappedChars(input);

  // 2. Normalize and remove diacritics (NFKD separates accents as combining marks)
  s = s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");

  // 3. Replace any non-word characters (letters/numbers) with separator
  // Keep unicode letters/digits by using \p{L}\p{N} with u flag if strict is false.
  // For broad compatibility we'll use a conservative regex that keeps ASCII letters & digits plus separator,
  // but we first convert non-alphanumerics to separator.
  s = s.replace(/[^A-Za-z0-9]+/g, separator);

  // 4. If strict, remove any characters except a-z0-9 and separator (after normalization)
  if (strict) {
    const allowed = new RegExp(`[^a-zA-Z0-9${escapeRegExp(separator)}]+`, "g");
    s = s.replace(allowed, "");
  }

  // 5. Collapse multiple separators to one
  const sepEsc = escapeRegExp(separator);
  s = s.replace(new RegExp(`${sepEsc}{2,}`, "g"), separator);

  // 6. Trim separators from ends
  s = s.replace(new RegExp(`^${sepEsc}+|${sepEsc}+$`, "g"), "");

  // 7. Lowercase if requested
  if (lower) s = s.toLowerCase();

  // 8. Enforce max length (trim and re-trim separators)
  if (maxLength && s.length > maxLength) {
    s = s.slice(0, maxLength);
    s = s.replace(new RegExp(`^${sepEsc}+|${sepEsc}+$`, "g"), "");
  }

  return s;
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
