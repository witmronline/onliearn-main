import { cn } from "./cn"; // uses clsx + tailwind-merge
import {
  layout as layoutPresets,
  typography as typographyPresets,
  background as backgroundPresets,
  spacing as spacingPresets,
  semantic as semanticPresets,
} from "../styles/presets";

type LayoutKey = keyof typeof layoutPresets;
type BackgroundKey = keyof typeof backgroundPresets;
type SpacingKey = keyof typeof spacingPresets;
type TypographyKey = keyof typeof typographyPresets;
type semanticKey = keyof typeof semanticPresets;

interface CnWithOptions {
  layout?: LayoutKey | LayoutKey[];
  background?: BackgroundKey | BackgroundKey[];
  spacing?: SpacingKey | SpacingKey[];
  text?: TypographyKey | TypographyKey[];
  heading?: TypographyKey | TypographyKey[];
  semantic?: semanticKey | semanticKey[];
  extra?: string | string[];
}

export function cnWith(opts: CnWithOptions = {}) {
  const {
    layout,
    background,
    spacing,
    text,
    heading,
    semantic,
    extra = [],
  } = opts;

  const toArray = <T>(val: T | T[] | undefined): T[] =>
    Array.isArray(val) ? val : val ? [val] : [];

  return cn(
    ...toArray(layout).map((k) => layoutPresets[k] || k),
    ...toArray(background).map((k) => backgroundPresets[k] || k),
    ...toArray(spacing).map((k) => spacingPresets[k] || k),
    ...toArray(text).map((k) => typographyPresets[k] || k),
    ...toArray(heading).map((k) => typographyPresets[k] || k),
    ...toArray(semantic).map((k) => semanticPresets[k] || k),
    ...toArray(extra)
  );
}
