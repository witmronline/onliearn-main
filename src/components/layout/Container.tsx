// utils
import { cn } from "@utils";


interface Props {
  as?: keyof HTMLElementTagNameMap;
  preset?: string;
  class?: string;
  className?: string;
  [key: string]: any;
}

export default function Container({
  as: Component = "div",
  preset = "section",
  class: _class,
  className,
  children,
  ...props
}: Props) {
  // All layout presets defined inline
  // export const layoutPresets = {
  //   hero: "pt-12 sm:pt-20 lg:pt-28 px-4 sm:px-6 lg:px-8 space-y-6",
  //   section: "pt-12 sm:pt-20 lg:pt-28 px-4 sm:px-6 lg:px-8 space-y-4",
  //   tight: "pt-4 px-4 space-y-2",
  //   card: "px-4 py-6 sm:px-6 sm:py-8 rounded-2xl bg-base-100 shadow-md space-y-4",
  //   footer:
  //     "pb-12 sm:pb-20 lg:pb-28 px-4 sm:px-6 lg:px-8 bg-base-200 text-base-content space-y-6",
  //   full: "p-0 m-0 w-full max-w-none",
  // };
  const layoutPresets = {
    container: "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",

    // ---------- Vertical Padding ----------
    boundingY: "py-12 sm:py-20 lg:py-28", // ✅ Default (for most sections)
    boundingY_tight: "py-8 sm:py-12 lg:py-16", // 🔽 Tighter (for short content / footer top)
    boundingY_sm: "py-6 sm:py-8 lg:py-10", // 🔽 Small (cards, stacked sections)
    boundingY_none: "py-0", // ❌ No vertical padding (edge case / flush)

    // ---------- Horizontal Padding (for full-width sections) ----------
    boundingX: "px-4 sm:px-6 lg:px-8", // Use when outside `container`

    // Optional Combo for full blocks
    boundingXY: "px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-28",

    // Main vertical spacing between stacked sections
    pageStack:
      "space-y-16 sm:space-y-24 lg:space-y-32 [&>*:first-child]:pt-16 sm:[&>*:first-child]:pt-24 lg:[&>*:first-child]:pt-32",

    section: "space-y-6",
    tight: "space-y-4",

    hero: "space-y-6 pt-16 sm:pt-24 lg:pt-32",

    card: "px-4 py-6 sm:px-6 sm:py-8 space-y-4 rounded-2xl bg-base-100 shadow-md",

    footerEdge: "mt-16 sm:mt-24 lg:mt-32",

    // ✅ Updated footer with `pt-12`
    footer:
      "space-y-6 px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pb-28 lg:pb-32 text-base-content",

    full: "w-full max-w-none m-0 p-0",
  };

  const presetClass = layoutPresets[preset] ?? "";
  const finalClass = cn(presetClass, _class, className);

  return (
    <Component class={finalClass} {...props}>
      {children}
    </Component>
  );
}
